import type { PageMessages } from './messages';

/** Dutch messages of the signed-in pages, loaded with the first page. Needs review by a native speaker. */
export const pagesNl: PageMessages = {
  'today.greeting': 'Hallo, {name}',
  'today.date': 'Vandaag is het {date}.',
  'today.adminTitle': 'Je bedrijf',
  'today.admin.people': 'Leden uitnodigen en hun rol instellen',
  'today.admin.workers': 'Medewerkers, onderaannemers en logins',
  'today.admin.payroll': 'Goedgekeurde uren als loonbestand',
  'today.admin.vehicles': 'Bestelwagens, bestuurders en kilometers',
  'today.admin.official': 'Aangiften en dagelijkse aanwezigheid',
  'today.admin.settings': 'Naam, taal en bewaring',
  'today.admin.noWorker':
    'Je hebt geen medewerkersfiche, dus Vandaag toont geen eigen werktijd. Werk je ook op werven, voeg jezelf dan toe bij Medewerkers met je ledenaccount.',
  'people.title': 'Mensen',
  'people.members': 'Leden',
  'people.memberCount': '{count} leden',
  'people.you': 'jij',
  'people.roleFor': 'Rol van {name}',
  'people.deactivate': 'Deactiveren',
  'people.reactivate': 'Heractiveren',
  'people.confirmDeactivate':
    '{name} deactiveren? Deze persoon wordt meteen overal afgemeld. De geschiedenis blijft bewaard.',
  'people.invite': 'Iemand uitnodigen',
  'people.inviteName': 'Naam',
  'people.inviteRole': 'Rol',
  'people.inviteCreate': 'Uitnodiging maken',
  'people.inviteReady':
    'Stuur deze link naar {name}. Hij werkt één keer en verloopt na 7 dagen. Hij wordt alleen nu getoond.',
  'people.invitations': 'Uitnodigingen',
  'people.noInvitations': 'Nog geen uitnodigingen.',
  'people.revoke': 'Intrekken',
  'people.expires': 'Verloopt {date}',
  'settings.title': 'Bedrijfsinstellingen',
  'settings.name': 'Bedrijfsnaam',
  'settings.language': 'Standaardtaal',
  'settings.timezone': 'Tijdzone',
  'settings.timezoneHint': 'Wordt gebruikt om tijden en datums van je werven te tonen.',
  'settings.saved': 'Instellingen opgeslagen.',
  'time.title': 'Werktijd',
  'declarations.title': 'Aangifte van werken',
  'declarations.today': 'Vandaag:',
  'declarations.provider.ciao':
    'aankomst en vertrek worden geregistreerd in Check in and out at work (CIaO).',
  'declarations.provider.ciaw':
    'een dagelijkse aanwezigheid wordt geregistreerd in Checkin@Work (CIAW), door een beheerder.',
  'declarations.decisionNone': 'geen officiële registratie ({reason}).',
  'declarations.decisionReview': 'iemand moet beslissen ({reason}).',
  'declarations.reason.activity-not-covered': 'deze activiteit valt er niet onder',
  'declarations.reason.below-threshold': 'het bedrag ligt onder de drempel',
  'declarations.reason.before-cleaning-start': 'vóór schoonmaak eronder viel',
  'declarations.reason.activity-unknown': 'geen aangifte van werken voor vandaag',
  'declarations.reason.activity-not-modelled': 'Flie modelleert deze activiteit niet',
  'declarations.reason.declaration-unknown': 'de aangifte is onvolledig',
  'declarations.reason.start-date-unknown': 'de startdatum van CIaO voor de bouw is niet ingesteld',
  'declarations.reason.concrete-before-ciao-start': 'stortklaar beton vóór de start van CIaO',
  'declarations.reason.cleaning-before-decree':
    'schoonmaak vóór het koninklijk besluit gold (1 september 2024)',
  'declarations.mockEnabled':
    'De testdienst staat aan in deze lokale installatie: er gaat niets naar de overheid.',
  'declarations.notEnabled':
    'Er is geen officiële dienst gekoppeld in deze installatie, dus Flie registreert niets. Werknemers gebruiken de officiële link.',
  'declarations.none': 'Geen aangifte vastgelegd.',
  'declarations.add': 'Aangifte toevoegen',
  'declarations.activity': 'Activiteit',
  'declarations.activity.construction': 'Bouwwerken',
  'declarations.activity.ready-mixed-concrete': 'Stortklaar beton',
  'declarations.activity.cleaning': 'Schoonmaak',
  'declarations.activity.other': 'Andere activiteit',
  'declarations.levels': 'Onderaanneming',
  'declarations.levels0': 'Geen onderaannemer',
  'declarations.levels1': 'Eén onderaannemer',
  'declarations.levels2': 'Twee of meer onderaannemers',
  'declarations.reference': 'Referentie van de aangifte',
  'declarations.referenceHint': '13 cijfers of letters, zonder I of O.',
  'declarations.amount':
    'Totaalbedrag van de werken op deze werf, zonder btw (€) — de hele werf, niet alleen uw contract',
  'declarations.startsOn': 'Vanaf',
  'declarations.endsOn': 'Tot (optioneel)',
  'declarations.save': 'Aangifte opslaan',
  'declarations.saved': 'Aangifte opgeslagen.',
  'declarations.remove': 'Verwijderen',
  'declarations.removeOne': 'Aangifte {reference} verwijderen',
  'declarations.removed': 'Aangifte verwijderd.',
  'declarations.badReference': 'De referentie bestaat uit 13 cijfers of letters, zonder I of O.',
  'declarations.badAmount': 'Vul het totaalbedrag zonder btw in, in euro.',
  'declarations.levelsRequired': 'Kies het niveau van onderaanneming voor schoonmaak.',
  'declarations.endBeforeStart': 'De einddatum ligt vóór de begindatum.',
  'declarations.overlaps': 'Een andere aangifte van deze werf dekt een deel van deze dagen.',
  'official.title': 'Officiële registratie',
  'official.mock':
    'Testdienst: er gaat niets naar de overheid. Dit toont alleen hoe een officiële registratie zal werken.',
  'official.separate': 'Dit staat los van je werktijd. Tik bij aankomst op de werf en bij vertrek.',
  'official.arrival': 'Aankomst registreren',
  'official.departure': 'Vertrek registreren',
  'official.offline':
    'Een officiële registratie vraagt een verbinding, en er wordt later niets verstuurd. Registreer met verbinding hier of met de officiële link of QR-code van de werf.',
  'official.noAnswer':
    'Er kwam geen antwoord, dus het is misschien wel of niet geregistreerd. Probeer nu opnieuw: dezelfde registratie wordt verstuurd, nooit een tweede.',
  'official.retry': 'Opnieuw proberen',
  'official.tooOld':
    'Te laat: Flie verstuurt een officiële registratie alleen tot 10 minuten na de tik, dus er is niets geregistreerd. Registreer met de officiële link of QR-code van de werf en verwittig je verantwoordelijke.',
  'official.notPlanned':
    'Je bent vandaag niet op deze werf ingepland, dus Flie registreerde niets. Registreer met de officiële link of QR-code van de werf en verwittig je verantwoordelijke.',
  'official.notEnabled':
    'Er is geen officiële dienst aan Flie gekoppeld, dus er is niets geregistreerd. Registreer met de officiële link of QR-code van de werf.',
  'official.todayList': 'Je officiële registraties vandaag',
  'official.state.prepared': 'Voorbereid, nog niet verstuurd',
  'official.state.dispatching': 'Wordt verstuurd',
  'official.state.received': 'Ontvangen door de dienst, referentie {reference}',
  'official.state.rejected': 'Geweigerd door de dienst ({codes}). Niet geregistreerd.',
  'official.state.outcome-unknown':
    'Niet bekend of de dienst het ontving. Registreer niet opnieuw; een beheerder kijkt het na.',
  'settings.officialSubmissionYears': 'Officiële aanwezigheidsregistraties bewaren',
  'settings.mileageYears': 'Ritten met voertuigen bewaren',
  'settings.mileageHint': 'Geteld vanaf de datum van de rit, met de correcties ervan.',
  'settings.officialSubmissionHint':
    'Geteld vanaf het moment dat de dienst een registratie ontving of weigerde. Een registratie met onbekende uitkomst wordt nooit verwijderd.',
  'declarations.openDay': 'Officiële aanwezigheid van de dag openen',
  'officialDay.title': 'Officiële aanwezigheid',
  'officialDay.intro':
    'Wat er op elke aangegeven werf geldt, de dagelijkse aanwezigheidsregistraties en alles waarvan de uitkomst nog niet bekend is.',
  'officialDay.dayTitle': 'Dag',
  'officialDay.date': 'Datum',
  'officialDay.mock':
    'Testdienst: er gaat niets naar de overheid. Dit toont alleen hoe officiële registratie zal werken.',
  'officialDay.noDeclarations': 'Geen enkele werf heeft een aangifte van werken voor deze dag.',
  'officialDay.nobodyPlanned': 'Niemand is hier op deze dag ingepland.',
  'officialDay.register': 'Aanwezigheid registreren',
  'officialDay.registerFor': 'De dagelijkse aanwezigheid van {name} registreren',
  'officialDay.presence': 'Dagelijkse aanwezigheid',
  'officialDay.line': '{name} · {action} · {site} · {date}',
  'officialDay.dateNotAllowed':
    'Flie registreert een dagelijkse aanwezigheid alleen voor vandaag. Er is niets geregistreerd.',
  'officialDay.unsettledTitle': 'Na te kijken',
  'officialDay.unsettledHint':
    'Niet bekend of de dienst deze ontving. Kijk het na bij de dienst: Flie vraagt het na en verstuurt ze nooit opnieuw.',
  'officialDay.check': 'Nakijken bij de dienst',
  'officialDay.checkOne': 'Nakijken bij de dienst: {what}',
  'officialDay.stillUnknown': 'De dienst kon het nog niet bevestigen: {state}',
  'officialDay.settled': 'Nagekeken: {state}',
  'officialDay.submissionsTitle': 'Registraties op deze dag',
  'officialDay.noSubmissions': 'Geen officiële registraties op deze dag.',
  'officialIds.title': 'Officiële identificatiegegevens',
  'officialIds.intro':
    'Wat een officiële registratie nodig heeft en Flie apart bewaart: het rijksregisternummer van elke werknemer, het officiële nummer van elke werkgever en de plaats van het werk van elke werf. Alleen beheerders zien deze pagina.',
  'officialIds.workersTitle': 'Rijksregisternummers',
  'officialIds.workersHint':
    'Versleuteld bewaard en nooit meer getoond, alleen de laatste vier cijfers. Neem het over uit de eigen documenten van de werknemer.',
  'officialIds.noKey':
    'Flie kan nog geen rijksregisternummers bewaren: vraag wie Flie beheert om de sleutel ervoor toe te voegen.',
  'officialIds.notSet': 'Niet ingevuld',
  'officialIds.setEnding': 'Ingevuld, eindigend op {last4}',
  'officialIds.removeNumberOf': 'Het rijksregisternummer van {name} verwijderen',
  'officialIds.remove': 'Verwijderen',
  'officialIds.nationalNumber': 'Rijksregisternummer',
  'officialIds.nationalHint': '11 cijfers; spaties, punten en streepjes worden genegeerd.',
  'officialIds.employersTitle': 'Werkgeversnummers',
  'officialIds.numberKind': 'Soort',
  'officialIds.enterprise': 'Ondernemingsnummer',
  'officialIds.foreignVat': 'Buitenlands btw-nummer',
  'officialIds.number': 'Nummer',
  'officialIds.sitesTitle': 'Plaatsen van het werk',
  'officialIds.sitesHint':
    'Wat een registratie als plaats van het werk vermeldt: het adres of de coördinaten van de werf, nooit de positie van een werknemer.',
  'officialIds.site': 'Werf',
  'officialIds.placeKind': 'Opgegeven als',
  'officialIds.address': 'Adres',
  'officialIds.coordinates': 'Coördinaten',
  'officialIds.postCode': 'Postcode',
  'officialIds.municipality': 'Gemeente',
  'officialIds.street': 'Straat',
  'officialIds.houseNumber': 'Nummer',
  'officialIds.boxNumber': 'Bus',
  'officialIds.latitude': 'Breedtegraad',
  'officialIds.longitude': 'Lengtegraad',
  'officialIds.saved': 'Opgeslagen.',
  'officialIds.savedEnding':
    'Opgeslagen. Het nummer eindigend op {last4} wordt versleuteld bewaard.',
  'officialIds.removed': 'Verwijderd.',
  'officialIds.badNationalNumber':
    'Dit is geen geldig rijksregisternummer: controleer de 11 cijfers.',
  'officialIds.badEnterpriseNumber':
    'Dit is geen geldig ondernemingsnummer: controleer de 10 cijfers.',
  'officialIds.badForeignVat': 'Vul het buitenlandse btw-nummer in, hoogstens 30 tekens.',
  'officialIds.badPostCode': 'Vul een Belgische postcode van 4 cijfers in.',
  'officialIds.badCoordinates':
    'Vul een breedtegraad van −90 tot 90 en een lengtegraad van −180 tot 180 in.',
  'ciaw.instruction':
    'Registreer in Checkinatwork, de onlinedienst van de overheid, de dagelijkse aanwezigheid van elke ingeplande werknemer en van iedereen die in jouw opdracht de werf betreedt, elke dag voor ze de werf betreden.',
  'ciaw.open': 'Checkinatwork openen',
  'ciaw.note':
    'Opent de officiële dienst in een nieuw tabblad, waar je aanmeldt met de beveiligde toegang van het bedrijf. Flie stuurt er niets naartoe, bewaart geen resultaat en registreert niemand.',
  'ciaw.offline': 'Checkinatwork heeft verbinding nodig. Flie bewaart niets om later te versturen.',
  'officialLink.title': 'Officiële aanwezigheid (Check in and out at work)',
  'officialLink.hint':
    'Plak de link of het QR-doel van de werf uit de aangifte van werken. Werkers die hier gepland zijn, zien dan Officiële aanwezigheid registreren op Vandaag, dat de overheidsdienst opent. Flie verstuurt daar niets.',
  'officialLink.label': 'Officiële link',
  'officialLink.save': 'Link opslaan',
  'officialLink.clear': 'Link verwijderen',
  'officialLink.saved': 'Officiële link opgeslagen.',
  'officialLink.cleared': 'Officiële link verwijderd.',
  'officialLink.needsHttps':
    'De link moet een volledig https://-adres zijn, zonder gebruikersnaam of poort.',
  'officialLink.wrongHost':
    'De link moet naar checkinout.socialsecurity.be wijzen, de overheidsdienst.',
  'officialLink.tooLong': 'De link is te lang (hoogstens 500 tekens).',
  'time.start': 'Start werk',
  'time.officialRegister': 'Officiële aanwezigheid registreren',
  'time.officialNote':
    'Opent Check in and out at work, de overheidsdienst waar je je zelf registreert. Flie verstuurt daar niets en registreert je niet.',
  'time.officialOffline':
    'Officiële aanwezigheid registreren vraagt een verbinding. Je uren hier blijven op dit toestel bewaard, maar zijn geen officiële registratie.',
  'time.break': 'Pauze nemen',
  'time.resume': 'Verder werken',
  'time.stop': 'Stop werk',
  'time.at': 'op {site}',
  'time.plannedToday': 'Gepland vandaag: {site}',
  'time.sitePending': 'Nog geen werf gekozen',
  'time.changeSite': 'Andere werf',
  'time.chooseSite': 'Kies de werf',
  'time.chooserTitle': 'Waar werk je?',
  'time.useLocation': 'Gebruik mijn locatie',
  'time.locating': 'Locatie zoeken…',
  'time.locationNearest': 'Dichtstbijzijnde werf: {site}. Controleer voor je start.',
  'time.locationNoSites': 'Geen van deze werven heeft al een locatie.',
  'time.locationDenied': 'Locatie staat uit voor Flie. Kies je werf in de lijst.',
  'time.locationFailed': 'Je locatie werd niet gevonden. Kies je werf in de lijst.',
  'time.scanned': 'Werf {site} gekozen via de code. Tik op Start werk om te bevestigen.',
  'time.scanUnknown': 'Deze code hoort bij geen open werf. Kies je werf wanneer je start.',
  'sites.qrTitle': 'Werfcode',
  'sites.qrHint':
    'Druk deze code af en hang ze op de werf. Scannen kiest alleen de werf; werknemers tikken nog op Start werk.',
  'sites.qrPrint': 'Code afdrukken',
  'sites.qrAlt': 'QR-code die Flie opent met {site} gekozen',
  'time.plannedSites': 'Vandaag voor jou gepland',
  'time.otherSites': 'Andere werven',
  'time.searchSites': 'Werven zoeken',
  'time.searchHint': 'Typ een deel van de naam van de werf. Geplande werven blijven staan.',
  'time.searchCount': 'Andere werven gevonden: {count} van {total}',
  'time.searchNone': 'Geen andere werf past bij "{query}".',
  'time.pendingOption': 'Nog niet bekend, later kiezen',
  'time.useSite': 'Deze werf gebruiken',
  'time.off': 'Je bent niet aan het werk.',
  'time.working': 'Aan het werk sinds {time}',
  'time.onBreak': 'Pauze sinds {time}',
  'time.workedToday': 'Vandaag gewerkt: {duration}',
  'time.duration': '{h} u {m} min',
  'time.sessionLine': '{from}–{to} · {site} · {duration}',
  'time.now': 'nu',
  'time.linkedAfter': 'werf achteraf gekozen',
  'time.internalNote':
    'Dit registreert je werktijd voor het bedrijf. Het is geen officiële aanwezigheidsregistratie.',
  'time.recorded': 'Geregistreerd om {time}.',
  'time.waiting': '{count} actie(s) op dit toestel geregistreerd, wachten om verzonden te worden.',
  'time.syncNow': 'Nu verzenden',
  'time.rejected': 'Niet aanvaard: {action} om {time}.',
  'time.discard': 'Verwijderen',
  'time.noStorage':
    'Deze browser laat Flie geen gegevens op het toestel bewaren. Je acties gaan verloren als je de app sluit voor ze verzonden zijn.',
  'time.signInAgain':
    'Je aanmelding is verlopen. Je acties blijven op dit toestel bewaard; meld je opnieuw aan om ze te verzenden.',
  'time.throttled':
    'Flie vroeg dit toestel om trager te verzenden. Je acties blijven op dit toestel bewaard en worden over een minuut opnieuw verzonden.',
  'timesheets.title': 'Uren nakijken',
  'timesheets.hintAdmin':
    'De interne werktijd van iedereen voor de week. Keur weken goed om ze in de export op te nemen.',
  'timesheets.hintSupervisor': 'Werktijd op de werven waar je deze week ploegleider bent.',
  'timesheets.week': 'Week',
  'timesheets.previous': 'Vorige week',
  'timesheets.next': 'Volgende week',
  'timesheets.weekOf': '{from} tot {to}',
  'timesheets.export': 'CSV downloaden',
  'timesheets.exportHint': 'Alleen goedgekeurde weken.',
  'timesheets.empty': 'Niemand na te kijken voor deze week.',
  'timesheets.hoursFor': 'Gewerkte uren van {name} per dag',
  'timesheets.total': 'Totaal',
  'timesheets.approve': 'Week goedkeuren',
  'timesheets.approveAll': 'Alle klare weken goedkeuren ({n})',
  'timesheets.approvedAll': 'Weken goedgekeurd: {n}.',
  'timesheets.approvedSome':
    'Weken goedgekeurd: {n} van {total}. De andere zijn intussen gewijzigd; bekijk ze hieronder.',
  'timesheets.reopen': 'Heropenen',
  'timesheets.reopenReason': 'Waarom de week van {name} heropenen? (minstens 3 tekens)',
  'timesheets.state.draft': 'Niet ingediend',
  'timesheets.state.submitted': 'Ingediend',
  'timesheets.state.approved': 'Goedgekeurd',
  'timesheets.noTime': 'Deze week geen tijd geregistreerd.',
  'timesheets.outsideScope':
    'Een deel van deze week is op werven waar je geen ploegleider bent; een beheerder keurt die goed.',
  'time.handIn': 'Deze week indienen',
  'time.handedIn': 'Week ingediend om na te kijken.',
  'plan.catchUpRestLink': 'Inhaalrust voor zondags- en feestdagwerk',
  'plan.catchUpRest': 'Inhaalrustdag (telt als rust gegeven voor zondags- of feestdagwerk)',
  'plan.catchUpRestShort': 'Inhaalrust',
  'plan.economic': 'Geen werk, economische redenen (economische werkloosheid PC 124)',
  'plan.economicShort': 'Economisch',
  'plan.economicDaysLink': 'Economische werkloosheid per arbeider',
  'timesheets.economicDaysLink': 'Economische werkloosheid per arbeider',
  'catchUp.back': 'Planning',
  'catchUp.title': 'Inhaalrust',
  'catchUp.intro':
    'Rust verschuldigd voor zondags- en feestdagwerk in de geregistreerde tijd van de laatste zes weken, met de dag waartegen ze gegeven moet zijn. Een geplande afwezigheid gemarkeerd als inhaalrustdag, of een goedgekeurde aanvraag voor inhaalrust, telt als gegeven. Alleen advies: niets wordt geweigerd, betaald of aangegeven.',
  'catchUp.summary': 'Te laat: {overdue} · Open: {open} · Gegeven: {granted}',
  'catchUp.none': 'Geen zondags- of feestdagwerk geregistreerd in de laatste zes weken.',
  'catchUp.loading': 'De geregistreerde tijd wordt gelezen…',
  'catchUp.workedSunday': '{day}: {hours} zondagsarbeid',
  'catchUp.workedHoliday': '{day}: {hours} gewerkt op {name}',
  'catchUp.owedSundayFull':
    'Als de zondagsarbeid toegestaan was, een volle dag inhaalrust tegen {date} (Arbeidswet, art. 16).',
  'catchUp.owedSundayHalf':
    'Als de zondagsarbeid toegestaan was, minstens een halve dag inhaalrust tegen {date}, vóór of na 13 uur, met die dag hoogstens vijf uur werk (Arbeidswet, art. 16).',
  'catchUp.owedHolidayFull':
    'Als het werk op de feestdag toegestaan was, een volle dag inhaalrust tegen {date} (Feestdagenwet, art. 11).',
  'catchUp.owedHolidayHalf':
    'Als het werk op de feestdag toegestaan was, minstens een halve dag inhaalrust tegen {date}, vóór of na 13 uur, met die dag hoogstens vijf uur werk (Feestdagenwet, art. 11).',
  'catchUp.next':
    'Plan een afwezigheid op de planning en vink Inhaalrustdag aan, of keur de aanvraag voor inhaalrust van de werknemer goed.',
  'catchUp.open': 'Open',
  'catchUp.overdue': 'Te laat',
  'catchUp.granted': 'Gegeven op {date}',
  'catchUp.unsettled': 'Niet geregeld',
  'catchUp.constructionTitle': 'Bouwinhaalrust',
  'catchUp.constructionHint':
    'Goedgekeurd op grond van koninklijk besluit nr. 213 of een akkoord van PC 124 over arbeidsduurvermindering. Ze telt niet als rust voor zondags- of feestdagwerk.',
  'catchUp.source':
    'Arbeidswet van 16 maart 1971, art. 16, en Feestdagenwet van 4 januari 1974, art. 11, zoals het project ze las; niet nagekeken door een specialist. Flie weet niet of een afwijking of een sectorakkoord een andere regel oplegt. Bouwinhaalrust staat apart. Werd de overeenkomst geschorst, bijvoorbeeld door ziekte, dan is de inhaalrust voor arbeid op een feestdag verschuldigd binnen zes weken na het einde van de schorsing, en vóór het einde van een opzeggingstermijn (Feestdagenwet, art. 11); Flie ziet dat niet, dus kijk een te late regel eerst na. Voor een deeltijdse werknemer is de inhaalrust gelijk aan de werkelijke duur van de arbeid op de feestdag (koninklijk besluit van 18 april 1974, art. 1bis). De werkgever verwittigt de door de Koning aangewezen ambtenaar uiterlijk acht dagen na de feestdag, en vóór de inhaalrust verleend wordt (Feestdagenwet, art. 13 § 3).',
  'timesheets.yearlyLink': 'Uren per jaar (bouw): zaterdaguren en uren boven de grenzen',
  'arrangements.yearlyLink':
    'Uren per jaar (bouw): de tellingen van koninklijk besluit nr. 213 voor dit jaar',
  'yearly.back': 'Uren',
  'yearly.title': 'Uren per jaar (bouw)',
  'yearly.intro':
    'Alleen advies, voor de arbeiders van een bedrijf onder paritair comité 124 (bouw). Geteld uit de geregistreerde tijd, goedgekeurd of niet, zoals bij Uren. Flie kan niet weten welke uren bijkomende uren waren onder art. 7 § 1 en niet een andere afwijking zoals vrijwillige overuren (Arbeidswet, art. 25bis), dus telt het alle tijd boven de grenzen van art. 19. Op een datum waarop een geregistreerde 9-urendag van toepassing is, telt Flie vanaf 9 uur, de daggrens die art. 20 § 1 van de Arbeidswet tot negen uren laat verhogen, en waar de uitkomst verschilt, toont het ook de strengere telling vanaf 8 uur, omdat art. 7 § 1 alleen de grenzen van art. 19 noemt: uren boven 8 in plaats van 9, en dagen boven 9:30 in plaats van 10:30. De bewaarde teksten regelen niet welke telling geldt. Bijkomende uren mogen alleen in de zomerperiode of een periode van intense activiteit. Zaterdaguren komen in mindering van de 180 (art. 7 § 2); de tekst rekent ze niet bij de eerste 130 bijkomende uren, en Flie ook niet. Niets wordt betaald, geweigerd of aangegeven.',
  'yearly.year': 'Jaar',
  'yearly.loading': 'De geregistreerde tijd van het jaar wordt gelezen…',
  'yearly.summary':
    'Medewerkers: {workers} · Boven 96 zaterdaguren: {saturday} · Boven 130 bijkomende uren: {union} · Boven 180 uur: {extra}',
  'yearly.none': 'Dit jaar geen geregistreerde tijd boven de grenzen of op zaterdag.',
  'yearly.saturday': 'Zaterdaguren: {hours} van 96',
  'yearly.counted': 'Uren boven de grenzen, zaterdagen inbegrepen: {hours} van 180',
  'yearly.aboveSaturday': 'Boven de 96 zaterdaguren per jaar.',
  'yearly.aboveExtra': 'Boven de 180 uur per jaar.',
  'yearly.firstUnion':
    'De eerste 130 bijkomende uren vragen het voorafgaand akkoord van de meerderheid van de vakbondsafvaardiging, of waar er geen is, het inlichten van de voorzitter van het paritair comité (art. 7 § 1).',
  'yearly.aboveUnion':
    'Boven 130 bijkomende uren: voor de uren boven 130 gelden § 2, vierde tot zesde lid (meerderheid van de afvaardiging, of een protocol van toetreding medeondertekend door de gewestelijke vakbondssecretarissen).',
  'yearly.longDays':
    'Meer dan 1:30 boven de daggrens (8 uur, of 9 op een geregistreerde 9-urendag) op: {dates}',
  'yearly.countedFromNine':
    'Geteld vanaf 9 uur op geregistreerde 9-urendagen, zaterdagen inbegrepen: {hours} van 180',
  'yearly.fromEight':
    'Strengere telling, ook op geregistreerde 9-urendagen vanaf 8 uur: {counted} van 180, waarvan {extra} bijkomende uren tegenover de eerste 130. De bewaarde teksten regelen niet welke telling geldt (koninklijk besluit nr. 213, art. 7 § 1, of de Arbeidswet, art. 20 § 1).',
  'yearly.aboveExtraFromEight': 'Boven de 180 uur per jaar in de strengere telling vanaf 8 uur.',
  'yearly.aboveUnionFromEight': 'Boven 130 bijkomende uren in de strengere telling vanaf 8 uur.',
  'yearly.longDaysFromEight':
    'Meer dan 9:30 op een geregistreerde 9-urendag (strengere telling, 1:30 boven 8 uur) op: {dates}',
  'yearly.summaryFromEight':
    'Strengere telling vanaf 8 uur op geregistreerde 9-urendagen · Boven 130 bijkomende uren: {union} · Boven 180 uur: {extra}',
  'yearly.source':
    'Koninklijk besluit nr. 213 van 26 september 1983, art. 7, zoals het project het las; niet nagekeken door een specialist.',
  'yearly.leftOut':
    'Weggelaten: {n} werknemers ingevuld als ander personeel, of van wie het bedrijf een ander comité voor zijn arbeiders invult. Het koninklijk besluit nr. 213 geldt voor arbeiders van PC 124.',
  'pc124.ifUnder':
    'Als deze werknemer onder PC 124 valt: het bedrijf heeft niet ingevuld of deze werknemer een arbeider is, of welk paritair comité voor zijn arbeiders geldt.',
  'workingTime.hint': 'Opmerkingen over arbeidstijd uit de dagtotalen: {count}',
  'workingTime.title': 'Opmerkingen over arbeidstijd',
  'workingTime.intro':
    'Advies uit de geregistreerde tijd, getoetst aan de Arbeidswet. Niets wordt geweigerd, betaald of aangegeven. Flie kent alleen de afwijkingen die het bedrijf als arbeidstijdregeling vastlegde.',
  'workingTime.none': 'Geen opmerkingen voor deze week.',
  'workingTime.source':
    'Arbeidswet van 16 maart 1971 en Feestdagenwet van 4 januari 1974, zoals het project ze las; niet nagekeken door een specialist.',
  'workingTime.dayCeiling': '{day}: {hours}, boven de grens van 11 uur (art. 27)',
  'workingTime.weekCeiling': '{hours} deze week, boven de grens van 50 uur (art. 27)',
  'workingTime.dayNormal': 'Meer dan 8 uur op {count} dagen: {days} (art. 19)',
  'workingTime.weekNormal': '{hours} deze week, meer dan 40 uur (art. 19)',
  'workingTime.shortRest':
    '{day}: {hours} rust voor de eerste start, minder dan 11 uur (art. 38ter)',
  'workingTime.noBreak': '{day}: {hours} zonder pauze (art. 38quater)',
  'workingTime.sunday': '{day}: {hours} zondagsarbeid (art. 11)',
  'workingTime.holiday': '{day}: {hours} gewerkt op {name}',
  'workingTime.night': 'Arbeid tussen 20 en 6 uur op {days} (art. 35)',
  'workingTime.open': '{day}: een registratie staat nog open, dus die tijd telt niet mee',
  'workingTime.next.ceiling':
    'Boven deze grens alleen voor arbeid bij een voorgekomen of dreigend ongeval of dringende arbeid aan machines of materieel (art. 26 § 1, 1° en 2°, en § 2), of, voor werken die wegens hun aard niet mogen worden onderbroken, tot 12 uur per dag en 50 per week, 56 wanneer geen dag boven 8 uur gaat (art. 27 §§ 1 en 2). Een koninklijk besluit kan in een sector meer dan 50 uur per week toestaan (§ 3). Controleer de registraties.',
  'workingTime.next.derogation':
    'Ga na of een afwijking geldt, zoals een sectorakkoord of het arbeidsreglement.',
  'workingTime.next.break':
    'Een pauze is verplicht zodra het werk langer dan zes uur duurt. Controleer de registraties.',
  'workingTime.next.sundayFull':
    'Zondagsarbeid mag alleen in de gevallen die de wet noemt; geldt er een, dan is een volle dag inhaalrust verschuldigd tegen {date} (art. 16).',
  'workingTime.next.sundayHalf':
    'Zondagsarbeid mag alleen in de gevallen die de wet noemt; geldt er een, dan is minstens een halve dag inhaalrust verschuldigd tegen {date}, vóór of na 13 uur, met die dag hoogstens vijf uur werk (art. 16).',
  'workingTime.next.holiday':
    'Werken op een feestdag mag alleen waar zondagsarbeid toegestaan is (feestdagenwet, art. 4 en 10); was dat zo, dan is inhaalrust verschuldigd binnen zes weken, tegen {date} (art. 11). De werkgever verwittigt de door de Koning aangewezen ambtenaar uiterlijk acht dagen na de feestdag, en vóór de inhaalrust verleend wordt (art. 13 § 3).',
  'workingTime.next.holidayReplaced':
    'Deze feestdag viel op een zondag of een gewone inactiviteitsdag en wordt door een andere dag vervangen (Feestdagenwet, art. 6); of de inhaalrust van art. 11 verschuldigd is voor deze dag of voor de vervangingsdag, regelen de gelezen teksten niet.',
  'workingTime.next.night':
    'Sinds 1 juni 2026: uren tussen 20 en 6 uur zijn nachtarbeid (art. 35). Ze en het uurrooster worden via de procedure van het arbeidsreglement vastgesteld (art. 36); een arbeidsregeling met nachtprestaties vraagt een cao of die procedure (art. 38). Jeugdige werknemers mogen geen nachtarbeid verrichten, behalve in de uitzonderingen van art. 34bis. In de distributiesector en de aanverwante sectoren van art. 35 § 5 is nachtarbeid de arbeid tussen 23 en 6 uur (art. 35 § 2).',
  'workingTime.next.open':
    'Voeg hieronder de ontbrekende stop toe, of vraag de werknemer de registratie te stoppen.',
  'workingTime.arrangementsLink': 'Arbeidstijdregelingen',
  'workingTime.dayNine':
    'Meer dan 9 uur op {count} dagen: {days} (de dag van 9 uur van het bedrijf, art. 20)',
  'workingTime.companyWeek':
    '{hours} deze week, meer dan de normale week van het bedrijf van {normal}',
  'workingTime.saturday': '{day}: {hours} zaterdagwerk',
  'workingTime.next.overtime':
    'Het akkoord vrijwillige overuren van de werknemer vanaf {date} geldt als de extra uren op vraag van de werknemer waren (art. 25bis): sinds 1 april 2026 hoogstens 360 uur per kalenderjaar, die Flie niet telt.',
  'workingTime.next.companyWeek':
    'Binnen de 40 uur van de wet. Ga na hoe het arbeidsreglement of het sectorakkoord deze uren compenseert; Flie berekent geen loon.',
  'workingTime.next.saturday':
    'In de bouw (PC 124) laat koninklijk besluit nr. 213, art. 7 § 2, zaterdagwerk voor arbeiders toe in drie gevallen, onverminderd andere afwijkingen die de wet toelaat (wet van 6 april 1960, art. 5). Het vraagt het akkoord van de meerderheid van de vakbondsafvaardiging, of zonder afvaardiging een protocol van toetreding, ondertekend met minstens één arbeider en medeondertekend door de gewestelijke vakbondssecretarissen. Het vraagt ook het vrijwillige schriftelijke akkoord van de werknemer, ondertekend door werknemer en werkgever vóór het werk begint en op de werf bewaard. Ten hoogste 96 uur per jaar. Leg een ondertekend akkoord vast als arbeidstijdregeling. Wordt bij zo’n afwijking gewerkt buiten de zaterdaggrens van de wet van 6 april 1960 (art. 4), dan moet volgens art. 5 “de Minister tot wiens bevoegdheid de arbeid behoort” op de hoogte worden gebracht op de wijze en binnen de termijn die de Koning vaststelt, tenzij het arbeidsreglement in die arbeidsregeling voorziet; het koninklijk besluit van 30 mei 1960, art. 2, vraagt een schrijven aan de sociale inspecteur van het district waar de werken worden uitgevoerd, ten laatste de dag voor die waarop van de afwijking gebruik wordt gemaakt; was dat niet mogelijk, dan wordt de Minister van Arbeid verwittigd binnen de 24 uur na het begin van de werken (art. 2, tweede lid). De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats van de werken, kan deze afwijkingen niet inroepen (wet van 6 april 1960, art. 5).',
  'workingTime.next.saturdayAgreement':
    'Het zaterdagakkoord van de werknemer vanaf {date} geldt (koninklijk besluit nr. 213, art. 7 § 2): hoogstens 96 uur per jaar, die Flie niet telt. Het vervangt niet het akkoord van de vakbondsafvaardiging of het protocol van toetreding, noch de drie opgesomde gevallen.',
  'arrangements.back': 'Instellingen',
  'arrangements.title': 'Arbeidstijdregelingen',
  'arrangements.linkHint':
    'de afwijkingen waarop het bedrijf zich beroept, voor de arbeidstijdopmerkingen',
  'arrangements.intro':
    'De afwijkingen waarop het bedrijf zich beroept, met hun data. Ze veranderen de woorden van de arbeidstijdopmerkingen bij Uren, nooit de getelde uren, een goedkeuring of een export. Flie controleert er geen: bewaar de getekende documenten en het arbeidsreglement waar de wet het vraagt.',
  'arrangements.listTitle': 'Vastgelegde regelingen',
  'arrangements.none':
    'Geen regelingen vastgelegd: de opmerkingen zeggen "ga na of een afwijking geldt".',
  'arrangements.referenceShown': 'Bewaard: {reference}',
  'arrangements.remove': 'Verwijderen',
  'arrangements.removeOne': '{name} verwijderen, {period}',
  'arrangements.addTitle': 'Een regeling toevoegen',
  'arrangements.kind': 'Regeling',
  'arrangements.kind.normal-week': 'Normale week van het bedrijf',
  'arrangements.kind.nine-hour-day': 'Dag van 9 uur',
  'arrangements.kind.overtime-agreement': 'Akkoord vrijwillige overuren',
  'arrangements.kind.saturday-agreement': 'Zaterdagakkoord',
  'arrangements.hint.normal-week':
    'Een normale week van minder dan 40 uur, zoals het arbeidsreglement of een sectorakkoord die vastlegt. Een week daarboven, maar binnen 40 uur, krijgt een opmerking.',
  'arrangements.hint.nine-hour-day':
    'Dagen tot 9 uur, als de week naast zondag een halve of een hele rustdag heeft (Arbeidswet, art. 20 § 1). Opmerkingen beginnen boven 9 uur.',
  'arrangements.hint.overtime-agreement':
    'Het schriftelijk akkoord van de werknemer om vrijwillige overuren te presteren, hoogstens 360 uur per kalenderjaar sinds 1 april 2026 (Arbeidswet, art. 25bis). De opmerkingen boven 8 en 40 uur noemen het.',
  'arrangements.hint.saturday-agreement':
    'Het schriftelijk, vrijwillig akkoord van de werknemer om op zaterdag te werken, bewaard op de werf, hoogstens 96 uur per jaar (koninklijk besluit nr. 213, art. 7 § 2, arbeiders in de bouw). Het vervangt niet het akkoord van de vakbondsafvaardiging of het protocol van toetreding, noch de drie opgesomde gevallen.',
  'arrangements.kind.saturday-in-rules': 'Zaterdagwerk in het arbeidsreglement',
  'arrangements.kind.sunday-in-rules': 'Zondagswerk in het arbeidsreglement',
  'arrangements.kind.holiday-in-rules': 'Feestdagwerk in het arbeidsreglement',
  'arrangements.hint.saturday-in-rules':
    'Uw arbeidsreglement voorziet dit werk, dus is geen brief aan de sociaal inspecteur nodig (wet van 6 april 1960, art. 5). Hou het arbeidsreglement beschikbaar op de werf. Dit vervangt de afwijking zelf niet.',
  'arrangements.hint.sunday-in-rules':
    'Uw arbeidsreglement voorziet dit werk, dus is geen brief aan de sociaal inspecteur nodig (wet van 6 april 1960, art. 5). Hou het arbeidsreglement beschikbaar op de werf. Dit vervangt de afwijking zelf niet.',
  'arrangements.hint.holiday-in-rules':
    'Uw arbeidsreglement voorziet dit werk, dus is geen brief aan de sociaal inspecteur nodig (wet van 6 april 1960, art. 5). Hou het arbeidsreglement beschikbaar op de werf. Dit vervangt de afwijking zelf niet.',
  'arrangements.worker': 'Werknemer',
  'arrangements.workerChoose': 'Kies een werknemer',
  'arrangements.unknownWorker': 'een voormalige werknemer',
  'arrangements.hours': 'Uren per week',
  'arrangements.weekHours': '{hours} per week',
  'arrangements.from': 'Vanaf',
  'arrangements.until': 'Tot en met',
  'arrangements.untilHint':
    'Laat leeg zolang ze loopt. Om ze te beëindigen, verwijder ze en voeg ze opnieuw toe met haar laatste dag.',
  'arrangements.reference': 'Waar het document bewaard wordt (optioneel)',
  'arrangements.referenceHint': 'Bijvoorbeeld de map op kantoor. Er wordt geen bestand opgeladen.',
  'arrangements.add': 'Toevoegen',
  'arrangements.added': '{name} toegevoegd.',
  'arrangements.removed': '{name} verwijderd.',
  'arrangements.since': 'Vanaf {from}',
  'arrangements.period': '{from} tot {until}, afgelopen',
  'arrangements.periodRunning': '{from} tot {until}',
  'arrangements.source':
    'Arbeidswet van 16 maart 1971, art. 19, 20 en 25bis, en koninklijk besluit nr. 213, art. 7, zoals het project ze las; niet nagekeken door een specialist.',
  'workRules.back': 'Instellingen',
  'workRules.title': 'Uren in het arbeidsreglement',
  'workRules.linkHint':
    'de dagen en uren die je arbeidsreglement vermeldt, nagekeken op de planning',
  'workRules.intro':
    'Typ één keer de uren die je arbeidsreglement vermeldt. Sinds 1 juni 2026 mag het arbeidsreglement in plaats van vaste uren een kader vermelden: de dagen van de week, een dagelijks tijdvenster, minimum- en maximumuren per dag, en normale en maximale uren per week (Arbeidsreglementenwet, art. 6, § 1, 1°). De planning toont dan een rustige opmerking bij een shift daarbuiten. Optioneel: zonder gegevens verschijnt geen opmerking.',
  'workRules.fixedHint':
    'Vermeldt je arbeidsreglement vaste uren, vink dan de dagen aan en vul begin en einde in als tijdvenster.',
  'workRules.todayTitle': 'Vandaag van kracht',
  'workRules.todayNone': 'Geen uren ingevuld. De planning toont geen opmerkingen.',
  'workRules.todayCleared': 'Geen uren vermeld sinds {from}. De planning toont geen opmerkingen.',
  'workRules.since': 'vanaf {from}',
  'workRules.notStated': 'Geen uren vermeld',
  'workRules.minDaily': 'minstens {hours} u per dag',
  'workRules.maxDaily': 'hoogstens {hours} u per dag',
  'workRules.normalWeekly': 'normaal {hours} u per week',
  'workRules.maxWeekly': 'hoogstens {hours} u per week',
  'workRules.listTitle': 'Uren vanaf een datum',
  'workRules.none': 'Nog niets ingevuld.',
  'workRules.remove': 'Verwijderen',
  'workRules.removeOne': 'De uren vanaf {from} verwijderen',
  'workRules.suggest.title': 'Vertrekken van je planning',
  'workRules.suggest.hint':
    'Flie kan tonen binnen welke dagen en uren je planning van de laatste 26 weken past, als vertrekpunt voor het formulier hieronder. Dat is wat gepland was, niet wat je arbeidsreglement zegt of mag zeggen.',
  'workRules.suggest.look': 'De laatste 26 weken bekijken',
  'workRules.suggest.none': 'In de laatste 26 weken was niets gepland.',
  'workRules.suggest.days': 'Geplande shifts: {count}. Per dag: {days}.',
  'workRules.suggest.hours':
    'Van {start} tot {end}. Per persoon: {min} tot {max} u per dag, hoogstens {week} u per week, pauzes inbegrepen.',
  'workRules.suggest.take': 'Het formulier invullen',
  'workRules.suggest.taken':
    'Hieronder ingevuld. Vergelijk het met je arbeidsreglement, verbeter het en sla op.',
  'workRules.addTitle': 'De uren vanaf een datum invullen',
  'workRules.from': 'Vanaf',
  'workRules.days': 'Dagen van de week',
  'workRules.windowStart': 'Vroegste begin',
  'workRules.windowEnd': 'Laatste einde',
  'workRules.otherDays': 'Dagen met andere uren',
  'workRules.otherDaysHint':
    'Alleen voor een dag die afwijkt van de uren hierboven, zoals een kortere vrijdag. Laat de andere leeg.',
  'workRules.dayStart': '{day}: begin',
  'workRules.dayEnd': '{day}: einde',
  'workRules.minDailyLabel': 'Minimumuren per dag (optioneel)',
  'workRules.maxDailyLabel': 'Maximumuren per dag (optioneel)',
  'workRules.normalWeeklyLabel': 'Normale uren per week (optioneel)',
  'workRules.normalWeeklyHint':
    'Onder 40 gebruiken de arbeidstijdopmerkingen op Uren dit ook als normale week van het bedrijf.',
  'workRules.maxWeeklyLabel': 'Maximumuren per week (optioneel)',
  'workRules.reference': 'Waar het arbeidsreglement ligt (optioneel)',
  'workRules.add': 'De uren bewaren',
  'workRules.clear': 'Geen uren vermeld vanaf deze datum',
  'workRules.clearHint':
    'Stopt de opmerkingen vanaf de datum hierboven; eerdere uren blijven zoals ze waren.',
  'workRules.added': 'De uren vanaf {from} zijn bewaard.',
  'workRules.cleared': 'Vastgelegd dat vanaf {from} geen uren vermeld zijn.',
  'workRules.removed': 'De uren vanaf {from} zijn verwijderd.',
  'workRules.dateTaken':
    'Er beginnen al uren op die datum. Verwijder ze eerst en vul dan de nieuwe in.',
  'workRules.invalid':
    'Kijk de dagen, het tijdvenster en de uren na: het venster eindigt na het begin, en een maximum ligt niet onder het minimum of de normale uren.',
  'workRules.noDays': 'Vink minstens één dag aan.',
  'workRules.source':
    'Flie legt de geplande shifts naast wat je invulde. Het leest of beoordeelt je arbeidsreglement niet, stelt geen wijziging op of in en beslist over geen afwijking; niet nagekeken door een specialist.',
  'planWorkRules.title': 'Uren in je arbeidsreglement',
  'planWorkRules.allClear':
    'De geplande shifts van deze week vallen binnen de uren van je arbeidsreglement.',
  'planWorkRules.day': '{name}, {date} {time}: {weekday} valt buiten je arbeidsreglement',
  'planWorkRules.early': '{name}, {date} {time}: begint vóór {limit}',
  'planWorkRules.late': '{name}, {date} {time}: eindigt na {limit}',
  'planWorkRules.dailyMax': '{name}, {date}: {hours} u gepland, boven {limit} u',
  'planWorkRules.dailyMin': '{name}, {date}: {hours} u gepland, onder {limit} u',
  'planWorkRules.weeklyMax': '{name}, deze week: {hours} u gepland, boven {limit} u',
  'planWorkRules.next':
    'Buiten de uren van je arbeidsreglement: een rooster daarbuiten vraagt een wijziging van het arbeidsreglement (Arbeidsreglementenwet art. 11 en 12) of een afwijking.',
  'planWorkRules.temporary':
    'Een nog niet nagekeken lezing (Arbeidsreglementenwet art. 14): een tijdelijke wijziging van het begin of einde van de gewone arbeidsdag of van de rusttijden, ingevolge een afwijking van de arbeidsduurregeling, volgt de procedure van art. 11 tot 13 niet, maar de betrokken werknemers moeten ten minste 24 uur vooraf worden ingelicht met een gedagtekend en ondertekend bericht, aangeplakt in de lokalen van de inrichting, dat de datum van inwerkingtreding van de wijziging vermeldt. Of een werf als die lokalen geldt en of een elektronisch bericht volstaat, is niet vastgesteld.',
  'planWorkRules.reminder':
    'Een werkgever die op de plaats van de werken geen arbeidsreglement ter beschikking heeft, kan zich niet beroepen op de afwijkingen van de uren van de wet van 6 april 1960 (art. 5, derde lid). Een afdruk van de uren die Flie vastlegde vervangt het arbeidsreglement niet.',
  'planWorkRules.planned':
    'Geplande tijd loopt van begin tot einde, zonder pauzes. Enkel advies: de planning wordt gewoon gepubliceerd.',
  'planWorkRules.settingsLink': 'Uren in het arbeidsreglement',
  // Weekend and holiday work, and notes from the plan (BC22, ADR 0044).
  'planTime.title': 'Arbeidstijd in deze planning',
  'planTime.letterLink': 'Schrijf de brief of geef aan dat het arbeidsreglement dit regelt',
  'planTime.workers': 'Opmerkingen voor {n} werknemers',
  'planTime.next.ceiling':
    'De geplande duur, pauzes inbegrepen, ligt boven de grens van de Arbeidswet, art. 27. Daarboven mag alleen in gevallen zoals een ongeval of dringend werk aan machines. Controleer de pauzes of wijzig de planning.',
  'planTime.source':
    'Advies op basis van de planning; publiceren blijft mogelijk. De rust vóór de eerste dienst van maandag wordt hier niet nagekeken. Arbeidswet van 16 maart 1971, Feestdagenwet van 4 januari 1974 en wet van 6 april 1960, zoals het project ze leest; niet nagekeken door een specialist.',
  'weekendWork.title': 'Weekend- en feestdagwerk',
  'weekendWork.intro':
    'Bouwwerk op een zaterdag, zondag of feestdag dat uw arbeidsreglement niet voorziet, moet u met een brief melden aan de sociaal inspecteur. Flie vult de brief in vanuit de planning. U drukt hem af en verstuurt hem.',
  'weekendWork.none':
    'Er is geen werk op zaterdag, zondag of een feestdag gepland in de voorbije twee of de volgende vier weken.',
  'weekendWork.planned': 'Werknemers: {n} · {from} tot {to}',
  'weekendWork.covered': 'Geregeld in het arbeidsreglement. Hou het beschikbaar op de werf.',
  'weekendWork.notified': 'Gemeld op {date}',
  'weekendWork.due': 'Melding aan de sociaal inspecteur uiterlijk op {date}',
  'weekendWork.afterStart':
    'Geen melding geregistreerd. Als het de dag vooraf niet kon, moet het binnen 24 uur na de start: uiterlijk op {date} om {time}',
  'weekendWork.missed':
    'Geen melding geregistreerd. Het laatste moment was {date} om {time}. Hebt u toch een brief verstuurd, registreer hem dan met zijn datum.',
  'weekendWork.changed':
    'De planning telt nu meer werknemers of langere uren dan de brief. Overweeg een nieuwe brief.',
  'weekendWork.write': 'Brief schrijven',
  'weekendWork.inRules': 'Staat in het arbeidsreglement',
  'weekendWork.inRulesSaved':
    'Geregistreerd: {kind} staat vanaf deze datum in het arbeidsreglement. U kunt dit wijzigen bij de arbeidstijdregelingen.',
  'weekendWork.printAgain': 'Opnieuw afdrukken',
  'weekendWork.remove': 'Melding verwijderen',
  'weekendWork.removed': 'Melding verwijderd voor elke dag van de brief.',
  'weekendWork.suggestion':
    'Brieven dit jaar voor {kind}: {n}. Neemt u dit werk op in uw arbeidsreglement en houdt u het beschikbaar op de werf, dan is geen brief nodig (wet van 6 april 1960, art. 5).',
  'weekendWork.kind.saturday': 'zaterdagwerk',
  'weekendWork.kind.sunday': 'zondagswerk',
  'weekendWork.kind.public-holiday': 'feestdagwerk',
  'weekendWork.letter': 'Brief aan de sociaal inspecteur',
  'weekendWork.to': 'Sociaal inspecteur van het district van de werken',
  'weekendWork.toHint':
    'Naam van de dienst en adres. Flie vult het laatste adres in dat u voor deze werf gebruikte, of voor een andere werf.',
  'weekendWork.ground': 'Waarom er op deze dag gewerkt mag worden',
  'weekendWork.groundHint':
    'Noem de afwijking waarop u steunt. Kies een voorbeeld of typ zelf; Flie controleert niet of ze van toepassing is.',
  'weekendWork.ground.saturday-hours':
    'Koninklijk besluit nr. 213 van 26 september 1983, art. 7, § 2: zaterdaguren in de bouw',
  'weekendWork.ground.more-work':
    'Arbeidswet van 16 maart 1971, art. 25: buitengewone vermeerdering van werk, met de vereiste toelating',
  'weekendWork.ground.urgent':
    'Arbeidswet van 16 maart 1971, art. 26: ongeval, dringende arbeid aan machines of materieel, of onvoorziene noodzakelijkheid',
  'weekendWork.ground.sunday':
    'Arbeidswet van 16 maart 1971, art. 12: werk dat op zondag mag worden uitgevoerd',
  'weekendWork.ground.holiday':
    'Feestdagenwet van 4 januari 1974, art. 10: werk toegelaten omdat het op zondag mag worden uitgevoerd',
  'weekendWork.on': 'Datum van de brief',
  'weekendWork.language':
    'Zet Flie eerst in het Nederlands of Frans: de brief gebruikt de taal van uw scherm.',
  'weekendWork.record': 'Brief afdrukken en melding registreren',
  'weekendWork.recordHint':
    'Flie verstuurt niets. De gelezen teksten zeggen niet of e-mail als brief telt.',
  'weekendWork.recorded': 'Geregistreerd: gemeld op {date}. Verstuur nu de afgedrukte brief.',
  'weekendWork.subject': 'Kennisgeving van bouwwerken op een zaterdag, zondag of feestdag',
  'weekendWork.body':
    'Met toepassing van artikel 5 van de wet van 6 april 1960 en artikel 2 van het koninklijk besluit van 30 mei 1960 brengen wij u op de hoogte dat op deze werf op de volgende dagen werken worden of werden uitgevoerd:',
  'weekendWork.letterDay': '{date}, van {from} tot {to}, aantal werknemers: {n}',
  'weekendWork.letterGround': 'Ingeroepen afwijking: {ground}',
  'weekendWork.sign': 'Naam en handtekening:',
  'weekendWork.source':
    'Wet van 6 april 1960 betreffende de uitvoering van bouwwerken, art. 4 en 5, en koninklijk besluit van 30 mei 1960, art. 2, zoals het project ze leest; niet nagekeken door een specialist. De wet geldt voor de werken die ze opsomt, van grondwerken tot metaalconstructie. Een werkgever zonder arbeidsreglement op de werf kan geen afwijking inroepen. Alleen geplande diensten staan hier, geen geregistreerde tijd zonder geplande dienst.',
  'committees.back': 'Instellingen',
  'committees.title': 'Paritair comité',
  'committees.linkHint': 'het comité dat je sociaal secretariaat gebruikt, per personeelsgroep',
  'committees.intro':
    'Het paritair comité dat je sociaal secretariaat gebruikt voor arbeiders en voor ander personeel, elk vanaf een datum. Flie beslist over geen enkel comité, leest geen RSZ-gegevens en houdt niets tegen; hier staat geen enkele medewerker.',
  'committees.todayTitle': 'Vandaag van toepassing',
  'committees.todayNone':
    '{group}: niet ingevuld. Je sociaal secretariaat weet welk comité het gebruikt.',
  'committees.todayCleared':
    '{group}: geen opgegeven sinds {from}. Je sociaal secretariaat weet welk comité het gebruikt.',
  'committees.todayValue': '{group}: paritair comité {committee}, sinds {from}',
  'committees.notConstruction':
    'De bouwnotities van Flie zijn geschreven voor paritair comité 124 (bouw) en gelden misschien niet voor deze medewerkers.',
  'committees.otherUsually':
    'Voor de bedienden van een bouwbedrijf is dat normaal paritair comité 200; je sociaal secretariaat bevestigt het.',
  'committees.group.manual': 'Arbeiders',
  'committees.group.other': 'Ander personeel',
  'committees.listTitle': 'Ingevulde waarden',
  'committees.none': 'Nog niets ingevuld.',
  'committees.committeeShown': 'paritair comité {committee}',
  'committees.notStated': 'geen opgegeven',
  'committees.since': 'Vanaf {from}',
  'committees.remove': 'Verwijderen',
  'committees.removeOne': '{name}, {from} verwijderen',
  'committees.addTitle': 'Een waarde invullen',
  'committees.group': 'Personeelsgroep',
  'committees.committee': 'Paritair comité (optioneel)',
  'committees.committeeHint':
    'Het nummer dat je sociaal secretariaat gebruikt, zoals 124. Laat leeg om vast te leggen dat er vanaf deze datum geen is opgegeven.',
  'committees.from': 'Vanaf',
  'committees.add': 'Invullen',
  'committees.added': '{name} ingevuld.',
  'committees.removed': '{name} verwijderd.',
  'committees.dateTaken':
    'Deze personeelsgroep heeft al een waarde vanaf die datum. Verwijder die eerst om ze te wijzigen.',
  'committees.numberFormat':
    'Typ het nummer zoals je sociaal secretariaat het schrijft, zoals 124 of 149.01, of laat het leeg.',
  'committees.helpTitle': 'Welk comité?',
  'committees.helpIntro':
    'Flie beslist over geen enkel comité. Je sociaal secretariaat weet welk comité het voor je bedrijf gebruikt. Dit zijn de bevoegdheidsartikels en grensregels zoals het project ze las.',
  'committees.helpMore': 'De bevoegdheidsregels en de lijst voor slecht weer',
  'committees.help.constructionTitle': 'Bouw',
  'committees.help.scope':
    'Koninklijk besluit van 4 maart 1975, art. 1: het comité voor het bouwbedrijf is bevoegd voor de werknemers die hoofdzakelijk handarbeid verrichten, en hun werkgevers, in de opgesomde vakken, onder meer grondwerken, metselwerk, dakwerken, schrijnwerk, schilderwerk, tegelwerk, verwarming, sanitair, stellingbouw en afbraak. Zijn collectieve arbeidsovereenkomsten zijn geregistreerd onder nummer 124 (bijvoorbeeld 156421/CO/124); het besluit zelf vermeldt het nummer niet.',
  'committees.help.office':
    'Bedienden vallen niet onder het comité voor het bouwbedrijf (zelfde artikel).',
  'committees.help.electricians':
    'Elektriciens (koninklijk besluit van 13 maart 1985, art. 1, 1): het subcomité voor elektriciens sluit de ondernemingen uit die onder het comité voor het bouwbedrijf vallen. Elektrische installatie in gebouwen staat niet in de bouwlijst; het leggen van ondergrondse leidingen zoals elektrische kabels wel.',
  'committees.help.metal':
    'Metalen schrijnwerk (koninklijk besluit van 5 juli 1978, art. 1, § 1, 1): blijft bij het comité voor de metaalbouw, behalve voor ondernemingen die meer dan de helft van hun jaarproductie met eigen personeel plaatsen, waarbij het plaatsen meer dan 35% van de uren van hun werknemers inneemt. De tekst noemt niet het comité waaronder die ondernemingen vallen.',
  'committees.help.wood':
    'Houten elementen plaatsen (koninklijk besluit van 18 mei 1973, art. 1, 3°): werknemers die houten bouwelementen uit de houtbewerking plaatsen, krijgen de arbeidsvoorwaarden van het comité voor het bouwbedrijf.',
  'committees.help.cleaning':
    'Schoonmaak (koninklijk besluit van 9 februari 1971, art. 1): het comité voor de schoonmaak is niet bevoegd voor bouwwerk.',
  'committees.help.otherTitle': 'Ander personeel',
  'committees.help.other':
    'Voor de bedienden van een bouwbedrijf is dat normaal paritair comité 200, het aanvullend paritair comité voor de bedienden: daar worden de sectorakkoorden voor de bedienden in de bouw gesloten, tot eind 2026 de pensioenovereenkomst 192922/CO/200 en vanaf 1 januari 2027 202739/CO/200, voor “PC 200 Bedienden die werkzaam zijn in de Ondernemingsactiviteit Bouw”. Het koninklijk besluit van 4 november 1974 (art. 1, zoals vervangen vanaf 17 april 2014) dekt bedienden die hoofdzakelijk hoofdarbeid verrichten en onder geen eigen comité vallen, en noemt de bouw niet. FOD WASO (geen wet) zegt dat de hoofdactiviteit van de werkgever het comité bepaalt. Je sociaal secretariaat bevestigt welk comité van toepassing is.',
  'committees.help.weatherTitle': 'Loon bij slecht weer',
  'committees.help.weather':
    'Het koninklijk besluit van 16 december 1981, art. 1, geldt voor arbeiders van bouwwerkgevers wier normale activiteit op de lijst staat, onder meer grondwerken, funderingen, wegen en bestratingen, metsel-, beton- en rioleringswerken, afbraak, asfalt, stellingbouw, ondergrondse leidingen, afsluitingen, voegwerk en dakwerken. Schilderwerk, tegelwerk, schrijnwerk en sanitair of verwarming staan er niet op. Flie vergelijkt deze lijst niet met je activiteit.',
  'committees.source':
    'Koninklijke besluiten van 4 maart 1975, 18 mei 1973, 5 juli 1978, 13 maart 1985, 9 februari 1971, 4 november 1974 en 16 december 1981, en overeenkomsten 192922/CO/200 en 202739/CO/200, zoals het project ze las; niet nagekeken door een specialist.',
  'corrections.open': 'Corrigeren',
  'corrections.entries': 'Registraties deze week',
  'corrections.added': 'toegevoegd door een nakijker',
  'corrections.void': 'Ongeldig maken',
  'corrections.voided': 'telt niet meer',
  'corrections.voidedList': 'Vervallen registraties',
  'corrections.change': 'Tijd wijzigen',
  'corrections.changeButton': 'Wijziging opslaan',
  'corrections.cancel': 'Annuleren',
  'corrections.voidReason': 'Waarom mag "{entry}" niet meer meetellen? (minstens 3 tekens)',
  'corrections.addTitle': 'Ontbrekende registratie toevoegen',
  'corrections.type': 'Registratie',
  'corrections.when': 'Datum en tijd',
  'corrections.site': 'Werf',
  'corrections.reason': 'Reden',
  'corrections.addButton': 'Registratie toevoegen',
  'corrections.kind.start': 'Start',
  'corrections.kind.break': 'Pauze',
  'corrections.kind.resume': 'Hervatten',
  'corrections.kind.stop': 'Stop',
  'today.siteTitle': 'Je werf vandaag',
  'today.sitesTitle': 'Je werven vandaag',
  'today.noSite':
    'Er is vandaag geen werf voor je gepland. Je kunt straks zelf je werf kiezen bij het starten.',
  'today.supervising': 'Je bent ploegleider op deze werf',
  'sites.title': 'Werven',
  'sites.projects': 'Projecten',
  'sites.newProject': 'Nieuw project',
  'sites.projectName': 'Projectnaam',
  'sites.sites': 'Werven',
  'sites.newSite': 'Nieuwe werf',
  'sites.siteName': 'Naam van de werf',
  'sites.address': 'Adres',
  'sites.project': 'Project',
  'sites.noProject': 'Geen project',
  'sites.crew': 'Ploeg',
  'sites.noCrew': 'Niemand is aan deze werf toegewezen.',
  'sites.assign': 'Toewijzen aan deze werf',
  'sites.worker': 'Medewerker',
  'sites.siteRole': 'Rol op de werf',
  'sites.startsOn': 'Eerste dag',
  'sites.endAssignment': 'Toewijzing van {name} beëindigen',
  'sites.endShort': 'Toewijzing beëindigen',
  'sites.endPrompt': 'Laatste werkdag van {name} op deze werf (JJJJ-MM-DD):',
  'sites.supervisedOnly': 'Werven waar je vandaag ploegleider bent.',
  'sites.noneSupervised': 'Je bent vandaag op geen enkele werf ploegleider.',
  'sites.archived':
    'Gearchiveerde werven blijven bewaard voor de geschiedenis en exports, maar worden niet meer aangeboden voor nieuw werk.',
  'sites.back': 'Alle werven',
  'sites.ended': 'Beëindigd',
  'workers.title': 'Medewerkers',
  'workers.employers': 'Werkgevers',
  'workers.newEmployer': 'Onderaannemer toevoegen',
  'workers.employerName': 'Bedrijfsnaam',
  'workers.ownCompany': 'Je eigen bedrijf',
  'workers.list': 'Medewerkers',
  'workers.newWorker': 'Medewerker toevoegen',
  'workers.name': 'Naam',
  'workers.employer': 'Werkgever',
  'workers.startsOn': 'Startdatum',
  'workers.login': 'Gebruikersaccount',
  'workers.noLogin': 'Geen account',
  'workers.hasLogin': 'Heeft account',
  'workers.deactivate': 'Deactiveren',
  'workers.reactivate': 'Heractiveren',
  'workers.inactive': 'Inactief',
  'workers.engagement': '{employer} vanaf {from}',
  'workers.engagementEnded': '{employer}, {from} tot {to}',
  'workers.endEngagement': 'Tewerkstelling beëindigen',
  'workers.endPrompt': 'Laatste werkdag van {name} bij {employer} (JJJJ-MM-DD):',
  'workers.hint':
    'Medewerkers zijn de mensen op de werf. Onderaannemers kun je zonder account toevoegen.',
  'workOrders.title': 'Werkbonnen',
  'workOrders.none': 'Geen werkbonnen voor vandaag.',
  'workOrders.noneSite': 'Nog geen werkbonnen op deze werf.',
  'workOrders.planned': 'Gepland {date}',
  'workOrders.for': 'Voor {name}',
  'workOrders.unassigned': 'Nog niet toegewezen',
  'workOrders.start': 'Starten',
  'workOrders.complete': 'Klaar melden',
  'workOrders.completeNote': 'Opmerking voor de werfleider (optioneel)',
  'workOrders.accept': 'Aanvaarden',
  'workOrders.return': 'Terugsturen',
  'workOrders.returnReason': 'Wat moet er nog gebeuren?',
  'workOrders.assign': 'Toewijzen',
  'workOrders.reassign': 'Opnieuw toewijzen',
  'workOrders.assignTo': 'Toewijzen aan',
  'workOrders.chooseWorker': 'Kies een werknemer',
  'workOrders.noCrew': 'Wijs eerst werknemers toe aan deze werf.',
  'workOrders.new': 'Nieuwe werkbon',
  'workOrders.titleField': 'Titel',
  'workOrders.description': 'Omschrijving',
  'workOrders.plannedOn': 'Geplande datum',
  'workOrders.create': 'Aanmaken',
  'workOrders.created': 'Werkbon aangemaakt.',
  'workOrders.note': 'Opmerking: {note}',
  'workOrders.changed':
    'Iemand wijzigde deze werkbon intussen. De nieuwste versie staat er nu; controleer en probeer opnieuw.',
  'workOrders.cancel': 'Annuleren',
  'workOrders.send': 'Versturen',
  'workOrders.waiting': 'Wacht om verzonden te worden vanaf dit toestel.',
  'workOrders.notSent': '{action} werd niet aanvaard: {reason}',
  'workOrders.notSentGone': '“{title}” staat niet meer bij je werkopdrachten.',
  'workOrders.changedMeanwhile':
    'de werkopdracht is intussen gewijzigd, bijvoorbeeld opnieuw toegewezen of teruggestuurd.',
  'workOrders.tryAgain': 'Opnieuw proberen',
  'workOrders.discard': 'Verwijderen',
  'workOrders.gone': 'Deze werkopdracht is niet meer de jouwe. Je actie werd verwijderd.',
  'workOrderState.draft': 'Ontwerp',
  'workOrderState.assigned': 'Toegewezen',
  'workOrderState.in-progress': 'Bezig',
  'workOrderState.completed': 'Klaar',
  'workOrderState.accepted': 'Aanvaard',
  'overview.title': 'Overzicht',
  'overview.asOf': 'Stand van {time}.',
  'overview.allClear': 'Er is nu niemand aan het werk en er wacht niets.',
  'overview.refresh': 'Vernieuwen',
  'overview.working': 'Nu aan het werk',
  'overview.sitePending': 'werf nog niet gekozen',
  'overview.since': 'sinds {time}',
  'overview.onBreakSince': 'in pauze sinds {time}',
  'overview.pendingSites': 'Starts zonder werf',
  'overview.approvals': 'Weken goed te keuren',
  'overview.toAccept': 'Werkbonnen te aanvaarden',
  'overview.week': 'week van {date}',
  'compliance.title': 'Verplichtingen',
  'compliance.todayTitle': 'Verplichtingen vandaag',
  'compliance.openPage': 'Redenen, volgende stappen en bewijs',
  'compliance.intro':
    'Wat de vastgelegde regels per werf zeggen. “Nog niet bepaald” betekent dat Flie het nog niet kan zeggen, omdat een gegeven of een nagekeken regel ontbreekt; de regel zegt wat je moet invullen of wie je het vraagt.',
  'compliance.date': 'Voor {date}, voor het bedrijf.',
  'compliance.dayNav': 'Getoonde dag',
  'compliance.previousDay': 'Vorige dag',
  'compliance.nextDay': 'Volgende dag',
  'compliance.today': 'Vandaag',
  'compliance.noProject': 'Werven zonder project',
  'compliance.counts': '{required} verplicht, {unknown} nog niet bepaald',
  'compliance.noSites': 'Geen actieve werven om na te kijken.',
  'compliance.abroad':
    'Buiten België: {names}. De verplichtingen in Flie zijn geschreven voor werven in België, dus Belgische regels worden voor deze werven niet beoordeeld, en Flie controleert geen regel van het land waar het werk gebeurt.',
  'compliance.next': 'Volgende stap:',
  'compliance.toDecide': 'Om te bepalen:',
  'compliance.installation': 'Voor de hele installatie',
  'compliance.installationLine':
    'Nog niet bepaald voor de hele installatie: {obligations}. Om te bepalen: {next}.',
  'compliance.why': 'Waarom:',
  'compliance.notApplicable': 'Niet van toepassing ({count})',
  'compliance.sources': 'Regels en bronnen',
  'compliance.version': 'versie {version}',
  'compliance.validFrom': 'beslist vanaf {date}',
  'compliance.noInstrument':
    'De wet achter deze regel is nog niet vastgelegd, dus ze staat altijd als nog niet bepaald.',
  'compliance.notAdvice':
    'Dit is een lezing van de vastgelegde bronnen, geen juridisch advies. Kijk het na met je adviseur of sociaal secretariaat.',
  'compliance.obligation.attendance-ciaw': 'Dagelijkse aanwezigheid in Checkinatwork (CIAW)',
  'compliance.obligation.attendance-ciao-construction':
    'Aankomst en vertrek in Check In and Out at Work (CIaO), bouw',
  'compliance.obligation.attendance-ciao-cleaning':
    'Begin, einde en pauzes in Check In and Out at Work (CIaO), schoonmaak',
  'compliance.obligation.declaration-of-works': 'Aangifte van werken',
  'compliance.state.required': 'Verplicht',
  'compliance.state.not-applicable': 'Niet van toepassing',
  'compliance.state.unknown': 'Nog niet bepaald',
  'compliance.reason.threshold-reached':
    'De vastgelegde gegevens vallen onder de regel en bereiken de drempel.',
  'compliance.reason.activity-not-covered': 'De aangegeven activiteit valt niet onder deze regel.',
  'compliance.reason.below-threshold':
    'Het vastgelegde totaal van de werken op de werf ligt onder de drempel. Ga na of het het bedrag van de hele werf is, niet alleen van uw contract.',
  'compliance.reason.below-declaration-threshold':
    'De waarde van de werken die aan je bedrijf zijn toevertrouwd, ligt onder het bedrag vanaf hetwelk ze worden aangegeven (koninklijk besluit van 27 december 2007, art. 31).',
  'compliance.reason.before-cleaning-start': 'Vóór de startdatum voor schoonmaak.',
  'compliance.reason.before-ciao-start':
    'Vóór 1 januari 2027: tot dan registreert de wet de aanwezigheid per dag, niet elke aankomst en elk vertrek (koninklijk besluit van 16 september 2026, art. 8).',
  'compliance.reason.from-ciao-start':
    'Vanaf 1 januari 2027 registreert de wet in de plaats daarvan elke aankomst en elk vertrek (programmawet van 30 mei 2026, art. 124 tot 127; koninklijk besluit van 16 september 2026, art. 8).',
  'compliance.reason.not-in-force': 'Deze regel geldt op deze dag niet meer.',
  'compliance.reason.other-region': 'Deze regel hoort bij een ander gewest.',
  'compliance.reason.no-duty-for-party':
    'Flie legt voor deze partij geen aparte plicht onder deze regel vast.',
  'compliance.reason.several-subcontractors':
    'Het bedrijf deed op dit project een beroep op twee of meer onderaannemers: geen enkel bedrag is vrijgesteld.',
  'compliance.reason.prior-notice-works':
    'Voor de werken is een voorafgaande kennisgeving volgens de Welzijnswet nodig. De gelezen teksten beslissen niet of die voor bouwwerken de vrijstelling onder de bedragen opheft: de wet van 27 juni 1969, art. 30bis, § 9, derde lid, noemt alleen de ‘andere werken’ van § 1, 1°, b). Vraag het aan je adviseur. De gelezen teksten rekenen niets aan voor een aangifte; wie verplichte werken niet aangeeft, is 5% van hun bedrag zonder btw verschuldigd (art. 30bis, § 8). De voorafgaande kennisgeving zelf is hoe dan ook verplicht (koninklijk besluit van 25 januari 2001, art. 45 en 46).',
  'compliance.reason.engaged-subcontractor':
    'Het bedrijf deed als onderaannemer zelf een beroep op een onderaannemer op dit project.',
  'compliance.reason.no-subcontractor':
    'Het bedrijf deed als onderaannemer geen beroep op een onderaannemer op dit project.',
  'compliance.reason.contract-role-unknown':
    'Het project legt niet vast of het bedrijf hoofdaannemer of onderaannemer is.',
  'compliance.reason.contract-role-conflict':
    'De keten duidt het bedrijf aan als opdrachtgever. Wie werken zelf voor eigen rekening uitvoert, of werken voor eigen rekening uitvoert of laat uitvoeren om het goed daarna te vervreemden, wordt met de aannemer gelijkgesteld en geeft de werken aan (art. 30bis, § 7, vijfde lid); anders doet de aannemer de aangifte. Pas de keten aan of vraag het je adviseur.',
  'compliance.reason.contract-value-unknown':
    'Het project heeft geen contractwaarde zonder btw vastgelegd.',
  'compliance.reason.subcontractors-unknown':
    'Noch de keten van bedrijven noch de onderaannemingsniveaus van het project zijn vastgelegd.',
  'compliance.reason.subcontractor-count-unclear':
    'Onder € 5.000 hangt het ervan af of de onderaannemers van een onderaannemer meetellen, wat de gelezen teksten niet regelen (koninklijk besluit van 27 december 2007, art. 31).',
  'compliance.reason.prior-notice-unknown':
    'Onder de drempels hangt het ervan af of de werken een voorafgaande kennisgeving volgens de Welzijnswet nodig hebben, wat niet vastgelegd is.',
  'compliance.reason.activity-unknown':
    'Voor deze werf is op deze dag geen aangifte van werken vastgelegd, en de aangegeven activiteit en het bedrag bepalen welke hiervan gelden.',
  'compliance.reason.activity-not-modelled': 'Flie modelleert deze activiteit niet.',
  'compliance.reason.declaration-unknown':
    'Bij de aangifte van werken ontbreekt het nummer, het bedrag of het niveau van onderaanneming.',
  'compliance.reason.start-date-unknown':
    'De startdatum van CIaO voor de bouw is in deze installatie niet ingesteld, dus Flie kan niet zeggen of CIAW of CIaO geldt.',
  'compliance.reason.concrete-before-ciao-start':
    'Of CIAW deze betonlevering vóór de start van CIaO dekt, is niet uitgeklaard.',
  'compliance.reason.cleaning-before-decree':
    'Het hoofdstuk schoonmaak van de programmawet van 26 december 2022 gold vanaf 1 januari 2024 (art. 48), maar het koninklijk besluit dat zegt hoe te registreren pas vanaf 1 september 2024 (art. 13). Wat daartussen gold, regelen de bewaarde teksten niet.',
  'compliance.reason.ciao-in-law-before-configured-start':
    'Volgens de wet wordt elke aankomst en elk vertrek geregistreerd vanaf 1 januari 2027 (welzijnswet art. 31ter, § 2, en 31sexies, § 1, gewijzigd bij de programmawet van 30 mei 2026; koninklijk besluit van 16 september 2026, art. 8). Je installatie start CIaO later; hoe tot dan te registreren, regelen de bewaarde teksten niet — vraag het aan de RSZ.',
  'compliance.reason.region-unknown':
    'Voor de werf is geen gewest vastgelegd, en deze regels hangen af van het gewest.',
  'compliance.reason.rule-not-validated':
    'Flie heeft de wet achter deze regel en de datum van inwerkingtreding nog niet vastgelegd, dus kan het niet zeggen of ze geldt.',
  'compliance.reason.period-not-validated':
    'Voor deze dag is geen versie van deze regel nagekeken.',
  'compliance.reason.other': 'Er is geen uitleg beschikbaar voor dit resultaat.',
  'compliance.action.register-ciaw-before-work':
    'zorg dat elke persoon die in jouw opdracht de werf betreedt, elke dag in Checkinatwork geregistreerd is voor hij de werf betreedt',
  'compliance.action.provide-registration-means':
    'zorg dat elke persoon op de werf zich kan registreren en dat ook doet',
  'compliance.action.register-arrival-departure':
    'elke persoon registreert zelf elke aankomst en elk vertrek',
  'compliance.action.register-start-end-breaks':
    'elke persoon registreert zelf begin, einde en pauzes',
  'compliance.action.record-declaration': 'leg de aangifte van werken voor deze werf vast',
  'compliance.action.record-region': 'leg het gewest van deze werf vast',
  'compliance.action.configure-ciao-start':
    'vraag wie de installatie beheert om de startdatum van CIaO in te stellen',
  'compliance.action.declare-works-before-start':
    'geef de werken aan bij de RSZ voor ze beginnen, en leg de aangifte vast in de keten',
  'compliance.action.inform-contractor-before-subcontracting':
    'breng je aannemer schriftelijk op de hoogte voor je een onderaannemer inschakelt',
  'compliance.action.record-contract-and-chain':
    'leg het contract en de keten van het project vast',
  'compliance.action.ask-adviser': 'vraag je adviseur of sociaal secretariaat of ze geldt',
  'personDuties.title': 'Mensen op de werf ({count})',
  'personDuties.none': 'Niemand is op deze dag aan deze werf toegewezen.',
  'personDuties.fromAssignments':
    'Volgens de toewijzingen: wie hier zonder toewijzing werkt, staat er niet bij.',
  'personDuties.unknown': 'nog niet bekend: {obligations}',
  'personDuties.noDuty': 'Geen persoonlijke registratie volgens de vastgelegde regels.',
  'personDuties.ciawOwnDuty':
    'Tot 31 december 2026 moet elke persoon die op een werf onder CIAW komt ook zelf onmiddellijk en dagelijks zijn aanwezigheid registreren (Welzijnswet, art. 31sexies, § 1), tenzij de registratie op een andere plaats dan de werf gebeurt (§ 3). Flie vraagt werknemers geen stap voor CIAW: het bedrijf registreert hen in Checkinatwork voor ze de werf betreden.',
  'personDuties.action.register-arrival-departure':
    'registreert zelf elke aankomst en elk vertrek (CIaO)',
  'personDuties.action.register-start-end-breaks': 'registreert zelf begin, einde en pauzes (CIaO)',
  'myDuties.title': 'Mijn plichten vandaag',
  'myDuties.action.register-arrival-departure':
    'Registreer zelf elke aankomst en elk vertrek in Check In and Out at Work (CIaO), op het moment zelf.',
  'myDuties.action.register-start-end-breaks':
    'Registreer zelf je begin, einde en pauzes in Check In and Out at Work (CIaO).',
  'myDuties.notAdvice':
    'Volgens de regels en feiten die Flie heeft vastgelegd. Flie registreert niet voor jou.',
  'myDuties.offline': 'Je plichten voor vandaag verschijnen als je online bent.',
  'materials.title': 'Gebruikt materiaal',
  'materials.none': 'niets geboekt',
  'materials.add': 'Materiaal boeken',
  'materials.item': 'Artikel',
  'materials.quantity': 'Hoeveelheid',
  'materials.unit': 'Eenheid',
  'materials.book': 'Boeken',
  'materials.cancel': 'Annuleren',
  'materials.rows': 'Alle boekingen ({count})',
  'materials.bookedBy': 'door {name}, {time}',
  'materials.undoneBy': 'ongedaan gemaakt door {name}, {time}',
  'materials.undo': 'Ongedaan maken',
  'materials.undoLabel': 'Boeking van {item} ongedaan maken',
  'materials.booked': 'Geboekt. Een vergissing maak je ongedaan, je past ze nooit aan.',
  'materials.undone': 'De boeking van {item} is ongedaan gemaakt.',
  'materials.waiting': 'Wacht om te versturen',
  'materials.waitingLabel': 'Boekingen op deze telefoon',
  'materials.retry': 'Opnieuw proberen',
  'materials.discard': 'Weggooien',
  'materials.itemMissing': 'Geef het artikel een naam.',
  'materials.quantityInvalid': 'Geef een hoeveelheid groter dan nul, met hoogstens drie decimalen.',
  'materials.offline': 'Ongedaan maken vraagt een verbinding. Probeer opnieuw als je online bent.',
  'materials.refused.not-bookable':
    'Materiaal boek je alleen op werk dat bezig of klaar is, niet voor de start of na aanvaarding.',
  'materials.refused.too-many-materials':
    'Deze opdracht heeft het aantal boekingen bereikt dat deze installatie toelaat.',
  'materials.refused.worker-inactive': 'Je medewerkersfiche is niet meer actief.',
  'materials.refused.already-reversed': 'Die boeking is al ongedaan gemaakt.',
  'materials.refused.not-reversible':
    'Een ongedaanmaking maak je niet ongedaan; boek het materiaal opnieuw.',
  'materials.refused.other': 'De boeking is geweigerd.',
  'materials.unit.piece': 'stuks',
  'materials.unit.metre': 'm',
  'materials.unit.square-metre': 'm²',
  'materials.unit.cubic-metre': 'm³',
  'materials.unit.kilogram': 'kg',
  'materials.unit.tonne': 't',
  'materials.unit.litre': 'l',
  'materials.unit.bag': 'zakken',
  'materials.unit.roll': 'rollen',
  'materials.unit.box': 'dozen',
  'materials.unit.pack': 'pakken',
  'quotes.nav': 'Offertes',
  'quotes.title': 'Offertes',
  'quotes.intro':
    'Gedetailleerde offertes per project: arbeid, materiaal, machine-uren en andere lijnen, met uw eigen kostenraming. Stuur een versie ter beoordeling, noteer het antwoord van de klant, en de aanvaarde versie wordt het projectbudget.',
  'quotes.noBudget': 'Nog geen aanvaarde offerte, dus geen budget.',
  'quotes.projectBudget': 'Projectbudget uit aanvaarde offertes: {amount} exclusief belasting.',
  'quotes.none': 'Nog geen offertes.',
  'quotes.newTitle': 'Nieuwe offerte',
  'quotes.needTaxCode': 'Voeg hieronder minstens één btw-code toe voor u lijnen toevoegt.',
  'quotes.project': 'Project',
  'quotes.chooseProject': 'Kies een project',
  'quotes.titleField': 'Titel',
  'quotes.start': 'Offerte starten',
  'quotes.startMissing': 'Kies een project en typ een titel.',
  'taxCodes.title': 'Btw-codes',
  'taxCodes.intro':
    'De eigen labels en tarieven van het bedrijf, voor offertes en facturen samen. Flie stelt geen tarief en geen wettelijke vermelding voor: typ wat de boekhouder opgeeft. Een tarief verandert nooit na het bewaren; voeg voor een ander tarief een nieuwe code toe en archiveer de oude.',
  'taxCodes.archived': 'gearchiveerd',
  'taxCodes.archive': 'Archiveren',
  'taxCodes.restore': 'Terugzetten',
  'taxCodes.archiveOne': '{name} archiveren',
  'taxCodes.restoreOne': '{name} terugzetten',
  'taxCodes.none': 'Nog geen btw-codes.',
  'taxCodes.label': 'Label',
  'taxCodes.rate': 'Tarief (%)',
  'taxCodes.rateHint': 'Bijvoorbeeld 6 of 12,5.',
  'taxCodes.note': 'Vermelding op facturen (optioneel)',
  'taxCodes.add': 'Btw-code toevoegen',
  'taxCodes.invalid': 'Typ een label en een tarief van 0 tot 100 met hoogstens twee decimalen.',
  'taxCodes.added': 'Btw-code {name} toegevoegd.',
  'taxCodes.archivedDone': 'Btw-code {name} gearchiveerd.',
  'taxCodes.restored': 'Btw-code {name} teruggezet.',
  'taxCodes.editNote': 'Vermelding wijzigen',
  'taxCodes.editNoteOne': 'Vermelding van {name} wijzigen',
  'taxCodes.noteOf': 'Vermelding op facturen met {name}',
  'taxCodes.noteHint':
    'Hoogstens 2.000 tekens. Factuurlijnen die je vanaf nu toevoegt, krijgen de nieuwe vermelding; lijnen met de oude houden die.',
  'taxCodes.noteSaved': 'Vermelding van {name} opgeslagen.',
  'quotes.versionState': 'Versie {number}: {state}',
  'quotes.state.draft': 'ontwerp',
  'quotes.state.in-review': 'ter beoordeling verstuurd',
  'quotes.state.accepted': 'aanvaard',
  'quotes.state.rejected': 'geweigerd',
  'quotes.budgetVersion': 'Budget: versie {number}, {amount} exclusief belasting',
  'quotes.back': 'Offertes',
  'quotes.versions': 'Versies',
  'quotes.isBudget': 'Aanvaard en vastgezet: deze versie is het projectbudget.',
  'quotes.wasBudget': 'Eerder aanvaard; een latere aanvaarde versie is nu het budget.',
  'quotes.inReviewHint':
    'Ter beoordeling verstuurd. Druk het exemplaar voor de klant af en noteer daarna of de klant het aanvaardde.',
  'quotes.rejectedHint':
    'Geweigerd door de klant. Wijzig ze om een nieuwe versie voor te bereiden.',
  'quotes.draftHint': 'Ontwerp: alleen een ontwerp kan worden gewijzigd.',
  'quotes.editTitle': 'Lijnen',
  'quotes.line': 'Lijn {number}',
  'quotes.kind': 'Soort',
  'quotes.kind.labour': 'Arbeid',
  'quotes.kind.material': 'Materiaal',
  'quotes.kind.machine': 'Machine',
  'quotes.kind.other': 'Andere',
  'quotes.description': 'Omschrijving',
  'quotes.quantity': 'Hoeveelheid',
  'quotes.unit': 'Eenheid',
  'quotes.unit.hour': 'uren',
  'quotes.unit.day': 'dagen',
  'quotes.unit.lump-sum': 'forfait',
  'quotes.unitPrice': 'Prijs per eenheid (€)',
  'quotes.unitCost': 'Uw kost per eenheid (€)',
  'quotes.taxCode': 'Btw-code',
  'quotes.amount': 'Bedrag',
  'quotes.lineAmount': 'Lijnbedrag: {amount} exclusief belasting',
  'quotes.lineIncomplete': 'Vul de omschrijving, hoeveelheid, prijs en btw-code aan.',
  'quotes.lineInvalid':
    'Lijn {number} is niet volledig: controleer de omschrijving, hoeveelheid, prijzen en btw-code.',
  'quotes.removeLine': 'Lijn verwijderen',
  'quotes.removeLineOne': 'Lijn {number} verwijderen',
  'quotes.addLine': 'Lijn toevoegen',
  'quotes.send': 'Ter beoordeling sturen',
  'quotes.unsaved': 'Niet-bewaarde wijzigingen: bewaar voor u verstuurt.',
  'quotes.linesTitle': 'Lijnen',
  'quotes.accept': 'Klant aanvaardde',
  'quotes.reject': 'Klant weigerde',
  'quotes.amend': 'Wijzigen in een nieuwe versie',
  'quotes.confirmAccept':
    'Noteren dat de klant deze versie aanvaardde? Ze wordt dan vastgezet en wordt het projectbudget.',
  'quotes.totalsTitle': 'Totalen',
  'quotes.net': 'Totaal exclusief belasting',
  'quotes.taxOn': '{label} ({rate}) op {base}',
  'quotes.taxTotal': 'Belasting',
  'quotes.gross': 'Totaal inclusief belasting',
  'quotes.cost': 'Uw geraamde kost',
  'quotes.margin': 'Verwachte marge exclusief belasting',
  'quotes.costUnknown': 'onbekend: een lijn heeft geen kost',
  'quotes.roundingRule':
    'Elke lijn wordt op de cent afgerond; belasting wordt eenmaal per btw-code berekend op de som van haar lijnen. De server controleert elk bedrag opnieuw.',
  'quotes.costsPrivate':
    'Kosten en marges ziet alleen een beheerder, nooit op het exemplaar voor de klant.',
  'quotes.copyTitle': 'Offerte',
  'quotes.holdsHint': 'Komt op dit exemplaar. Een lege dag wordt niet afgedrukt.',
  'quotes.print': 'Exemplaar voor de klant afdrukken',
  'quotes.saved': 'Ontwerp bewaard.',
  'quotes.moved.in-review': 'Ter beoordeling verstuurd.',
  'quotes.moved.accepted': 'Aanvaard: deze versie is nu het projectbudget.',
  'quotes.moved.rejected': 'Als geweigerd genoteerd.',
  'quotes.amended': 'Nieuw ontwerp gemaakt van deze versie. De vorige versie blijft ongewijzigd.',
  'quotes.error.stale': 'Iemand wijzigde deze offerte intussen. Ze is opnieuw ingelezen.',
  'quotes.error.open': 'Een andere versie is nog open. Werk die eerst af.',
  'quotes.error.noLines': 'Bewaar minstens één lijn voor u verstuurt.',
  'quotes.error.invalid': 'Een veld is niet geldig. Controleer de lijnen en probeer opnieuw.',
  'quotes.plan.title': 'Het veiligheids- en gezondheidsplan van de klant',
  'quotes.plan.requested': 'De prijsvraag bevat een veiligheids- en gezondheidsplan',
  'quotes.plan.advice':
    'Bij zo’n plan voegt een inschrijver twee documenten bij de offerte: hoe er met het plan rekening wordt gehouden, en een afzonderlijke prijs voor de preventiemaatregelen. Een openbare opdrachtgever vraagt ze alleen waar de veiligheidscoördinator aantoont dat ze nodig zijn. Kijk na of de documenten deze stukken verplicht maken. Flie beoordeelt niet of aan het plan is voldaan.',
  'quotes.plan.source':
    'Bron: koninklijk besluit van 25 januari 2001, art. 30 (lezing door AI, niet nagekeken door een specialist). Kleinere werven met een schriftelijke overeenkomst in plaats van een plan vallen erbuiten.',
  'quotes.plan.reference': 'Referentie van het plan',
  'quotes.plan.parts': 'Stukken of onderdelen die gevraagd worden (niet verplicht)',
  'quotes.plan.asked': 'Gevraagd: {parts}',
  'quotes.plan.approach': 'Hoe wij met het plan rekening houden',
  'quotes.plan.approachHint':
    'De maatregelen die u op de lijnen aanduidt en het bedrijf van de coördinator worden bij deze tekst afgedrukt. Typ geen namen van personen.',
  'quotes.plan.addHeadings': 'Tussentitels toevoegen',
  'quotes.plan.headings':
    'Volgorde van de werken:\n\nMaatregelen per risico:\n\nToegang tot de werf:\n\nCoördinatie met anderen:\n\nCommunicatie:',
  'quotes.plan.copyFrom': 'Een tekst overnemen uit een andere offerte',
  'quotes.plan.chooseText': 'Kies een offerte',
  'quotes.plan.copy': 'Deze tekst toevoegen',
  'quotes.plan.showTexts': 'Eerdere teksten tonen',
  'quotes.plan.noTexts': 'Nog geen andere offerte heeft zo’n tekst.',
  'quotes.plan.tooLong': 'Samen zijn de teksten langer dan 4.000 tekens. Kort eerst uw tekst in.',
  'quotes.plan.prevention': 'Preventiemaatregel uit het veiligheidsplan',
  'quotes.premium.title': 'Gegevens voor een renovatiepremie',
  'quotes.premium.open': 'Nog open voor de premiefiche: {fields}.',
  'quotes.premium.low':
    '{field} is lager dan {limit}, de laagste waarde die het gewest aanvaardt volgens de regels die nu in Flie staan.',
  'quotes.premium.high':
    '{field} is hoger dan {limit}, de hoogste waarde die het gewest aanvaardt volgens de regels die nu in Flie staan.',
  'quotes.premium.hint':
    'Niet verplicht. De premiefiche bij de factuur neemt ze over. Ze staan niet op het exemplaar voor de klant.',
  'quotes.plan.tag': 'preventie',
  'quotes.plan.total': 'Preventiemaatregelen: {amount} exclusief btw, begrepen in het totaal',
  'quotes.plan.noLines':
    'Geen enkele lijn is als preventiemaatregel aangeduid, dus de afzonderlijke prijs ontbreekt.',
  'quotes.plan.noApproach':
    'Aanpak niet geschreven: het stuk over hoe u met het plan rekening houdt, ontbreekt.',
  'quotes.plan.noReference': 'De referentie van het plan is niet genoteerd.',
  'quotes.plan.canSend': 'U kunt de offerte toch versturen.',
  'quotes.plan.priceTitle': 'Afzonderlijke prijsberekening van de preventiemaatregelen',
  'quotes.plan.included':
    'Deze bedragen zijn begrepen in de prijs van de offerte. Ze komen er niet bovenop.',
  'quotes.plan.priceTotal': 'Totaal van de preventiemaatregelen exclusief btw',
  'quotes.plan.approachTitle': 'Hoe wij rekening houden met het veiligheids- en gezondheidsplan',
  'quotes.plan.quotation': 'Offerte',
  'quotes.plan.project': 'Project',
  'quotes.plan.notRecorded': 'niet genoteerd',
  'quotes.plan.measures': 'Preventiemaatregelen in onze offerte',
  'quotes.plan.coordinator': 'Bedrijf van de veiligheidscoördinator',
  'quotes.plan.coordinatorFailed':
    'Het bedrijf van de coördinator kon niet van de werven gelezen worden. Laad de pagina opnieuw voor u afdrukt.',
  'quotes.plan.print': 'Beide stukken afdrukken',
  'extras.measure': 'Bestelt meer van de preventiemaatregel “{description}” in',
  'measures.title': 'Later bestelde preventiemaatregelen',
  'measures.intro':
    'Bestelt de klant meer van een aangeduide maatregel, start dan hier het meerwerk. Het wordt een aparte offerte aan de prijs van de lijn, die de klant kan goedkeuren. De aanvaarde versie verandert niet.',
  'measures.quoted': 'In deze versie: {amount} zonder btw',
  'measures.quantity': 'Later besteld ({unit})',
  'measures.start': 'Meerwerk starten',
  'measures.startNamed': 'Meerwerk starten: {description}',
  'measures.newTitle': 'Meerwerk: {description}',
  'measures.noQuantity': 'Vul in hoeveel er besteld is.',
  'measures.noTaxCode':
    'De btw-code van deze lijn is uitgeschakeld en geen andere heeft hetzelfde tarief. Voeg er eerst een toe.',
  'contract.title': 'Particuliere klant: contractcontrole',
  'contract.intro':
    'Voor een contract met een particuliere klant. Advies op basis van de wetteksten hieronder, niet nagekeken door een jurist. Niets hier houdt de offerte of een factuur tegen.',
  'contract.unrecorded': 'Niet ingevuld',
  'contract.answer.yes': 'Ja',
  'contract.answer.no': 'Nee',
  'contract.answer.adviser': 'Vraag het de adviseur',
  'contract.article': 'art. {article}',
  'contract.tone.warn': 'Kijk dit na',
  'contract.tone.ask': 'Niet bekend',
  'contract.tone.ok': 'In orde',
  'contract.tone.info': 'Goed om te weten',
  'contract.source.insurance':
    'Wet van 31 mei 2017 op de verzekering van de tienjarige aansprakelijkheid',
  'contract.source.breyne': 'Wet Breyne van 9 juli 1971',
  'contract.source.breyne-decree': 'Koninklijk besluit van 21 oktober 1971',
  'contract.source.consumer': 'Wetboek van economisch recht',
  'contract.fact.architectRequired':
    'Werken aan een woning waarvoor een architect wettelijk verplicht is',
  'contract.hint.architectRequired':
    'Voor een woning in België. De architect of de gemeente kan het zeggen.',
  'contract.fact.breyne': 'Woningbouwcontract onder de wet Breyne',
  'contract.hint.breyne':
    'Een woning bouwen of leveren waarvoor de klant betaalt voor ze klaar is. Verbouwen of uitbreiden alleen als het contract ook de eigendom overdraagt en de werken minstens 80% van de verkoopprijs en meer dan € 18.600 kosten (koninklijk besluit van 21 oktober 1971, art. 1, § 5).',
  'contract.fact.offPremises': 'Ondertekend buiten uw verkoopruimte',
  'contract.hint.offPremises':
    'Bijvoorbeeld bij de klant thuis, of daar besproken en meteen daarna getekend. Aanvaard per e-mail, telefoon of online? Kies dan “Vraag het de adviseur”: ook dan kan de klant 14 dagen hebben (Wetboek van economisch recht, art. VI.47).',
  'contract.fact.newOrConverted': 'Nieuw gebouw of ingrijpende verbouwing',
  'contract.hint.newOrConverted':
    'Het Wetboek zegt niet wanneer een verbouwing ingrijpend is. Vraag het bij twijfel aan uw adviseur.',
  'contract.fact.depositCents': 'Voorschot bij ondertekening (€, inclusief btw)',
  'contract.fact.worksDoneCents': 'Waarde van de uitgevoerde werken tot nu (€, inclusief btw)',
  'contract.fact.askedCents': 'Gevraagd tot nu, voorschot inbegrepen (€, inclusief btw)',
  'contract.fact.guarantee': 'Waarborg voor de klant',
  'contract.guarantee.deposit':
    'Borgtocht van 5%: wij voldoen aan de eisen voor de erkenning van aannemers',
  'contract.guarantee.completion': 'Voltooiingswaarborg: wij voldoen er niet aan',
  'contract.fact.signedOn': 'Contract ondertekend op',
  'contract.fact.conditionMetOn': 'Vernomen dat de opschortende voorwaarde vervuld is op',
  'contract.fact.guaranteeProofOn': 'Bewijs van de waarborg gegeven op',
  'contract.fact.certificateGivenOn': 'Verzekeringsattest gegeven op',
  'contract.fact.provisionalOn': 'Akte van voorlopige oplevering getekend op',
  'contract.fact.firstReleaseOn': 'Vrijgave van de eerste helft gevraagd op',
  'contract.fact.finalOn': 'Akte van definitieve oplevering getekend op',
  'contract.fact.secondReleaseOn': 'Vrijgave van de tweede helft gevraagd op',
  'contract.items.title': 'Wat het contract moet bevatten',
  'contract.item.present': 'Staat in het contract',
  'contract.item.missing': 'Ontbreekt',
  'contract.item.owner': 'Wie eigenaar is van de grond en de bestaande gebouwen',
  'contract.item.permit':
    'Datum en voorwaarden van de bouwvergunning, of de voorwaarde dat ze wordt verkregen',
  'contract.item.financing':
    'Of het contract afhangt van de financiering van de klant, hoogstens drie maanden',
  'contract.item.description':
    'Nauwkeurige beschrijving van de privatieve en gemeenschappelijke delen',
  'contract.item.plans':
    'Plannen en gedetailleerde bestekken, ondertekend door een architect, als bijlage',
  'contract.item.price': 'Totale prijs, hoe die betaald wordt, en dat hij kan worden herzien',
  'contract.item.subsidies':
    'De gewestelijke tegemoetkomingen voor huisvesting, met hun basisvoorwaarden als bijlage',
  'contract.item.term':
    'Aanvangsdatum, termijn en vergoeding bij vertraging van minstens een normale huur',
  'contract.item.acceptance': 'Hoe de oplevering gebeurt',
  'contract.item.fifteen-days':
    'Dat beide partijen deze gegevens en stukken al vijftien dagen kennen',
  'contract.item.nullity':
    'Het recht om de nietigheid in te roepen in een apart lid in vet, met de volledige tekst van art. 7 en 12',
  'contract.save': 'Controle bewaren',
  'contract.saved': 'Controle bewaard.',
  'contract.stale':
    'Iemand heeft dit intussen gewijzigd. Het is opnieuw gelezen; kijk het na en bewaar nog eens.',
  'contract.badAmount':
    'Typ bedragen in euro met hoogstens twee decimalen, bijvoorbeeld 1250 of 1250,50.',
  'contract.note.architect-ask':
    'Niet bekend of een architect verplicht is, dus ook niet of het contract uw tienjarige verzekering moet vermelden. Vraag het de architect of uw adviseur.',
  'contract.note.architect-no':
    'Geen architect verplicht: deze wet vraagt geen vermelding van de verzekering.',
  'contract.note.insurance-missing':
    'Elk contractueel document moet de verzekeraar, zijn ondernemingsnummer en het polisnummer vermelden. Uw verzekering is nog niet ingevuld.',
  'contract.note.insurance-mention':
    'Staat op het klantexemplaar: {insurer}, ondernemingsnummer {number}, polis {policy}. Zet het ook op elk ander contractueel document.',
  'contract.note.certificate-due':
    'Geef het verzekeringsattest aan de klant en de architect voor de werken beginnen.',
  'contract.note.certificate-given':
    'Verzekeringsattest gegeven op {date}. Hou een exemplaar op de werf.',
  'contract.note.breyne-ask':
    'Niet bekend of de wet Breyne geldt, dus de checklist is onbekend. Vraag het uw adviseur voor de klant tekent of betaalt.',
  'contract.note.breyne-no': 'Ingevuld als geen Breyne-contract: geen checklist.',
  'contract.note.items-missing': 'Ontbreekt in het contract: {items}.',
  'contract.note.items-unknown': 'Nog niet nagekeken: {items}.',
  'contract.note.items-complete':
    'Elk punt van de checklist is ingevuld als aanwezig in het contract.',
  'contract.note.deposit-high':
    'Het voorschot van {deposit} is meer dan 5% van de totale prijs, namelijk {limit}.',
  'contract.note.deposit-ok':
    'Het voorschot van {deposit} blijft binnen 5% van de totale prijs, namelijk {limit}.',
  'contract.note.deposit-unknown':
    'Voorschot nog niet vergeleken. Het mag hoogstens 5% van de totale prijs zijn: {limit} voor deze versie.',
  'contract.note.claim-high':
    'U vroeg in totaal {asked}, meer dan de {done} aan uitgevoerde werken. Gedeeltelijke betalingen mogen niet hoger zijn dan de prijs van de uitgevoerde werken.',
  'contract.note.claim-ok': 'U vroeg in totaal {asked}, binnen de {done} aan uitgevoerde werken.',
  'contract.note.claim-unknown':
    'Typ de waarde van de uitgevoerde werken om ze te vergelijken met wat u vroeg. Gedeeltelijke betalingen mogen niet hoger zijn.',
  'contract.note.guarantee-ask':
    'Kies de waarborg: een borgtocht van 5% als u voor deze werken aan de eisen voor de erkenning van aannemers voldoet, anders een voltooiingswaarborg.',
  'contract.note.guarantee-deposit':
    'Borgtocht van 5% van de prijs van het gebouw, afgerond naar het hogere duizendtal, bij de Deposito- en Consignatiekas. Bij elke oplevering komt de helft vrij.',
  'contract.note.guarantee-completion':
    'Een kredietinstelling, hypotheekonderneming of verzekeraar stelt zich borg voor de voltooiing van de werken.',
  'contract.note.proof-unknown':
    'De klant krijgt het bewijs van de waarborg binnen 30 dagen na de ondertekening. Typ de dag van ondertekening om de laatste dag te zien.',
  'contract.note.proof-due': 'Geef de klant het bewijs van de waarborg uiterlijk op {due}.',
  'contract.note.proof-overdue':
    'Het bewijs van de waarborg moest er zijn op {due} en is niet ingevuld.',
  'contract.note.proof-given': 'Bewijs van de waarborg gegeven op {date}.',
  'contract.note.proof-late': 'Bewijs van de waarborg gegeven op {date}, na de laatste dag, {due}.',
  'contract.note.acceptance-deed':
    'De voorlopige en de definitieve oplevering worden alleen bewezen door een schriftelijke akte van beide partijen.',
  'contract.note.final-from':
    'Definitieve oplevering ten vroegste op {from}, een jaar na de voorlopige.',
  'contract.note.final-early':
    'Definitieve oplevering op {date} is te vroeg: een jaar na de voorlopige is {from}.',
  'contract.note.release-first':
    'De klant geeft de eerste helft van de borgtocht vrij uiterlijk op {due}, 15 dagen na uw vraag.',
  'contract.note.release-second':
    'De klant geeft de tweede helft van de borgtocht vrij uiterlijk op {due}, 15 dagen na uw vraag.',
  'contract.note.completion-ends': 'De voltooiingswaarborg eindigt bij de voorlopige oplevering.',
  'contract.note.premises-ask':
    'Niet bekend waar het contract wordt getekend, dus ook niet of de klant kan herroepen. Vraag het bij twijfel aan uw adviseur.',
  'contract.note.premises-no':
    'Getekend in uw verkoopruimte: het herroepingsrecht voor contracten die elders worden getekend speelt niet. Aanvaard per e-mail, telefoon of online? Dan kan de klant toch 14 dagen hebben (art. VI.47): vraag uw adviseur.',
  'contract.note.withdrawal-ask':
    'Niet bekend of dit een nieuw gebouw of een ingrijpende verbouwing is, dus ook niet of de klant kan herroepen. Vraag het uw adviseur voor de ondertekening.',
  'contract.note.withdrawal-none':
    'Geen herroepingstekst: voor een nieuw gebouw of een ingrijpende verbouwing is er geen herroepingsrecht. Zeg dat aan de klant voor de ondertekening.',
  'contract.note.withdrawal-applies':
    'De klant kan binnen 14 dagen herroepen. Geef de herroepingsinformatie en het modelformulier voor de ondertekening; zonder die informatie krijgt de klant 12 maanden extra. Dringende herstellingen waarvoor de klant u liet komen zijn een uitzondering.',
  'contract.note.withdrawal-until':
    'Getekend: de klant kan herroepen tot en met {date}, bij een dienstenovereenkomst.',
  'contract.note.withdrawal-moved':
    'Getekend: de klant kan herroepen tot en met {date}, bij een dienstenovereenkomst. De 14 dagen eindigen op {counted}, een weekenddag of feestdag, dus loopt de termijn tot de volgende werkdag (Verordening 1182/71, art. 3).',
  'contract.copy.insurance':
    'Verzekering tienjarige aansprakelijkheid: {insurer}, ondernemingsnummer {number}, polisnummer {policy}.',
  'contract.copy.dutchOnly':
    'De herroepingstekst hieronder is het officiële Nederlandse model; Flie heeft geen officiële Franse tekst. Gebruik voor een klant die een andere taal leest het officiële model in die taal. Vul de stippellijnen met de hand in.',
  'contract.insurance.title': 'Verzekering tienjarige aansprakelijkheid',
  'contract.insurance.intro':
    'Eén keer in te vullen, zoals op uw attest. Een offerte voor werken aan een woning waarvoor een architect verplicht is, vermeldt ze.',
  'contract.insurance.name': 'Verzekeraar',
  'contract.insurance.number': 'Ondernemingsnummer van de verzekeraar',
  'contract.insurance.policy': 'Polisnummer',
  'contract.insurance.numberDoubt':
    'Dit is geen geldig Belgisch ondernemingsnummer. Kijk het na op uw attest; een buitenlandse verzekeraar kan een ander nummer hebben.',
  'contract.insurance.save': 'Verzekering bewaren',
  'contract.insurance.saved': 'Verzekering bewaard.',
  'contract.insurance.incomplete': 'Vul de verzekeraar, het nummer en het polisnummer in.',
  'contract.insurance.link': 'Vul ze in bij Offertes',
  'signature.title': 'Handtekening van de klant',
  'signature.ask': 'Laat de klant tekenen',
  'signature.signedBy': 'Getekend door {name}',
  'signature.earlierVersion': 'Voor een eerdere versie: het huidige werk is niet getekend',
  'signature.drawingOf': 'Handtekening van {name}',
  'signature.waiting': 'Wacht om te versturen',
  'signature.discard': 'Weggooien',
  'signature.note': 'Opmerking: {note}',
  'signature.today': 'Datum: {date}',
  'signature.purpose': 'Ik bevestig dat dit werk is uitgevoerd zoals beschreven.',
  'signature.name': 'Uw naam',
  'signature.draw': 'Teken hieronder met uw vinger (niet verplicht)',
  'signature.pad': 'Tekenvak voor de handtekening',
  'signature.privacy':
    'Het bedrijf bewaart uw naam, handtekening en, als u het geeft, uw e-mailadres bij deze werkopdracht, zolang het de opdracht bewaart, om u uw kopie te sturen.',
  'signature.sign': 'Tekenen',
  'signature.clear': 'Wissen',
  'signature.cancel': 'Annuleren',
  'signature.nameMissing': 'Vul de naam van de klant in.',
  'signature.thanks': 'Getekend. Dank u.',
  'signature.refused.stale-version':
    'De opdracht is gewijzigd nadat de klant ze zag. Laat opnieuw tekenen.',
  'signature.refused.not-signable': 'Alleen afgewerkt werk kan getekend worden.',
  'signature.refused.changed-since-shown':
    'Het werk is gewijzigd nadat de klant het zag. Laat opnieuw tekenen.',
  'signature.refused.already-signed': 'Deze versie van het werk is al getekend.',
  'signature.refused.other': 'De handtekening is geweigerd.',
  'compliance.timing.before-work-each-day': 'Uiterlijk: elke dag, voor het betreden van de werf.',
  'compliance.timing.in-real-time':
    'Uiterlijk: op het moment zelf. Flie verstuurt een registratie alleen tot 10 minuten na de tik.',
  'compliance.timing.before-works-start':
    'Uiterlijk: voor de werken beginnen (wet van 27 juni 1969, art. 30bis, § 7). Vraagt de werf een voorafgaande kennisgeving, dan is die minstens 15 kalenderdagen voor het begin van de werken verschuldigd, of bij dringende werken uiterlijk de eerste dag (koninklijk besluit van 25 januari 2001, art. 46 en 47).',
  'myDuties.realTime':
    'Registreer op het moment zelf. Flie verstuurt een registratie alleen tot 10 minuten na de tik; een latere wordt niet verstuurd.',
  'copy.show': 'Kopie voor de klant',
  'copy.hide': 'Kopie verbergen',
  'copy.title': 'Afgewerkt werk, getekend door de klant',
  'copy.signed': 'Getekend door {name} op {time}.',
  'copy.version': 'Versie {version} van de werkopdracht.',
  'copy.digest': 'Vingerafdruk van wat getekend is (SHA-256): {digest}',
  'copy.noLegal':
    'Een bewijs van de bevestiging door de klant, bewaard bij de werkopdracht. Flie zegt niets over de juridische waarde.',
  'copy.print': 'Afdrukken of als pdf bewaren',
  'signature.email': 'E-mailadres voor uw kopie (niet verplicht)',
  'signature.emailInvalid': 'Dit lijkt geen e-mailadres.',
  'copy.mailFromPhone': 'E-mailen vanaf mijn telefoon',
  'copy.shareImage': 'Delen als afbeelding',
  'copy.mailFromCompany': 'E-mailen vanuit het bedrijf',
  'copy.address': 'Adres van de klant: {address}',
  'copy.sent': 'Gemaild naar {address} op {time}.',
  'copy.failed': 'Niet verstuurd naar {address} op {time}.',
  'copy.sentNow': 'Gemaild naar {address}.',
  'copy.failedNow': 'De e-mail naar {address} is niet verstuurd.',
  'copy.noShare': 'Deze telefoon kan de kopie niet als afbeelding delen.',
  'copy.error.unauthorized': 'De maildienst weigerde de sleutel van het bedrijf.',
  'copy.error.rejected': 'De maildienst weigerde het bericht of het adres.',
  'copy.error.rate-limited': 'De limiet van de maildienst is bereikt; probeer later opnieuw.',
  'copy.error.unavailable': 'De maildienst was niet bereikbaar; probeer later opnieuw.',
  'catena.title': 'Vergelijken met Catena (RSZ)',
  'catena.hint':
    'Haalt de aangiften van je bedrijf op bij de RSZ en vergelijkt ze met de keten hierboven. Ophalen bewaart niets en wijzigt niets bij de RSZ.',
  'catena.mock': 'Testgegevens: niets komt van de RSZ',
  'catena.simulation': 'Simulatie van de RSZ',
  'catena.fetch': 'Ophalen uit Catena',
  'catena.busy': 'Bezig met lezen…',
  'catena.none': 'Catena toont geen aangifte waaraan je bedrijf deelneemt.',
  'catena.choose': 'Kies de aangifte van dit project.',
  'catena.from': 'vanaf {day}',
  'catena.compare': 'Vergelijken',
  'catena.compareWith': 'Vergelijken met {reference}',
  'catena.more':
    'De eerste {shown} van {total} worden getoond. Zoek een andere op in de dienst van de RSZ zelf.',
  'catena.compared': 'Vergeleken met {reference}',
  'catena.notJudged':
    'Bedrijven worden herkend aan hun ondernemingsnummer. Beide kanten kunnen verouderd zijn; Flie oordeelt niet welke.',
  'catena.status': 'Status bij de RSZ: {status}.',
  'catena.partial': 'Niet alles kon worden gelezen, dus hier kan een bedrijf ontbreken.',
  'catena.both': 'In beide',
  'catena.same': 'geen verschillen gevonden',
  'catena.onlyCatena': 'Alleen in Catena',
  'catena.onlyFlie': 'Alleen in Flie',
  'catena.withoutNumber': 'In Flie zonder ondernemingsnummer, dus niet vergeleken',
  'catena.use': 'Deze referentie gebruiken',
  'catena.useFor': 'Deze referentie gebruiken voor {name}',
  'catena.unnamed': 'Een bedrijf zonder naam of nummer',
  'catena.notShown': 'Catena toont je bedrijf geen aangifte {reference}.',
  'catena.ownNumber': 'Voeg eerst je eigen bedrijf toe aan de keten, met het ondernemingsnummer.',
  'catena.refused': 'De RSZ weigerde de vraag ({code}). Er is niets gelezen.',
  'catena.unreadable':
    'Het antwoord van de RSZ had niet de gepubliceerde vorm, dus Flie toont er niets van.',
  'catena.unavailable': 'De RSZ gaf geen antwoord. Er is niets gelezen; je kunt opnieuw proberen.',
  'catena.noToken':
    'De RSZ gaf geen toegang. Wie deze installatie beheert, kijkt de instellingen van Catena na.',
  'catena.differs.starts': 'Begint op {flie} in Flie, op {catena} in Catena.',
  'catena.differs.ends': 'Eindigt op {flie} in Flie, op {catena} in Catena.',
  'catena.differs.amount':
    '{flie} zonder btw in Flie, {catena} in Catena, dat niet zegt of de btw inbegrepen is.',
  'catena.differs.hiredBy':
    'Ingeschakeld door {flie} in Flie, door ondernemingsnummer {catena} in Catena.',
  'catenaDeclare.sent': 'Naar Catena gestuurd',
  'catenaDeclare.title': 'Als onderaannemer aangeven in Catena',
  'catenaDeclare.start': 'Aangeven in Catena',
  'catenaDeclare.startFor': '{name} aangeven in Catena',
  'catenaDeclare.hirerFirst':
    'het bedrijf dat het inschakelde staat niet in deze aangifte; geef dat eerst aan.',
  'catenaDeclare.notContractor':
    'Alleen de aannemer die deze werken aangaf, kan onderaannemers toevoegen. Meld de jouwe aan die aannemer voordat ze beginnen.',
  'catenaDeclare.under': 'Ingeschakeld door {hirer} onder',
  'catenaDeclare.startsOn': 'Eerste dag van het werk',
  'catenaDeclare.endsOn': 'Laatste dag van het werk (verplicht als de werken een einde hebben)',
  'catenaDeclare.activities': 'Wat het doet (minstens één, uit de lijst van de RSZ)',
  'catenaDeclare.risks': 'Risico’s van het werk (uit de lijst van de RSZ)',
  'catenaDeclare.check': 'Nakijken voor het versturen',
  'catenaDeclare.period': 'van {from} tot en met {to}',
  'catenaDeclare.confirm':
    'De RSZ melden dat {hirer} {name} ({number}) inschakelde voor de werken met aangifte {reference}?',
  'catenaDeclare.noUndo':
    'Flie verstuurt dit één keer en kan het niet terugnemen. Wijzigen of schrappen doe je in de dienst van de RSZ zelf.',
  'catenaDeclare.yes': 'Ja, aangeven',
  'catenaDeclare.change': 'Iets wijzigen',
  'catenaDeclare.state.declared': 'aangegeven, contract {reference}.',
  'catenaDeclare.state.unconfirmed':
    'geen duidelijk antwoord van de RSZ, dus misschien aangegeven en misschien niet. Zoek het op voordat je iets anders doet.',
  'catenaDeclare.state.refused': 'de RSZ weigerde het ({code}). Er is niets aangegeven.',
  'catenaDeclare.state.noToken': 'de RSZ gaf geen toegang, dus er is niets verstuurd.',
  'catenaDeclare.state.absent': 'je zocht het op en Catena had het niet.',
  'catenaDeclare.lookUp': 'Opzoeken',
  'catenaDeclare.lookUpFor': '{name} opzoeken in Catena',
  'catenaDeclare.foundLine': 'Catena heeft dit bedrijf, {period}.',
  'catenaDeclare.thisOne': 'Dat is deze',
  'catenaDeclare.notFound':
    'Catena toont het nu niet. Een melding kan later aankomen, dus bevestig dit pas na tien minuten.',
  'catenaDeclare.absent': 'Het staat er niet',
  'catenaDeclare.error.notInCatena': 'Catena toont dit niet meer. Haal het opnieuw op.',
  'catenaDeclare.error.hirer':
    'In Catena staat een ander bedrijf op de plaats van wie dit bedrijf inschakelde. Haal de aangifte opnieuw op en verbeter eerst de keten.',
  'catenaDeclare.error.alreadyThere':
    'Catena heeft dit bedrijf hier al. Haal de aangifte opnieuw op.',
  'catenaDeclare.error.alreadySent': 'Dit bedrijf is al eens verstuurd. Zoek dat eerst op.',
  'catenaDeclare.error.otherReference':
    'Volgens de keten is dit bedrijf onder een andere referentie aangegeven. Verbeter dat eerst.',
  'catenaDeclare.error.delivery':
    'Flie doet geen aangifte voor leveringen van beton. Gebruik de dienst van de RSZ zelf.',
  'catenaDeclare.error.tooSoon':
    'Het is minder dan tien minuten geleden verstuurd. Kijk later opnieuw.',
  'catenaDeclare.error.outside':
    'Deze dagen vallen buiten de periode die Catena heeft voor het bedrijf dat het inschakelde.',
  'catenaDeclare.error.start': 'Vul de eerste dag in.',
  'catenaDeclare.error.end': 'Deze werken hebben een einde, dus de RSZ vraagt de laatste dag.',
  'catenaDeclare.error.order': 'De laatste dag valt voor de eerste.',
  'catenaDeclare.error.activity': 'Kies minstens één activiteit.',
  'catenaDeclare.error.refused': 'De RSZ weigerde de vraag ({code}). Er is niets verstuurd.',
  'catenaDeclare.error.unavailable':
    'Catena kon niet worden gelezen, dus er is niets verstuurd. Je kunt opnieuw proberen.',
  'catenaDeclare.error.unread':
    'Wat eerder naar Catena ging, kon niet worden gelezen. Laad de pagina opnieuw.',
  'handover.back': 'Projecten & werven',
  'handover.title': 'Opleverdossier',
  'handover.loading': 'De lijsten van het project worden gelezen…',
  'handover.intro':
    'Wat Flie heeft voor de oplevering van dit project. Wat niet is vastgelegd, staat erbij, zodat je ziet wat nog openstaat. Flie attesteert niets en zegt niet dat het dossier volledig is.',
  'handover.cut':
    'Dit project heeft meer materiaalboekingen of aanvaarde werkbonnen dan Flie in één keer toont. Oudere kunnen hieronder ontbreken.',
  'handover.file': 'Dossierbestand',
  'handover.download': 'Downloaden als CSV',
  'handover.earlier': 'Vergelijken met een eerdere download',
  'handover.earlierHint': 'Kies het CSV-bestand. Het blijft op dit toestel.',
  'handover.same': 'Niets gewijzigd sinds {day}.',
  'handover.changes': '{count} wijzigingen sinds {day}',
  'handover.added': 'Nieuw: {now}',
  'handover.gone': 'Niet meer in het dossier. Voordien: {before}',
  'handover.changed': 'Voordien: {before}. Nu: {now}',
  'handover.none': 'Niets vastgelegd.',
  'handover.bundle': 'Alles in één download',
  'handover.bundleHint':
    'Eén ZIP-bestand met het dossier, een lijst van de bestanden en wat u hier aanvinkt. Op foto’s kunnen mensen staan en een handtekening bevat een naam, dus kijk ze na voor u het bestand doorgeeft.',
  'handover.bundleWith': 'In het bestand zetten',
  'customerHandover.bundleHint':
    'Of alles in één ZIP-bestand, met de documenten die u kunt openen: {count}.',
  'bundle.download': 'Downloaden als één bestand (ZIP)',
  'bundle.working': 'Bestand {done} van {total} lezen…',
  'bundle.done': '{name} is opgeslagen. Bestanden erin, naast de lijsten: {count}.',
  'bundle.missing': '{count} bestanden staan niet meer in Flie. files.csv noemt ze ook:',
  'bundle.tooLarge':
    'De bestanden zijn samen groter dan {max} MB, meer dan dit toestel in één bestand zet.',
  'bundle.offline': 'Er is niets opgeslagen: geen verbinding. Probeer opnieuw als u online bent.',
  'bundle.failed':
    'Er is niets opgeslagen, omdat een bestand niet gelezen kon worden. Probeer opnieuw.',
  'handover.notHeld':
    'Niet in Flie: plannen die niemand hierboven toevoegde en alles waarvan hier geen bestand is. Voeg die zelf toe.',
  'handover.open': 'Opleverdossier openen',
  'handover.photos': 'Foto’s: {count}',
  'handover.proofs': 'Gekoppelde leveringen, materiaal en foto’s: {count}',
  'handover.file.not-a-dossier': 'Dit is geen opleverbestand van Flie.',
  'handover.file.other-project': 'Dit bestand is van een ander project.',
  'handover.section.certificates': 'Attesten en waarborgen',
  'handover.section.work': 'Werkbonnen',
  'handover.section.signatures': 'Handtekening van de klant op aanvaard werk',
  'handover.section.photos': 'Foto’s van het werk',
  'handover.section.materials': 'Gebruikte materialen',
  'handover.section.energy': 'Bewijzen voor de energieprestatieaangifte',
  'handover.section.documents': 'Product-, as-built- en onderhoudsdocumenten',
  'handover.section.snags': 'Opleverpunten',
  'handover.state.present': 'Aanwezig',
  'handover.state.not-applicable': 'Niet van toepassing',
  'handover.state.not-recorded': 'Niet vastgelegd',
  'handover.state.signed': 'Getekend',
  'certificates.title': 'Attesten en waarborgen',
  'certificates.intro':
    'Houd bij welke documenten anderen voor dit project afleveren, met hun referentie. Flie levert er geen af, bewaart geen kopie en zegt niet welke het project nodig heeft.',
  'certificates.summary': '{present} aanwezig, {none} niet van toepassing, {open} niet vastgelegd',
  'certificates.present': 'Aanwezig',
  'certificates.notRecorded': 'Niet vastgelegd',
  'certificates.notApplicable': 'Niet van toepassing',
  'certificates.notApplicableOne': 'Niet van toepassing: {name}',
  'certificates.record': 'Vastleggen',
  'certificates.recordOne': 'Vastleggen: {name}',
  'certificates.remove': 'Verwijderen',
  'certificates.removeOne': 'Verwijderen: {name}',
  'certificates.addWarranty': 'Een waarborg toevoegen',
  'certificates.addOther': 'Een ander document toevoegen',
  'certificates.label': 'Naam van de waarborg of het document',
  'certificates.reference': 'Referentie (optioneel)',
  'certificates.issuer': 'Afgeleverd door, een bedrijf of instelling (optioneel)',
  'certificates.issuedOn': 'Datum (optioneel)',
  'certificates.save': 'Opslaan',
  'certificates.saved': 'Vastgelegd: {name}.',
  'certificates.removed': 'Verwijderd: {name}.',
  'certificates.named': '{kind}: {label}',
  'certificates.taken': 'Dit document is al vastgelegd. Verwijder het eerst om het te verbeteren.',
  'certificates.electrical.title': 'Elektrische installatie: keuring vóór gebruik',
  'certificates.electrical.before':
    'Nieuwe installatie: een erkend organisme controleert ze ter plaatse vóór de ingebruikname (afdeling 6.4.1). Wie de stroom levert, gaat eerst na of het verslag er is (6.4.6.2).',
  'certificates.electrical.change':
    'Belangrijke wijziging of uitbreiding: dezelfde controle vóór de ingebruikname, voor het nieuwe of gewijzigde deel (6.4.7.3).',
  'certificates.electrical.papers':
    'Woningen: de verantwoordelijke voor de uitvoering maakt de eendraadsschema’s en situatieplannen. Is de installatie in orde, dan ondertekenen en dateren die verantwoordelijke en het erkend organisme ze. De eigenaar krijgt het verslag en de ondertekende plannen (3.1.2.1).',
  'certificates.electrical.faults':
    'Inbreuken bij deze controle: gebruik de installatie, of dat deel ervan, niet (9.1.3.1).',
  'certificates.electrical.site':
    'Uw eigen tijdelijke installatie op de werf: gecontroleerd vóór elk gebruik als ze uit losse delen bestaat, zoals verdeelborden en kabels, en bij het eerste gebruik als ze één vast geheel is, zoals een werfkeet (6.4.7.2).',
  'certificates.electrical.again':
    'Daarna: om de 25 jaar voor woningen, elk jaar voor tijdelijke installaties, om de 5 jaar voor de meeste andere (6.5.2).',
  'certificates.electrical.note':
    'AREI, Boek 1, versie 07 van 15 september 2026. Een selectie: buiten woningen bestaan er uitzonderingen voor dwingende bedrijfsvereisten. Niet gevalideerd door een specialist. Flie controleert en verstuurt niets.',
  'certificates.energy.title': 'EPB-aangifte (energieprestatie)',
  'certificates.energy.flanders':
    'Vlaanderen: de werken starten pas nadat de verslaggever de startverklaring heeft ingediend. Vraagt de aangifteplichtige, uw klant, gegevens over de materialen en installaties die echt gebruikt zijn, geef ze dan meteen. Voor een nieuw gebouw moet de aangifte er zijn binnen twaalf maanden na de ingebruikname of het einde van de werken, en ten laatste zes jaar na de vergunning; voor andere werken binnen zes jaar na de vergunning.',
  'certificates.energy.flanders.source':
    'Energiedecreet van 8 mei 2009, art. 11.1.7, 11.1.8 en 11.1.11',
  'certificates.energy.wallonia':
    'Wallonië: u moet de EPB-verantwoordelijke elk document of gegeven geven dat nodig is, en toegang tot de werf. Voor een nieuw gebouw of een ingrijpende renovatie moet de definitieve aangifte er zijn binnen twaalf maanden na het einde van de werken; bij een nieuw gebouw kan die termijn ook starten bij de bewoning.',
  'certificates.energy.wallonia.source': 'Decreet van 28 november 2013, art. 20, 24 en 26',
  'certificates.energy.brussels':
    'Brussel: de EPB-adviseur heeft vrije toegang tot de werf en krijgt elke wijziging aan het project schriftelijk. Voor nieuwe eenheden en zware renovaties meldt de aangever de start uiterlijk acht dagen vooraf, en dient die de aangifte in uiterlijk twee maanden na het einde van de werken of na de voorlopige oplevering.',
  'certificates.energy.brussels.source':
    'Brussels Wetboek van Lucht, Klimaat en Energiebeheersing (BWLKE), art. 2.2.8, 2.2.9 en 2.2.11',
  'certificates.energy.note':
    'Gelezen op 23 december 2026 en niet gevalideerd door een specialist. Niet elk project heeft een aangifte nodig, en er zijn uitzonderingen: vraag het aan de verslaggever, verantwoordelijke of adviseur. Flie berekent en verstuurt niets.',
  'certificates.gas.title': 'Nieuwe gasinstallatie',
  'certificates.gas.flanders':
    'Vlaanderen: voor een geheel of gedeeltelijk nieuwe binneninstallatie in gebruik gaat, geeft de netgebruiker de netbeheerder een conformiteitsattest. Daaruit blijkt dat de installatie aan de geldende NBN-normen voldoet. Het besluit zegt niet wie het attest opstelt.',
  'certificates.gas.flanders.source':
    'Besluit van de Vlaamse Regering van 29 mei 2026, art. 72, van kracht sinds 26 juli 2026',
  'certificates.gas.wallonia':
    'Wallonië: de installateur geeft de netbeheerder een verklaring van conformiteit met een schema van de installatie. Een erkend controleorganisme controleert ter plaatse en bevestigt dat in een verslag. De netbeheerder vraagt dat verslag niet als een gehabiliteerde installateur (“installateur habilité”) het werk deed.',
  'certificates.gas.wallonia.source':
    'Besluit van de Waalse Regering van 12 juli 2007, art. 98, § 3',
  'certificates.gas.brussels':
    'Brussel: voor de aansluiting in dienst gaat, geeft de netgebruiker de netbeheerder een verslag van een gehabiliteerde installateur (“installateur habilité”) of een erkend controleorganisme. Daaruit blijkt dat de installatie aan de regels voldoet.',
  'certificates.gas.brussels.source':
    'Technisch reglement gas, art. 3.20, § 2, in de versie die geldt vanaf 1 januari 2027 (Brugel-beslissing 414). De versie van voor die datum is niet gelezen.',
  'certificates.gas.note':
    'Gelezen op 23 december 2026 en niet gevalideerd door een specialist. Flie controleert en verstuurt niets. Vraag de netbeheerder welke papieren hij nodig heeft.',
  'certificates.kind.electrical-inspection': 'Keuringsverslag elektriciteit',
  'certificates.kind.gas-installer': 'Gas: verklaring van de installateur',
  'certificates.kind.gas-inspection': 'Gas: verslag van de keuringsinstelling',
  'certificates.kind.energy-performance': 'Energieprestatiecertificaat of EPB-aangifte',
  'certificates.kind.airtightness': 'Verslag luchtdichtheidstest',
  'certificates.kind.asbestos': 'Asbestattest of asbestinventaris',
  'certificates.kind.demolition': 'Sloopattest',
  'certificates.kind.warranty': 'Waarborg',
  'certificates.kind.other': 'Ander document',
  'worksCopy.title': 'Kopie van de aangifte van werken',
  'worksCopy.own':
    'Je bedrijf gaf de werken aan. Leg een kopie op de werf, waar personeel en andere betrokkenen ze makkelijk kunnen lezen, van de eerste tot de laatste dag.',
  'worksCopy.other':
    '{name} gaf de werken aan. Noemt de aangifte je bedrijf als eerste bouwbedrijf (paritair comité 124) dat hier werkt, dan krijg je een kopie en leg je die op de werf, waar personeel en andere betrokkenen ze makkelijk kunnen lezen.',
  'worksCopy.reference': 'Referentie: {reference}.',
  'worksCopy.day': 'Aangegeven op {day}.',
  'worksCopy.source':
    'Cao van 4 december 2014 van paritair comité 124, art. 4, bindend door het koninklijk besluit van 2 juli 2015. Voor bedrijven van dat comité. Een AI las deze tekst; geen jurist keek ze na. Flie houdt niet bij of de kopie er ligt.',
  'claimStatement.open': 'Gedetailleerde staat',
  'claimStatement.openOne': 'Gedetailleerde staat van {name}',
  'claimStatement.back': 'Projecten en werven',
  'claimStatement.intro':
    'Een schuldvordering steunt op een staat van de uitgevoerde werken. Vul per post alleen de hoeveelheid van deze schuldvordering in; Flie telt de vorige op. Er wordt niets naar de overheid gestuurd.',
  'claimStatement.loading': 'Laden…',
  'claimStatement.missing': 'Deze schuldvordering bestaat niet meer.',
  'claimStatement.items': 'Posten van de opmetingsstaat',
  'claimStatement.itemsHint':
    'Overgenomen uit de aanvaarde offertes van het project en uit vorige staten.',
  'claimStatement.noItems':
    'Dit project heeft geen aanvaarde offerte. Voeg de posten hieronder zelf toe.',
  'claimStatement.listed': 'In de staat: {quantity} aan {price}',
  'claimStatement.earlier': 'Vorige schuldvorderingen: {quantity}',
  'claimStatement.quantity': 'Hoeveelheid in deze schuldvordering ({unit})',
  'claimStatement.toDate': 'Tot nu toe: {quantity} · deze schuldvordering: {amount}',
  'claimStatement.above': 'Boven de vermoedelijke hoeveelheid: {quantity}',
  'claimStatement.recorded': 'Geregistreerd op werkbonnen',
  'claimStatement.recordedNone': 'Kies een materiaal',
  'claimStatement.recordedLeft':
    'Geregistreerd tot nu: {total}. Niet in eerdere schuldvorderingen: {left}.',
  'claimStatement.recordedUse': 'Neem {quantity} over',
  'claimStatement.recordedHint':
    'Je ploegen registreerden materiaal op de werkbonnen van dit project. Wat ze gebruikten, is niet altijd wat uitgevoerd is: controleer een hoeveelheid voor je ze overneemt.',
  'claimStatement.recordedCut':
    'Alleen de nieuwste 500 registraties tellen hier mee. Voeg oudere zelf toe.',
  'claimStatement.others': 'Andere regels',
  'claimStatement.kind': 'Soort regel',
  'claimStatement.kind.item': 'Post van de opmetingsstaat',
  'claimStatement.kind.order': 'Bijkomend werk op schriftelijk bevel',
  'claimStatement.kind.proposed': 'Werk aan een voorgestelde prijs, nog niet aanvaard',
  'claimStatement.kind.revision': 'Prijsherziening',
  'claimStatement.revisionHint':
    'Alleen als je opdracht een herzieningsclausule heeft. Vul de coëfficiënt p in die de formule geeft; Flie heeft geen indexcijfers en gaat niet na of een herziening verschuldigd is.',
  'claimStatement.revisionFactor': 'Herzieningscoëfficiënt (bijvoorbeeld 1,0345)',
  'claimStatement.revisionBase':
    'Bedrag waarop hij geldt (€), als dat niet het totaal van de regels hierboven is',
  'claimStatement.revisionCalculator':
    'De rekenhulp voor prijsherziening openen in een nieuw tabblad',
  'claimStatement.revisionLine': 'Prijsherziening van {base} met coëfficiënt {factor}',
  'claimStatement.description': 'Omschrijving',
  'claimStatement.unit': 'Eenheid',
  'claimStatement.price': 'Eenheidsprijs zonder btw (€)',
  'claimStatement.listedQuantity': 'Hoeveelheid in de opmetingsstaat',
  'claimStatement.plainQuantity': 'Hoeveelheid in deze schuldvordering',
  'claimStatement.add': 'Regel toevoegen',
  'claimStatement.remove': 'Regel {number} verwijderen',
  'claimStatement.line': 'Regel {number}',
  'claimStatement.total': 'Totaal van deze schuldvordering zonder btw: {amount}',
  'claimStatement.differs':
    'De schuldvordering staat op {claim}, maar deze staat komt uit op {statement}. Bij het opslaan krijgt de schuldvordering het totaal van de staat.',
  'claimStatement.save': 'Staat opslaan',
  'claimStatement.saved': 'Staat opgeslagen; de schuldvordering bedraagt nu {amount}.',
  'claimStatement.clear': 'Staat verwijderen',
  'claimStatement.cleared': 'Staat verwijderd; de schuldvordering behoudt haar bedrag.',
  'claimStatement.bad':
    'Controleer regel “{name}”: een omschrijving, een prijs en een hoeveelheid die niet 0 is zijn nodig.',
  'claimStatement.empty': 'Vul minstens één hoeveelheid in.',
  'claimStatement.tooLow': 'Het totaal moet hoger zijn dan nul.',
  'claimStatement.tooMany': 'Een staat kan hoogstens 300 regels hebben.',
  'claimStatement.conflict':
    'Iemand heeft deze schuldvordering intussen gewijzigd. Herlaad de pagina; wat je typte is niet opgeslagen.',
  'claimStatement.document': 'Schuldvordering met gedetailleerde staat',
  'claimStatement.saveFirst': 'Sla je wijzigingen op om de staat af te drukken.',
  'claimStatement.print': 'Afdrukken',
  'claimStatement.download': 'Downloaden als CSV',
  'claimStatement.to': 'Aan: {authority}',
  'claimStatement.reference': 'Referentie van de opdracht: {reference}',
  'claimStatement.column.listed': 'Voorzien',
  'claimStatement.column.earlier': 'Vorige',
  'claimStatement.column.now': 'Deze',
  'claimStatement.column.toDate': 'Tot nu toe',
  'claimStatement.column.price': 'Eenheidsprijs',
  'claimStatement.column.amount': 'Bedrag',
  'claimStatement.date': 'Datum:',
  'claimStatement.signature': 'Naam en handtekening van de aannemer:',
  'claimStatement.source':
    'Koninklijk besluit van 14 januari 2013, art. 95, § 1; geen specialist heeft dit nagekeken. De overheid kijkt de staat na en kan hem verbeteren. Je opdrachtdocumenten kunnen een andere vorm vragen.',
  'claimAccepted.title': 'Wat de overheid aanvaardde',
  'claimAccepted.hint':
    'De overheid kan je staat verbeteren. Haar proces-verbaal vermeldt welke werken zij aanvaardt en welk bedrag volgens haar verschuldigd is; zij vraagt je een factuur voor dat bedrag (koninklijk besluit van 14 januari 2013, art. 95, § 2). Vul alleen de regels in die zij verbeterde, zonder btw. Je schuldvordering en het document blijven zoals ze zijn.',
  'claimAccepted.line': '{name}: gevraagd {amount}, aanvaard (€)',
  'claimAccepted.bad': 'Vul een bedrag in, bijvoorbeeld 1250,00.',
  'claimAccepted.less': '{amount} minder dan gevraagd',
  'claimAccepted.more': '{amount} meer dan gevraagd',
  'claimAccepted.same': 'evenveel als gevraagd',
  'claimAccepted.none': 'Geen verbetering genoteerd.',
  'claimAccepted.total':
    'Met de andere regels zoals gevraagd is {amount} aanvaard: {difference}. Vergelijk dit met het bedrag in het proces-verbaal.',
  'claimAccepted.save': 'Verbeteringen opslaan',
  'claimAccepted.saved': 'Verbeteringen opgeslagen; de schuldvordering zelf blijft {amount}.',
  'tender.title': 'Openbare aanbesteding',
  'tender.intro':
    'Voor een offerte die u bij een overheid indient. Neem de dagen over uit de uitnodiging en de brieven, en Flie berekent voor elke stap de laatste dag. Flie dient geen offerte in, verstuurt niets en noemt geen enkele prijs normaal.',
  'tender.mark': 'Dit is een openbare aanbesteding',
  'tender.save': 'Aanbesteding bewaren',
  'tender.saved': 'Aanbesteding bewaard.',
  'tender.unmark': 'Geen openbare aanbesteding',
  'tender.unmarked': 'De dagen van de aanbesteding zijn verwijderd. De offerte blijft.',
  'tender.confirmUnmark': 'De dagen van de aanbesteding van deze offerte verwijderen?',
  'tender.stale':
    'Een andere beheerder wijzigde deze aanbesteding. U ziet die versie; voer uw wijziging opnieuw in.',
  'tender.badValue': 'Controleer de bedragen en het aantal dagen.',
  'tender.badOrder':
    'Een antwoord kan niet vóór de brief komen waarop het antwoordt. Controleer de dagen.',
  'tender.noDates': 'Vul de laatste dag om in te dienen in om de dagen te zien.',
  'tender.field.authority': 'Overheid',
  'tender.field.reference': 'Referentie van de overheid (optioneel)',
  'tender.field.procedure': 'Procedure',
  'tender.field.specialSectors':
    'Speciale sectoren (water, energie, vervoer, post)? Zie de aankondiging',
  'tender.field.closesOn': 'Laatste dag om in te dienen',
  'tender.field.estimateCents': 'Geraamde waarde zonder btw (€)',
  'tender.field.bindingDays': 'Dagen dat uw prijs u bindt',
  'tender.field.priceCheck':
    'Passen de documenten artikel 36 (speciale sectoren: 44) over prijsvragen toe?',
  'tender.field.priceQuestionOn': 'Datum van de brief met een vraag over een prijs',
  'tender.field.priceAnswerDays': 'Dagen die de brief u geeft',
  'tender.field.priceAnsweredOn': 'Beantwoord op',
  'tender.field.refusedOn': 'Datum van de brief dat u niet gekozen bent',
  'tender.field.awardCents': 'Gegund bedrag zonder btw (€)',
  'tender.field.reasonsAskedOn': 'Motieven gevraagd op',
  'tender.field.reasonsSentOn': 'Datum van de brief met de motieven',
  'tender.procedure.open': 'Openbare procedure',
  'tender.procedure.restricted': 'Niet-openbare procedure',
  'tender.procedure.competitive-negotiated':
    'Mededingingsprocedure met onderhandeling (speciale sectoren: met voorafgaande oproep)',
  'tender.procedure.simplified-negotiated':
    'Vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking',
  'tender.procedure.negotiated-without-notice':
    'Onderhandelingsprocedure zonder voorafgaande bekendmaking',
  'tender.procedure.unknown': 'Niet bekend',
  'tender.priceCheck.unknown': 'Niet bekend',
  'tender.priceCheck.yes': 'Ja',
  'tender.priceCheck.no': 'Nee',
  'tender.date.errors': 'Meld fouten in de documenten uiterlijk op',
  'tender.date.bound': 'Uw prijs bindt u minstens tot',
  'tender.date.price': 'Beantwoord de prijsvraag uiterlijk op',
  'tender.date.reasons': 'Vraag de motieven uiterlijk op',
  'tender.date.suspension': 'Vraag de rechter om schorsing uiterlijk op',
  'tender.source.errors':
    'Koninklijk besluit van 18 april 2017, art. 81; speciale sectoren: van 18 juni 2017, art. 79. Meld een fout zodra u ze vindt.',
  'tender.source.bound':
    'Koninklijk besluit van 18 april 2017, art. 58; speciale sectoren: van 18 juni 2017, art. 64. De termijn kan een tijd stilstaan tijdens de wachttermijn vóór de sluiting van het contract.',
  'tender.source.price':
    'Koninklijk besluit van 18 april 2017, art. 36, § 2; speciale sectoren: van 18 juni 2017, art. 44, § 2. Geteld vanaf de datum van de brief. U moet kunnen bewijzen dat u uw antwoord hebt verstuurd.',
  'tender.source.reasons':
    'Wet van 17 juni 2013, art. 29/1, § 1, geteld vanaf de dag waarop de overheid haar brief verstuurde.',
  'tender.source.suspension':
    'Wet van 17 juni 2013, art. 23, geteld vanaf de laatst verstuurde brief, zodra de motieven gegeven zijn. Wacht niet tot deze dag: zonder wachttermijn mag de overheid het contract meteen sluiten, en daarna kan de rechter het in de regel niet meer schorsen (art. 30). Voor werken tot en met € 2.702.000 is in 2026 en 2027 geen wachttermijn verplicht.',
  'tender.other.workingDay': 'Die dag is geen werkdag; de laatste werkdag ervoor is {date}.',
  'tender.other.short': 'In sommige gevallen (art. 18) is de termijn tien dagen: {date}.',
  'tender.missing.procedure-unknown': 'niet bekend; kies de procedure.',
  'tender.missing.sector-unknown':
    'niet bekend; geef aan of dit een opdracht in de speciale sectoren is, waar het wettelijke bedrag anders is.',
  'tender.missing.negotiated': 'geen wettelijke dag voor deze procedure; lees de documenten.',
  'tender.missing.documents':
    'geen wettelijke dag voor deze procedure en waarde, tenzij de documenten artikel 36 (speciale sectoren: 44) toepassen. Antwoord binnen de dagen van de brief.',
  'tender.missing.estimate-unknown': 'niet bekend; vul de geraamde waarde in.',
  'tender.missing.award-unknown': 'niet bekend; vul het gegunde bedrag in.',
  'tender.missing.amounts-unknown':
    'niet bekend; de wettelijke bedragen voor dat jaar staan niet in Flie.',
  'tender.missing.low-value': 'geen wettelijke dag, omdat de raming lager is dan € 30.000.',
  'tender.missing.comes-with-letter':
    'u hoeft niets te vragen. Boven € 140.000, of € 432.000 in de speciale sectoren, stuurt de overheid haar motieven zelf.',
  'tender.missing.no-reasons': 'de termijn begint zodra de overheid haar motieven heeft gegeven.',
  'tender.contest':
    'Wilt u de beslissing betwisten? Bel nu een advocaat. De termijnen zijn kort en Flie kent uw zaak niet.',
  'tender.before': 'Voordat u indient',
  'tender.before.recognition':
    'Erkenning: {own}. Werken boven € 75.000 voor een categorie, of € 50.000 voor een ondercategorie, vragen er een.',
  'tender.before.recognitionClass':
    'Erkenning: {own}. Het bedrag van uw offerte bepaalt de klasse, niet de raming; een offerte zo groot als de raming vraagt klasse {class}. U moet de erkenning hebben wanneer het contract gesloten wordt. Werken boven € 75.000 voor een categorie, of € 50.000 voor een ondercategorie, vragen er een.',
  'tender.before.noRecognition': 'geen opgenomen voor die dag',
  'tender.before.debts': 'Onderaannemers die u noemt: bekijk hun laatste schuldcontrole.',
  'tender.before.debtsLink': 'Open de schuldcontroles',
  'tender.before.ownDebts':
    'Uw eigen onderneming: kijk na of er geen schuld van meer dan € 3.000 openstaat voor sociale zekerheid, en ook niet voor belastingen, tenzij u uitstel kreeg en stipt afbetaalt. De overheid zoekt dit zelf op; na haar melding hebt u één keer vijf werkdagen om dit recht te zetten (wet van 17 juni 2016, art. 68; koninklijk besluit van 18 april 2017, art. 62 en 63).',
  'tender.before.special':
    'Speciale sectoren: een overheid moet u voor zulke schulden weigeren; een andere koper mag dat, als zijn documenten het zeggen. Een privébedrijf met speciale of exclusieve rechten valt niet onder het artikel over de erkenning (koninklijk besluit van 18 juni 2017, art. 71, § 5).',
  'tender.before.safety':
    'Veiligheids- en gezondheidsplan: kijk of de documenten papieren bij uw prijs vragen.',
  'tender.counting':
    'De dag van de brief telt niet mee. Een laatste dag op een zaterdag, zondag of feestdag schuift op naar de volgende werkdag; een dag die achteruit wordt geteld schuift niet op. Geen specialist heeft deze dagen nagekeken.',
  'tender.special.buyer':
    'Speciale sectoren: deze dagen gelden als de koper een overheid is, of een overheidsbedrijf dat koopt voor zijn openbare dienst. Voor een privébedrijf met speciale of exclusieve rechten, voor andere opdrachten van een overheidsbedrijf en voor elektriciteitsproductie legt de wet ze pas op vanaf € 5.404.000. Volg daaronder de documenten.',
  'tender.letters': 'Brieven om af te drukken',
  'tender.letter.errors': 'Fouten in de aanbestedingsdocumenten',
  'tender.letter.price': 'Prijsverantwoording',
  'tender.letter.reasons': 'Vraag naar de motieven',
  'tender.letter.to': 'Aan: {authority}',
  'tender.letter.reference': 'Uw referentie: {reference}',
  'tender.letter.notKept':
    'Wat u hier schrijft, dient alleen voor de afdruk. Flie bewaart het niet.',
  'tender.letter.print': 'Deze brief afdrukken',
  'tender.letter.sign': 'Naam en handtekening:',
  'tender.opening.errors':
    'In de documenten voor de aanbesteding die sluit op {date} vonden wij de onderstaande fouten of leemten. Ze maken het onmogelijk een prijs te berekenen of de offertes te vergelijken (koninklijk besluit van 18 april 2017, art. 81).',
  'tender.opening.errors.special':
    'In de documenten voor de aanbesteding die sluit op {date} vonden wij de onderstaande fouten of leemten. Ze maken het onmogelijk een prijs te berekenen of de offertes te vergelijken (koninklijk besluit van 18 juni 2017, art. 79).',
  'tender.opening.price':
    'Met uw brief van {date} stelde u vragen over onze prijzen. Dit is onze verantwoording (koninklijk besluit van 18 april 2017, art. 36, § 2).',
  'tender.opening.price.special':
    'Met uw brief van {date} stelde u vragen over onze prijzen. Dit is onze verantwoording (koninklijk besluit van 18 juni 2017, art. 44, § 2).',
  'tender.opening.reasons':
    'Met uw brief van {date} meldde u dat onze offerte niet gekozen is. Wij vragen u de gemotiveerde beslissing of, als onze offerte geweerd is, de motieven daarvoor (wet van 17 juni 2013, art. 29/1, § 1). De wet geeft u vijftien dagen vanaf de ontvangst van dit verzoek.',
  'tender.price.choose': 'Posten waarover de overheid vragen stelt',
  'tender.price.noLines': 'Deze versie heeft geen bewaarde posten.',
  'tender.price.showCost': 'Kost en marge per eenheid tonen',
  'tender.price.reveals': 'Dit blad toont uw eigen kost en marge aan de overheid.',
  'tender.part.errors': 'Fouten of leemten',
  'tender.part.process': '1. Doelmatigheid van het bouwproces',
  'tender.part.solutions': '2. Technische oplossingen of uitzonderlijk gunstige omstandigheden',
  'tender.part.originality': '3. Originaliteit van de werken',
  'tender.part.aid': '4. Ontvangen overheidssteun',
  'tender.part.duties':
    'Sociale, arbeidsrechtelijke en milieuverplichtingen, met welzijn, lonen en sociale zekerheid',
  'tender.reminder.title': 'Openbare aanbestedingen',
  'tender.reminder.errors': 'meld fouten in de documenten uiterlijk op {date}',
  'tender.reminder.closes': 'laatste dag om in te dienen: {date}',
  'tender.reminder.price': 'beantwoord de prijsvraag uiterlijk op {date}',
  'tender.reminder.reasons': 'vraag de motieven uiterlijk op {date}',
  'tender.reminder.suspension': 'laatste dag om schorsing te vragen: {date}',
  'tender.takenOver':
    'Overheid, referentie en raming komen uit de aanbesteding op de offerte van dit project. Kijk ze na.',
  'choices.neighbours.title': 'Straat en buren vóór het werk',
  'choices.neighbours.question':
    'Legt het bedrijf de staat van de straat en de buren vast in Flie, met foto’s?',
  'choices.neighbours.off': 'Nee: we bewaren zulke foto’s elders, of maken er geen',
  'choices.neighbours.on': 'Ja: beheerders en de werfverantwoordelijke maken rondes met foto’s',
  'choices.neighbours.note':
    'Een foto van een woning met een adres erbij kan een persoonsgegeven zijn van wie er woont. Alleen beheerders en de werfverantwoordelijke zien de foto’s; arbeiders niet. Flie drukt een nota af die u aan de buren kunt geven. Vraag uw adviseur wat de privacywet van u vraagt voor u dit aanzet. Uitzetten verbergt de foto’s en verwijdert niets.',
  'choices.neighbours.neighbourPhotoYears': 'Aantal jaren dat foto’s van een werf bewaard blijven',
  'choices.neighbours.neighbourPhotoYearsHint':
    'Van 1 tot 30, geteld vanaf het einde van het jaar van de laatste ronde op de werf. Daarna worden ze ’s nachts verwijderd, ook als dit uit staat.',
  'choices.neighbours.neighbourInteriors':
    'Ook foto’s binnen in de woning van een buur toelaten, als de buur akkoord gaat',
  'choices.neighbours.law':
    'Geen gelezen tekst verplicht een aannemer hiertoe naast particuliere buren, en geen enkele geeft een aantal jaren. Voor wegenwerken gaan sommige regels ervan uit dat de straat in goede staat was als er geen eerdere vaststelling is.',
  'choices.neighbours.who':
    'Uw adviseur gegevensbescherming voor de rechtsgrond en de termijn, en uw verzekeraar voor wat die wil zien.',
  'siteCondition.title': 'Straat en buren',
  'siteCondition.back': 'Terug naar de werf',
  'siteCondition.open': 'Open de foto’s',
  'siteCondition.none': 'Nog geen foto’s van de straat en de buren.',
  'siteCondition.lastBefore': 'Vóór het werk, {date}: {count} foto(’s).',
  'siteCondition.lastAfter': 'Na het werk, {date}: {count} foto(’s).',
  'siteCondition.offline':
    'Geen verbinding. Wat u vastlegt, wacht op deze telefoon en wordt verstuurd zodra u online bent.',
  'siteCondition.rejected': 'Niet vastgelegd: {reason}',
  'siteCondition.off': 'Het bedrijf legt dit niet vast in Flie.',
  'siteCondition.openSettings': 'Open de bedrijfskeuzes',
  'siteCondition.whyTitle': 'Waarvoor het dient',
  'siteCondition.why':
    'Foto’s van vóór het werk tonen later wat al gebarsten of versleten was. Naast particuliere buren vraagt geen gelezen tekst erom: het is uw eigen bewijs. Flie zegt nooit wie schade heeft veroorzaakt.',
  'siteCondition.road.flanders':
    'Infrastructuurwerken in Gent: de opdrachtgever of het nutsbedrijf kan voor de start een plaatsbeschrijving laten opmaken, met gedateerde foto’s. Nodig je de stad uit, doe dat dan minstens één week vooraf. Zonder vaststelling die iedereen aanvaardt, wordt de plaats geacht in goede staat te zijn geweest; voor werken van categorie 3 in dezelfde staat als de omgeving (stadsreglement van 2021, art. 27). Andere steden zijn niet gelezen.',
  'siteCondition.road.brussels':
    'Werken op de openbare weg in Brussel: wie het bericht van opstarting indient, zet eerst foto’s van bestaande schade in het systeem van de overheid. Zonder die foto’s wordt de plaats geacht in goede staat te zijn (ordonnantie van 3 mei 2018, art. 90). Foto’s in Flie volstaan niet: download ze hier en laad ze daar op.',
  'siteCondition.road.wallonia':
    'Werken op de openbare weg in Wallonië: de plaats wordt geacht overeen te stemmen met de algemene staat van de site. Alleen als een partij dat betwist, komt er een gezamenlijke vaststelling, uiterlijk zeven dagen voor de start van de werken, tenzij de partijen anders afspreken (decreet van 30 april 2009, art. 31).',
  'siteCondition.jointBy':
    'Als de staat betwist wordt: gezamenlijke vaststelling uiterlijk op {date}, geteld vanaf de eerste geplande dag, {start}.',
  'siteCondition.keep':
    'De foto’s van deze werf blijven tot {years} jaar na het einde van het jaar van de laatste ronde. U kunt één foto altijd verwijderen.',
  'siteCondition.invitation': 'Uitnodiging voor een bezoek',
  'siteCondition.privacyNote': 'Privacynota voor de buren',
  'siteCondition.before': 'Vóór het werk',
  'siteCondition.after': 'Na het werk',
  'siteCondition.takenBy': 'Vastgelegd door {name}',
  'siteCondition.waiting': 'wacht op verzending',
  'siteCondition.interior': 'binnen in een woning',
  'siteCondition.interiorAsk': 'Binnen in de woning van een buur, met diens akkoord',
  'siteCondition.photoAlt': 'Foto van {place}',
  'siteCondition.removePhoto': 'Verwijder foto {n} van {place}',
  'siteCondition.removePlace': 'Verwijder {place} met de foto’s',
  'siteCondition.newPlace': 'Plaats toevoegen',
  'siteCondition.place': 'Plaats',
  'siteCondition.placeHint': 'Bijvoorbeeld: nummer 14, voorgevel. Geen namen van personen.',
  'siteCondition.remark': 'Wat u ziet',
  'siteCondition.addPlace': 'Voeg plaats toe',
  'siteCondition.facts': 'Uitnodiging, aanwezigheid en handtekening',
  'siteCondition.takenOn': 'Dag van de ronde',
  'siteCondition.invitedOn': 'Andere partij uitgenodigd op',
  'siteCondition.otherPresent': 'Was de andere partij erbij?',
  'siteCondition.yes': 'Ja',
  'siteCondition.no': 'Nee',
  'siteCondition.signedOn': 'Door beiden ondertekend exemplaar ontvangen op',
  'siteCondition.remarks': 'Opmerkingen',
  'siteCondition.saved': 'Opgeslagen.',
  'siteCondition.report': 'Verslag om af te drukken en te tekenen',
  'siteCondition.download': 'Download {count} foto(’s)',
  'siteCondition.fileName': 'fotos',
  'siteCondition.removeRound': 'Verwijder deze ronde',
  'siteCondition.confirmRemove':
    'Dit met de foto’s verwijderen? Dit kan niet ongedaan worden gemaakt.',
  'siteCondition.newRound': 'Nieuwe ronde',
  'siteCondition.kind': 'Wanneer',
  'siteCondition.start': 'Start de ronde',
  'siteCondition.sideBySide': 'Vóór en na',
  'siteCondition.sideBySideHint':
    'De laatste ronde vóór het werk naast de laatste erna, voor plaatsen met dezelfde naam.',
  'siteCondition.noPhoto': 'Geen foto',
  'siteCondition.error.switched-off': 'het bedrijf heeft dit uitgezet.',
  'siteCondition.error.site-archived': 'de werf is gearchiveerd.',
  'siteCondition.error.too-many-photos':
    'een plaats bevat hoogstens vijf foto’s. Voeg een andere plaats toe.',
  'siteCondition.error.too-many-records': 'het maximumaantal is bereikt.',
  'siteCondition.print': 'Afdrukken',
  'siteCondition.photosLoading': '{count} foto(’s) laden…',
  'siteCondition.visitOn': 'Dag van het bezoek',
  'siteCondition.visitAt': 'Uur',
  'siteCondition.takenAt': 'Genomen op {at} (klok van de telefoon)',
  'siteCondition.receivedAt': 'Ontvangen op {at}',
  'siteCondition.reportNote':
    'Dit verslag toont wat die dag zichtbaar was. Het zegt niets over een oorzaak of over wie aansprakelijk is.',
  'siteCondition.signCompany': 'Datum, naam en handtekening voor het bedrijf:',
  'siteCondition.signOther':
    'Datum, naam en handtekening van de andere partij, met eventuele opmerkingen:',
  'siteCondition.invite.body':
    'Voor onze werken starten, willen we de staat van de straat en van de gebouwen naast de werf vastleggen, met foto’s. We komen langs op {date} om {time}.',
  'siteCondition.invite.present':
    'U mag erbij zijn en uw opmerkingen toevoegen. Dat hoeft niet. We nemen alleen foto’s binnen in uw woning als u akkoord gaat.',
  'siteCondition.invite.contact': 'Vragen: ………………………………………… (naam, telefoon of e-mail)',
  'siteCondition.privacy.what':
    'Wij nemen foto’s van de straat en van de buitenkant van de gebouwen naast onze werf, met huisnummer en datum. Binnen in een woning nemen we er geen zonder akkoord van wie er woont, en we proberen mensen en nummerplaten buiten beeld te houden.',
  'siteCondition.privacy.why':
    'Waarom: om later te kunnen tonen wat de staat was vóór onze werken. We steunen op ons gerechtvaardigd belang bij dat bewijs (AVG, art. 6, 1, f).',
  'siteCondition.privacy.who':
    'Wie ze ziet: ons kantoor en de werfverantwoordelijke. We tonen ze alleen aan anderen bij een vraag over schade, of als een regel over wegenwerken erom vraagt.',
  'siteCondition.privacy.years':
    'Hoelang: tot {years} jaar na het einde van het jaar waarin de laatste foto’s van deze werf zijn genomen.',
  'siteCondition.privacy.rights':
    'Uw rechten: u kunt vragen de foto’s van uw woning te zien, bezwaar maken of vragen ze te verwijderen. U kunt een klacht indienen bij de Gegevensbeschermingsautoriteit, Drukpersstraat 35, 1000 Brussel.',
  'siteCondition.accessTitle': 'Toegang over het terrein van een buur',
  'siteCondition.accessHint':
    'Een buur moet toegang dulden als die nodig is voor bouw- of herstellingswerken, na voorafgaande kennisgeving, tenzij er rechtmatige redenen zijn om te weigeren; schade wordt vergoed (Burgerlijk Wetboek, art. 3.67, § 2). Het recht is dat van de naburige eigenaar, dus uw klant tekent de kennisgeving. Het artikel geeft geen vorm of aantal dagen. Flie verstuurt niets.',
  'siteCondition.accessNew': 'Nieuwe kennisgeving',
  'siteCondition.accessNotice': 'Kennisgeving van toegang tot uw terrein',
  'siteCondition.confirmAccess': 'De kennisgeving voor {address} verwijderen?',
  'siteCondition.change': 'Wijzigen',
  'siteCondition.letterButton': 'Brief',
  'siteCondition.access.address': 'Adres van de buur (geen naam)',
  'siteCondition.access.purpose': 'Waarvoor de toegang nodig is',
  'siteCondition.access.fromOn': 'Van',
  'siteCondition.access.untilOn': 'Tot en met',
  'siteCondition.access.area': 'Gebruikt deel van het terrein',
  'siteCondition.access.protection': 'Hoe het beschermd wordt',
  'siteCondition.access.sentOn': 'Verstuurd op',
  'siteCondition.access.answer': 'Antwoord',
  'siteCondition.access.answeredOn': 'Antwoord ontvangen op',
  'siteCondition.access.restoredOn': 'Terrein hersteld op',
  'siteCondition.access.none': 'Nog geen antwoord',
  'siteCondition.access.agreed': 'Akkoord',
  'siteCondition.access.refused': 'Geweigerd',
  'siteCondition.access.notSent': 'nog niet verstuurd',
  'siteCondition.access.sent': 'verstuurd op {date}, nog geen antwoord',
  'siteCondition.letter.from': 'Van: ………………………………………… (eigenaar)',
  'siteCondition.letter.owner': 'Adres: …………………………………………',
  'siteCondition.letter.to': 'Aan de eigenaar en bewoner van: {address}',
  'siteCondition.letter.body':
    'Ik laat werken uitvoeren op het adres {address}. Voor deze werken is toegang over uw terrein nodig van {from} tot en met {to}.',
  'siteCondition.letter.purpose': 'Waarvoor: {purpose}',
  'siteCondition.letter.area': 'Gebruikt deel van uw terrein: {area}',
  'siteCondition.letter.protection': 'Bescherming: {protection}',
  'siteCondition.letter.law':
    'Ik geef u deze voorafgaande kennisgeving op grond van artikel 3.67, § 2, van het Burgerlijk Wetboek. De toegang gebeurt op de manier die u het minst belast. Als uw terrein schade lijdt, hebt u recht op vergoeding. Hebt u redenen om te weigeren, of verkiest u een andere dag of manier, laat het mij dan weten.',
  'siteCondition.letter.contractor': 'De werken worden uitgevoerd door {company}.',
  'siteCondition.letter.sign': 'Datum, naam en handtekening van de eigenaar die kennis geeft:',
  'siteCondition.letter.answer':
    'Antwoord van de buur (akkoord, of redenen om te weigeren), datum en handtekening:',
  'startNotices.noPhotos':
    'start op {start}; nog geen foto’s van de straat en de buren van vóór het werk.',
  'startNotices.accessToSend':
    'start op {start}; een kennisgeving voor toegang over het terrein van een buur staat niet als verstuurd.',
  'choices.letters.title': 'Verkeersboetes van bedrijfsvoertuigen',
  'choices.letters.question':
    'Legt het bedrijf brieven over verkeersboetes van zijn voertuigen vast in Flie, om op tijd te antwoorden?',
  'choices.letters.off': 'Nee: we volgen deze brieven elders op',
  'choices.letters.on':
    'Ja: beheerders leggen elke brief vast en zien de laatste dag om te antwoorden',
  'choices.letters.note':
    'Een brief met de naam van een werknemer gaat over een vermoedelijke overtreding, en die beschermt de privacywet strenger. Alleen beheerders zien hem, elke lezing wordt gelogd, en Flie vraagt nooit wat de overtreding was, de snelheid, de plaats of het bedrag. Houd een lijst bij van wie toegang heeft en laat hen geheimhouding beloven: de pagina drukt er een af. Uitzetten verbergt de brieven en verwijdert niets.',
  'choices.letters.vehicleLetterDays':
    'Aantal dagen dat de naam van een werknemer blijft na het antwoord',
  'choices.letters.vehicleLetterDaysHint':
    'Van 30 tot 365. Daarna verwijdert Flie de naam voorgoed, ook als dit uit staat. Een betwiste brief houdt hem tot u de brief afsluit.',
  'choices.letters.vehicleLetterYears': 'Aantal jaren dat een brief bewaard blijft na de feiten',
  'choices.letters.vehicleLetterYearsHint':
    'Van 1 tot 3. Daarna wordt de brief verwijderd, wat ook de stand is.',
  'choices.letters.law':
    'Een bedrijf moet binnen 15 dagen de bestuurder noemen, of de persoon die verantwoordelijk is voor het voertuig (Wegverkeerswet, art. 67ter). Gegevens over overtredingen mogen bewaard worden om de eigen geschillen te beheren, met een lijst van wie toegang heeft (AVG, art. 10; wet van 30 juli 2018, art. 10). Dat dit ook voor deze brieven geldt, is onze lezing. Geen gelezen tekst geeft een aantal dagen of jaren.',
  'choices.letters.who': 'Uw adviseur gegevensbescherming, voor de rechtsgrond en de termijnen.',
  'choices.letters.link': 'Open de brieven',
  'vehicleLetters.title': 'Verkeersboetes en parkeerbrieven',
  'vehicleLetters.hint':
    'Over welk voertuig een brief gaat, wie het die dag had, en de laatste dag om te antwoorden. U gaat na wie reed en u antwoordt; Flie verstuurt niets.',
  'vehicleLetters.off': 'Het bedrijf legt deze brieven niet vast in Flie.',
  'vehicleLetters.never':
    'Typ niet de overtreding, de snelheid, de plaats of het bedrag, ook niet bij de referentie. Betalen vervangt het noemen van de bestuurder niet.',
  'vehicleLetters.add': 'Nieuwe brief',
  'vehicleLetters.change': 'Brief wijzigen',
  'vehicleLetters.vehicle': 'Voertuig',
  'vehicleLetters.choose': 'Kies…',
  'vehicleLetters.factsOn': 'Dag van de feiten',
  'vehicleLetters.factsAt': 'Uur van de feiten',
  'vehicleLetters.sender': 'Soort brief',
  'vehicleLetters.sender.federal': 'Federale verkeersboete',
  'vehicleLetters.sender.wallonia': 'Waalse administratieve boete',
  'vehicleLetters.sender.flemish-zone': 'Vlaamse lage-emissiezone',
  'vehicleLetters.sender.brussels-zone': 'Brusselse lage-emissiezone',
  'vehicleLetters.sender.flemish-municipal': 'Snelheidsboete van een Vlaamse gemeente',
  'vehicleLetters.sender.municipal-parking': 'Gemeentelijke boete voor parkeren',
  'vehicleLetters.sender.parking-charge': 'Parkeerretributie',
  'vehicleLetters.sender.other': 'Iets anders',
  'vehicleLetters.holder': 'Nummerplaat op naam van',
  'vehicleLetters.holder.company': 'Het bedrijf',
  'vehicleLetters.holder.lessor': 'Een leasingmaatschappij',
  'vehicleLetters.holder.own-name': 'De eigenaar persoonlijk (eenmanszaak)',
  'vehicleLetters.sentOn': 'Brief verstuurd op',
  'vehicleLetters.receivedOn': 'Brief ontvangen op',
  'vehicleLetters.notifiedOn': 'Kennisgeving op, volgens de brief',
  'vehicleLetters.reference': 'Referentie van de brief',
  'vehicleLetters.worker': 'Persoon die u bevestigde (optioneel)',
  'vehicleLetters.workerHint':
    'De bestuurder, of de persoon die verantwoordelijk is voor het voertuig. Vraag het eerst: het voertuig hebben is niet hetzelfde als rijden.',
  'vehicleLetters.nobody': 'Nog niemand',
  'vehicleLetters.outcome': 'Wat u deed',
  'vehicleLetters.outcome.open': 'Nog niet beantwoord',
  'vehicleLetters.outcome.driver-named': 'Bestuurder genoemd',
  'vehicleLetters.outcome.responsible-named': 'Verantwoordelijke genoemd',
  'vehicleLetters.outcome.passed-on': 'Doorgegeven of afgehandeld',
  'vehicleLetters.outcome.contested': 'Betwist',
  'vehicleLetters.answeredOn': 'Beantwoord op',
  'vehicleLetters.closedOn': 'Betwisting afgesloten op',
  'vehicleLetters.save': 'Brief bewaren',
  'vehicleLetters.saved': 'Bewaard.',
  'vehicleLetters.removed': 'Verwijderd.',
  'vehicleLetters.list': 'Brieven',
  'vehicleLetters.kept':
    'De naam van een werknemer verdwijnt {days} dagen na het antwoord; de brief verdwijnt {years} jaar na de feiten.',
  'vehicleLetters.none': 'Geen brieven.',
  'vehicleLetters.edit': 'Wijzigen',
  'vehicleLetters.remove': 'Verwijderen',
  'vehicleLetters.confirmRemove': 'De brief over {name} verwijderen?',
  'vehicleLetters.assignedTo': 'Die dag toegewezen aan: {names}',
  'vehicleLetters.tripBy': 'Rit die dag geregistreerd door: {names}',
  'vehicleLetters.nobodyRecorded': 'Voor dit voertuig is die dag niemand geregistreerd.',
  'vehicleLetters.confirmed': 'U bevestigde: {name}',
  'vehicleLetters.nameUntil': 'De naam blijft tot {date}.',
  'vehicleLetters.linkEnded': 'Bij deze brief worden geen namen meer bewaard.',
  'vehicleLetters.answerBy': 'Antwoord uiterlijk op {date}',
  'vehicleLetters.passed': 'De laatste dag was {date}. Antwoord nu.',
  'vehicleLetters.noDate': 'Geen laatste dag bekend',
  'vehicleLetters.payBy':
    'De boete moet betaald zijn uiterlijk op {date}, ook als u bezwaar indient.',
  'vehicleLetters.why.federal':
    'Noem de bestuurder, of de persoon die verantwoordelijk is voor het voertuig, binnen 15 dagen vanaf de dag van verzending (Wegverkeerswet, art. 67ter). De tekst zegt niet of die dag zelf meetelt: antwoord voor de zekerheid een dag vroeger. Niet antwoorden kan een bedrijf € 1.600 tot € 32.000 kosten (art. 29ter).',
  'vehicleLetters.why.wallonia':
    'Noem de bestuurder, of de persoon die verantwoordelijk is voor het voertuig, binnen 15 dagen na ontvangst van de brief (Waals decreet van 4 april 2019, art. 38).',
  'vehicleLetters.why.flemish-zone':
    'Betaal of stuur een schriftelijk verweer binnen 30 dagen na de kennisgeving; een bedrijf noemt de bestuurder (Vlaams decreet van 27 november 2015, art. 8/1 en 10). Verstuur het verweer aangetekend of geef het af tegen ontvangstbewijs: een gewone brief volstaat niet (art. 10, § 3).',
  'vehicleLetters.why.brussels-zone':
    'Dien een gemotiveerd schriftelijk bezwaar in binnen 30 dagen vanaf de zevende dag na de verzending (Brussels Wetboek van 2 mei 2013, art. 3.2.23). Flie telt de zevende dag zelf mee: dat is de veilige lezing. Een bedrijf dat betwist, moet de bestuurder noemen, of de verantwoordelijke voor het voertuig als het die niet kent (art. 3.2.18, § 3). Een onbetaalde boete stijgt met 20 % plus interest, en de houder van de nummerplaat blijft dan mee aansprakelijk (art. 3.2.18 en 3.2.22).',
  'vehicleLetters.why.flemish-municipal':
    'Betaal of stuur een schriftelijk verweer binnen 30 dagen na de kennisgeving (Wegverkeerswet, art. 29quater).',
  'vehicleLetters.why.flemish-municipal-company':
    'Een bedrijf krijgt de vraag wie reed: noem de bestuurder, of de persoon die verantwoordelijk is voor het voertuig, binnen 15 dagen vanaf de dag van verzending (Wegverkeerswet, art. 67ter). Antwoord voor de zekerheid een dag vroeger. De boete zelf gaat naar die persoon, die 30 dagen heeft na de kennisgeving (art. 29quater).',
  'vehicleLetters.why.municipal-parking':
    'Betaal of stuur een schriftelijk verweer binnen 30 dagen na de kennisgeving. We lazen dit in een arrest en in de regels van één gemeente, niet in de wet van 24 juni 2013 zelf. Volg de brief als die iets anders zegt.',
  'vehicleLetters.why.parking-charge':
    'De gemeente of haar parkeerbedrijf bepaalt deze termijn. Volg de dag op de brief.',
  'vehicleLetters.why.other': 'Volg de dag op de brief.',
  'vehicleLetters.why.own-name':
    'De nummerplaat staat op naam van een persoon, dus geldt een andere regel dan voor een bedrijf. Antwoord meteen; we tonen geen laatste dag.',
  'vehicleLetters.missing.sentOn':
    'Vul in wanneer de brief verstuurd is om de laatste dag te zien.',
  'vehicleLetters.missing.receivedOn':
    'Vul in wanneer u de brief ontving om de laatste dag te zien.',
  'vehicleLetters.missing.notifiedOn':
    'Vul de dag van de kennisgeving in om de laatste dag te zien.',
  'vehicleLetters.lessor':
    'De leasingmaatschappij krijgt de eerste brief. Neem voor een doorgestuurde brief de dag waarop het origineel verstuurd werd.',
  'vehicleLetters.usualDriver':
    'Is er een gebruikelijke bestuurder geregistreerd voor het voertuig in de Kruispuntbank van de voertuigen, dan antwoordt die persoon (Wegverkeerswet, art. 67ter).',
  'vehicleLetters.zoneLink': 'Voertuiggegevens en dagpassen voor lage-emissiezones',
  'vehicleLetters.justonweb':
    'De bestuurder online noemen: ga naar justonweb.be/fines, meld u aan voor het bedrijf met eID of itsme, vul de referentie van de brief in en noem de bestuurder. Doe dat voor elke boete, ook een betaalde. De bestuurder krijgt dan een aparte brief.',
  'vehicleLetters.payingForWorker':
    'Betaalt het bedrijf de boete van een werknemer, dan kan een bijdrage aan de sociale zekerheid verschuldigd zijn. Vraag het uw sociaal secretariaat.',
  'vehicleLetters.draft': 'Ontwerp van antwoord',
  'vehicleLetters.draftAs': 'U noemt',
  'vehicleLetters.draftDriver': 'de bestuurder',
  'vehicleLetters.draftResponsible': 'de persoon die verantwoordelijk is voor het voertuig',
  'vehicleLetters.print': 'Afdrukken',
  'vehicleLetters.doc.to': 'Aan: …………………………………………',
  'vehicleLetters.doc.reference': 'Uw brief: {reference}',
  'vehicleLetters.doc.vehicle': 'Voertuig: {vehicle}',
  'vehicleLetters.doc.when': 'Dag en uur in uw brief: {when}',
  'vehicleLetters.doc.driver':
    'Als antwoord op uw vraag delen wij mee wie op dat moment met het voertuig reed:',
  'vehicleLetters.doc.responsible':
    'Wij weten niet wie op dat moment met het voertuig reed. Wij delen mee wie verantwoordelijk is voor het voertuig:',
  'vehicleLetters.doc.name': 'Naam: {name}',
  'vehicleLetters.doc.identity': 'Adres en geboortedatum: …………………………………………',
  'vehicleLetters.doc.sign': 'Datum, naam en handtekening voor het bedrijf:',
  'vehicleLetters.access': 'Wie toegang heeft tot deze brieven',
  'vehicleLetters.accessPaper': 'Papier om af te drukken en te tekenen',
  'vehicleLetters.accessText':
    'Beheerders van {company} in Flie op {date}. Zij gebruiken deze brieven alleen om de overheid te antwoorden en de eigen geschillen van het bedrijf te beheren, en houden ze geheim (wet van 30 juli 2018, art. 10, § 2).',
  'vehicleLetters.accessSign': '{name}, beheerder, handtekening:',
  'vehicleLetters.error.switched-off': 'Het bedrijf zette dit uit.',
  'vehicleLetters.error.stale-version':
    'Iemand of de nachtelijke opruiming wijzigde deze brief. Hij is opnieuw geladen.',
  'vehicleLetters.error.too-many-records': 'Het maximale aantal brieven is bereikt.',
  'vehicleLetters.error.not-after-today': 'Een dag kan niet in de toekomst liggen.',
  'vehicleLetters.error.before-facts': 'Een dag kan niet vóór de feiten liggen.',
  'vehicleLetters.error.before-sent':
    'De brief is ontvangen voor hij verstuurd werd. Kijk beide dagen na.',
  'vehicleLetters.error.before-answer':
    'De betwisting is afgesloten voor het antwoord. Kijk beide dagen na.',
  'vehicleLetters.error.past-period':
    'Deze feiten zijn ouder dan het aantal jaren dat het bedrijf brieven bewaart.',
  'vehicleLetters.error.link-ended':
    'Bij deze brief worden geen namen meer bewaard. Laat de persoon leeg.',
  'vehicleLetters.reminder': 'Te beantwoorden brieven over boetes van voertuigen:',
  'vehicleLetters.reminderAnswer': '{vehicle}: antwoord uiterlijk op {date}',
  'vehicleLetters.reminderPassed': '{vehicle}: de laatste dag was {date}',
  'vehicleLetters.reminderNoDate': '{vehicle}: geen laatste dag bekend, kijk de brief na',
  'vehicleLetters.reminderPay': '{vehicle}: betaal uiterlijk op {date}',
  'publicContract.title': 'Overheidsopdracht voor werken',
  'publicContract.intro':
    'Voor een opdracht van een overheid: Flie berekent de betalings- en opleveringstermijnen uit de dagen die je vastlegt. Het dient geen schuldvordering in, berekent geen intrest en zegt niets over andere contracten.',
  'publicContract.mark': 'Dit is een overheidsopdracht voor werken',
  'publicContract.unmark': 'Geen overheidsopdracht',
  'publicContract.unmarked': 'Dit project is niet langer gemarkeerd als overheidsopdracht.',
  'publicContract.terms': 'Voorwaarden van de opdracht',
  'publicContract.changeTerms': 'Voorwaarden wijzigen',
  'publicContract.claim': 'Schuldvordering',
  'publicContract.claimName': 'Schuldvordering {label}',
  'publicContract.addClaim': 'Schuldvordering toevoegen',
  'publicContract.noClaims': 'Nog geen schuldvorderingen vastgelegd.',
  'publicContract.change': 'Wijzigen',
  'publicContract.changeOne': '{name} wijzigen',
  'publicContract.remove': 'Verwijderen',
  'publicContract.removeOne': '{name} verwijderen',
  'publicContract.removed': '{name} verwijderd.',
  'publicContract.saved': 'Opgeslagen.',
  'publicContract.badValue': 'Kijk de bedragen, het percentage en de getallen na.',
  'publicContract.badOrder':
    'Een dag valt te vroeg: niets bij een schuldvordering kan vóór de ontvangst door de overheid vallen, en de definitieve oplevering niet vóór de voorlopige.',
  'publicContract.late': 'Te laat',
  'publicEvents.title': 'Gebeurtenissen, termijnen en brieven',
  'publicEvents.intro':
    'Noteer wat tijd of geld kost, of wat de overheid je verwijt. Flie toont tot wanneer je het moet melden en maakt een ontwerp van brief. Je kijkt die zelf na en verstuurt ze zelf. Noem geen personen.',
  'publicEvents.none': 'Niets genoteerd.',
  'publicEvents.exemptBuyer':
    'Voor deze opdrachtgever geldt het koninklijk besluit van 14 januari 2013 niet vanzelf (art. 6, § 1, 7°): de termijnen hieronder gelden alleen als je opdrachtdocumenten dat zeggen.',
  'publicEvents.belowDecree':
    'De geraamde waarde ligt onder € 30.000. Het koninklijk besluit van 14 januari 2013 geldt dan niet vanzelf: de termijnen hieronder gelden alleen als je opdrachtdocumenten dat zeggen.',
  'publicEvents.add': 'Gebeurtenis noteren',
  'publicEvents.kind': 'Wat er gebeurde',
  'publicEvents.kind.circumstance': 'Onvoorziene omstandigheid',
  'publicEvents.kind.authority': 'Vertraging of fout van de overheid',
  'publicEvents.kind.oral-order': 'Mondeling bevel om het werk te wijzigen',
  'publicEvents.kind.failure-record': 'Proces-verbaal van ingebrekestelling ontvangen',
  'publicEvents.kind.diary-entry': 'Vermelding in het dagboek van de werken die je betwist',
  'publicEvents.day.circumstance': 'Dag waarop het gebeurde, of je het kon weten',
  'publicEvents.day.authority': 'Dag waarop het gebeurde, of je het kon weten',
  'publicEvents.day.oral-order': 'Dag van het bevel',
  'publicEvents.day.failure-record': 'Dag waarop de overheid het proces-verbaal verstuurde',
  'publicEvents.day.diary-entry': 'Dag van de vermelding',
  'publicEvents.time': 'Uur van het bevel (optioneel)',
  'publicEvents.description': 'Wat er gebeurde, of je antwoord',
  'publicEvents.effect': 'Invloed op termijn en kostprijs, kort (optioneel)',
  'publicEvents.answerBy':
    'Laatste dag om te antwoorden, als de overheid een kortere termijn gaf (optioneel)',
  'publicEvents.sentOn': 'Dag waarop je de brief verstuurde (optioneel)',
  'publicEvents.figuresSentOn': 'Dag waarop je de cijfers verstuurde (optioneel)',
  'publicEvents.by.circumstance':
    'Meld het schriftelijk uiterlijk op {day}, met de invloed op termijn en kostprijs. Daarna vervalt je recht.',
  'publicEvents.by.authority':
    'Meld het schriftelijk uiterlijk op {day}, met de invloed op termijn en kostprijs. Daarna vervalt je recht.',
  'publicEvents.by.oral-order':
    'Bevestig het bevel aan de leidend ambtenaar, aangetekend of met een elektronische zending die de dag bewijst, uiterlijk op {day}.',
  'publicEvents.by.failure-record':
    'Verstuur je verweer uiterlijk op {day}. Daarna geldt zwijgen als erkenning van de feiten.',
  'publicEvents.by.diary-entry':
    'Verstuur je opmerkingen uiterlijk op {day}. Daarna word je geacht akkoord te gaan met de vermelding.',
  'publicEvents.byTime':
    'Bevestig het bevel aan de leidend ambtenaar, aangetekend of met een elektronische zending die de dag bewijst, uiterlijk op {day} om {time} (48 uur).',
  'publicEvents.noTime':
    'Het uur van het bevel is niet genoteerd; daarom telt Flie vanaf het begin van die dag.',
  'publicEvents.newPrices':
    'Wil je andere eenheidsprijzen omdat de hoeveelheden sterk wijzigen (art. 80, § 2)? Zeg het op dezelfde manier uiterlijk op {day}, 30 dagen na het bevel.',
  'publicEvents.orderEffect':
    'Meld de invloed op termijn en kostprijs zodra je die kent of hoort te kennen (art. 38/15).',
  'publicEvents.runsOn':
    'Die dag is geen werkdag. Volgens de telregels loopt de termijn door tot {day}, maar wacht daar niet op.',
  'publicEvents.sent': 'Verstuurd op {day}.',
  'publicEvents.sentLate': 'Verstuurd op {day}, na die termijn.',
  'publicEvents.refute':
    'Het bestuur kan het bevel weerleggen binnen drie werkdagen na ontvangst van je brief: tot en met {day} als dat op {sent} was, later als hij later aankwam. Zonder weerlegging geldt je melding als een geschreven bevel (art. 80, § 1).',
  'publicEvents.passed': 'Termijn voorbij',
  'publicEvents.figures.acceptance':
    'Verstuur de cijfers voor een vergoeding uiterlijk op {day}: 90 dagen na de kennisgeving van de voorlopige oplevering. Flie telt vanaf de opleveringsdag die je noteerde.',
  'publicEvents.figures.warranty':
    'Verstuur de cijfers voor een vergoeding uiterlijk op {day}: 90 dagen na het einde van de waarborg, omdat het tijdens de waarborg gebeurde.',
  'publicEvents.figuresLater':
    'Verstuur de cijfers voor een vergoeding binnen 90 dagen na de kennisgeving van de voorlopige oplevering.',
  'publicEvents.figuresTime':
    'Vraag je meer tijd of de verbreking, verstuur de cijfers dan voor de uitvoeringstermijn van de opdracht afloopt. Flie kent die termijn niet.',
  'publicEvents.figuresSent': 'Cijfers verstuurd op {day}.',
  'publicEvents.letter': 'Ontwerp van brief',
  'publicEvents.letterHint':
    'Een ontwerp. Vul het aan, laat het nakijken als er veel op het spel staat, en verstuur het zelf aangetekend of met een elektronische zending die de dag bewijst.',
  'publicEvents.removed': 'De gebeurtenis is verwijderd.',
  'publicEvents.badOrder': 'Een dag ligt voor de dag waarop het gebeurde.',
  'publicEvents.keepsMarking':
    'Verwijder eerst de schuldvorderingen, de gebeurtenissen en het voorschot.',
  'publicEvents.fromSite': 'Genoteerd op de werf: {site}',
  'publicEvents.site.title': 'Noteer wat tijd of geld kan kosten',
  'publicEvents.site.hint':
    'Voor deze overheidsopdracht. Noteer het dezelfde dag: het kantoor moet de overheid op tijd schrijven. Flie verstuurt niets.',
  'publicEvents.site.description': 'Wat er gebeurde',
  'publicEvents.site.noNames': 'Noem geen personen. Het kantoor kan dit lezen en verbeteren.',
  'publicEvents.site.noContract':
    'Deze werf heeft geen overheidsopdracht in Flie. Het kantoor duidt het project aan.',
  'publicEvents.source':
    'Koninklijk besluit van 14 januari 2013, art. 38/9 tot 38/16, 44, 80 en 83; geen specialist heeft dit nagekeken. Een termijn die op een zaterdag, zondag of feestdag eindigt, loopt door tot de volgende werkdag, behalve de 48 uur (art. 4 en de Europese verordening 1182/71). Laat dit voor een vervaltermijn nakijken. Voor je eigen termijnen toont Flie de vroegste dag: wacht niet langer. De opdrachtdocumenten kunnen de 30 en 90 dagen niet wijzigen als het besluit volledig op de opdracht van toepassing is. Kijk voor de andere termijnen je opdrachtdocumenten na. Onder een raming van € 30.000 geldt het besluit niet, tenzij je opdrachtdocumenten het toepasselijk maken (art. 5 en 6).',
  'wageNotices.title': 'Kennisgevingen over onbetaald loon',
  'wageNotices.intro':
    'Voor een schriftelijke kennisgeving van de sociale inspectie dat een bedrijf dat rechtstreeks of verder in de keten voor jou werkt, het loon van zijn werknemers op zwaarwichtige wijze niet betaalt. Bewaar de kennisgeving zelf elders: Flie bewaart er geen namen of lonen uit.',
  'wageNotices.add': 'Kennisgeving noteren',
  'wageNotices.none': 'Geen kennisgeving genoteerd.',
  'wageNotices.field.companyName': 'Bedrijf dat in de kennisgeving staat',
  'wageNotices.field.companyNumber': 'Ondernemingsnummer (optioneel)',
  'wageNotices.field.receivedOn': 'Dag waarop je de kennisgeving ontving',
  'wageNotices.field.liabilityFrom':
    'Begin van de hoofdelijke aansprakelijkheid volgens de kennisgeving (optioneel)',
  'wageNotices.field.liabilityUntil':
    'Einde van de hoofdelijke aansprakelijkheid volgens de kennisgeving (optioneel)',
  'wageNotices.field.reference': 'Kenmerk van de kennisgeving (optioneel)',
  'wageNotices.field.postedOn': 'Dag waarop je een kopie uithing (optioneel)',
  'wageNotices.received': 'Ontvangen op {day}.',
  'wageNotices.receivedReference': 'Ontvangen op {day}, kenmerk {reference}.',
  'wageNotices.from': 'Volgens de kennisgeving begint de hoofdelijke aansprakelijkheid op {day}.',
  'wageNotices.starts':
    'Werkt het verder in de keten voor jou, dan begint de hoofdelijke aansprakelijkheid na 14 werkdagen: op {earliest} als zaterdag meetelt, op {latest} als dat niet zo is. De gelezen wet zegt niet welke; hou je aan de eerste.',
  'wageNotices.longest':
    'Ze duurt hoogstens één jaar, dus uiterlijk tot {day}. De kennisgeving vermeldt de juiste periode.',
  'wageNotices.directRule':
    'Heeft jouw bedrijf dit bedrijf zelf ingeschakeld, dan geldt een andere regel. Zonder een door beide ondertekende verklaring over het verschuldigd loon kan je nu al aansprakelijk zijn voor het loon voor jouw werken. Met die verklaring kan je aansprakelijk zijn voor werk vanaf 14 werkdagen nadat je wist van het onbetaalde loon; de kennisgeving bewijst dat je het weet. Deze regel noemt geen grens van één jaar.',
  'wageNotices.until': 'Volgens de kennisgeving eindigt ze op {day}.',
  'wageNotices.adviserBefore':
    'Praat met je adviseur vóór {day}, en voor je iets betaalt, inhoudt of een contract stopzet.',
  'wageNotices.adviserNow':
    'Die dag is bereikt. Praat met je adviseur voor je iets betaalt, inhoudt of een contract stopzet.',
  'wageNotices.adviserDirect':
    'Praat nu met je adviseur, voor je iets betaalt, inhoudt of een contract stopzet.',
  'wageNotices.demand':
    'Vraagt een werknemer of de inspectie je met een aangetekende brief te betalen, reageer dan meteen: vanaf de vijfde werkdag na de verzending loopt er rente.',
  'wageNotices.toPost': 'Hang een kopie van de kennisgeving uit waar de werken gebeuren.',
  'wageNotices.posted': 'Kopie uitgehangen op {day}.',
  'wageNotices.projects': 'Projecten waar het genoteerd staat',
  'wageNotices.noProjects':
    'In geen enkele keten van bedrijven van een lopend project. Kijk na wie op je werven werkt.',
  'wageNotices.direct':
    'ingeschakeld door je bedrijf: daarvoor geldt een andere regel, zie de verklaring over verschuldigd loon in de keten van het project',
  'wageNotices.hours': 'Uren op je werven',
  'wageNotices.hoursHint':
    'Vraagt een werknemer je te betalen, dan kan het bewijs van de uren die voor jou gewerkt zijn beperken wat je verschuldigd bent. Dit is de tijd die in Flie geregistreerd is, goedgekeurd of niet.',
  'wageNotices.month': 'Maand',
  'wageNotices.chooseMonth': 'Kies een maand',
  'wageNotices.noHours': 'Geen tijd geregistreerd in die maand.',
  'wageNotices.noSite': 'geen werf',
  'wageNotices.noEmployer':
    'Flie heeft geen tijd van werknemers van dit bedrijf: het komt niet met één werkgever in het dossier overeen.',
  'wageNotices.removed': 'De kennisgeving is verwijderd.',
  'wageNotices.badOrder': 'Een dag ligt voor de dag die eerst moet komen.',
  'wageNotices.named':
    'Staat je eigen bedrijf in een kennisgeving? Hang dan een kopie uit op elke plaats waar je werknemers werken.',
  'wageNotices.source':
    'Loonbeschermingswet van 12 april 1965, art. 35/1 tot 35/6/4; Sociaal Strafwetboek, art. 49/1 en 49/3. Geen specialist heeft dit nagekeken. Flie beslist niet of je bedrijf aansprakelijk is, betaalt niets en stopt geen contract.',
  'publicContract.source':
    'Koninklijk besluit van 14 januari 2013, art. 25 tot 33, 69, 92, 93 en 95, zoals van kracht sinds 1 januari 2025; geen specialist heeft dit nagekeken. Een termijn die op een zaterdag, zondag of feestdag eindigt, loopt door tot de volgende werkdag (art. 4 en de Europese verordening 1182/71). Voor je eigen termijnen toont Flie de vroegste dag: wacht niet langer. Een oudere opdracht kan vroegere regels volgen, en je opdrachtdocumenten kunnen iets anders bepalen.',
  'publicContract.noGuarantee': 'Geen borgtocht vastgelegd.',
  'publicContract.belowDecree':
    'De geraamde waarde ligt onder € 30.000. Het koninklijk besluit van 14 januari 2013 geldt dan niet vanzelf, alleen wat je opdrachtdocumenten zeggen. Zonder afspraak betaalt de overheid binnen 30 dagen na ontvangst van de factuur; daarna zijn rente en € 40 verschuldigd (wet van 2 augustus 2002, art. 4 tot 6).',
  'publicContract.estimateMissing':
    'Vul de geraamde waarde in: onder € 30.000 geldt het koninklijk besluit van 14 januari 2013 niet vanzelf (art. 5).',
  'publicContract.guaranteeNoValue':
    'Borgtocht van {percentage}. Vul de contractwaarde in bij de omvang van het project om de bedragen te zien.',
  'publicContract.guaranteeOf': 'Borgtocht van {percentage} van de contractwaarde: {amount}.',
  'publicContract.guaranteeBelow':
    'Onder een gunningsbedrag van € 50.000 mag de overheid geen borgtocht eisen.',
  'publicContract.guaranteePost':
    'Stel de borgtocht binnen 30 dagen nadat de opdracht gesloten is, tenzij de opdrachtdocumenten meer tijd geven. De jaarlijkse sluiting van je bedrijf telt niet mee (art. 27). Doe je het niet, ook niet binnen 15 dagen na een ingebrekestelling, dan kan de overheid het bedrag inhouden met een straf van 2% van het opdrachtbedrag, of een strengere maatregel nemen (art. 29).',
  'publicContract.dueFirst':
    'Vrij te geven borgtocht na de voorlopige oplevering: {first}; na de definitieve oplevering: {second}. Min wat je de overheid eventueel verschuldigd bent.',
  'publicContract.dueAll':
    'Volledig vrij te geven borgtocht: {amount}, min wat je de overheid eventueel verschuldigd bent.',
  'publicContract.releaseBy':
    'De overheid geeft de borgtocht die na deze oplevering vrijkomt, vrij uiterlijk op {day}, ook als je niets vraagt. Daarna heb je recht op rente of op de kosten van de borgstelling (art. 33). Stortte je geld, vraag het dan toch terug: die aanvraag geldt als schuldvordering voor de rente.',
  'publicContract.askAcceptance':
    'Vroeger of later klaar dan de vastgestelde dag? Meld het aangetekend, of met een elektronische zending die de dag bewijst, aan de leidend ambtenaar en vraag meteen de voorlopige oplevering. De 15 dagen lopen dan vanaf de ontvangst (art. 92, § 2).',
  'publicContract.provisionalBy':
    'Proces-verbaal van voorlopige oplevering, of van weigering, uiterlijk op {day}, zodra de proefresultaten gekend zijn.',
  'publicContract.provisional': 'Voorlopige oplevering op {day}.',
  'publicContract.warrantyEnds':
    'De waarborgtermijn eindigt op {day}. Het proces-verbaal van definitieve oplevering, of van weigering, wordt opgesteld tussen {from} en die dag.',
  'publicContract.final': 'Definitieve oplevering op {day}.',
  'publicContract.eInvoice.expected':
    'Een elektronische factuur volgens de Europese norm (EN 16931) wordt verwacht, met de referentie van de opdracht.',
  'publicContract.eInvoice.check': 'Elektronische factuur: kijk de opdrachtdocumenten na.',
  'publicContract.eInvoice.unknown':
    'Vul de geraamde waarde en de dag van de aanbesteding of bestelling in om te zien of een elektronische factuur verwacht wordt.',
  'publicContract.received': 'Door de overheid ontvangen op {day}.',
  'publicContract.waitingRecord': 'Het proces-verbaal van de overheid is nog niet aangekomen.',
  'publicContract.invoiceDue':
    'Verstuur de factuur uiterlijk op {day}: vijf dagen na het proces-verbaal van de overheid.',
  'publicContract.invoiced': 'Factuur verstuurd op {day}.',
  'publicContract.invoiceLate':
    'Factuur te laat (dagen): {count}. Die dagen komen bij de betalingstermijn.',
  'publicContract.payBy': 'Te betalen uiterlijk op {day}.',
  'publicContract.payBySuspended':
    'Te betalen uiterlijk op {day}, en een dag later voor elke dag dat de factuur nog ontbreekt.',
  'publicContract.paid': 'Betaald op {day}.',
  'publicContract.lateBy':
    'Te laat (dagen): {count}. Als je je eigen verplichtingen nakwam, zijn intrest en € 40 verschuldigd zonder ingebrekestelling (art. 69, §§ 1 en 2).',
  'publicContract.lateCount': 'Te laat (dagen): {count}.',
  'publicContract.processing.30': '30 dagen',
  'publicContract.processing.60':
    '60 dagen, voor gezondheidszorg of als de opdrachtdocumenten dat met redenen bepalen',
  'publicContract.careTerm':
    'Bepalen je opdrachtdocumenten een aparte termijn voor het nazicht, van hoogstens 30 dagen, vul die dan in. De 60 dagen om te betalen beginnen dan na het nazicht. Dat kan alleen een overheid erkend voor gezondheidszorg, voor die activiteit (art. 9, § 3/1).',
  'publicContract.careTermSet':
    'De overheid heeft een eigen termijn om een schuldvordering na te kijken, in dagen: {count}. Daarna heeft ze 60 dagen om te betalen. Duurt het nazicht langer, dan wordt de betalingstermijn evenveel dagen korter (art. 9, § 3/1).',
  'publicContract.checkBy':
    'De overheid kijkt de schuldvordering na uiterlijk op {day}; daarna beginnen haar 60 dagen om te betalen.',
  'publicContract.badCheck':
    'Een aparte termijn voor het nazicht kan alleen bij een betalingstermijn van 60 dagen.',
  'publicContract.field.buyer': 'Soort opdrachtgever',
  'publicContract.buyer.unknown': 'Niet vastgelegd',
  'publicContract.buyer.authority': 'Overheid, zoals een gemeente of de Staat',
  'publicContract.buyer.undertaking': 'Overheidsbedrijf in water, energie, vervoer of postdiensten',
  'publicContract.buyer.exempt':
    'Bedrijf met bijzondere of exclusieve rechten in die sectoren, of een overheidsbedrijf buiten zijn openbare dienst',
  'publicContract.buyerMissing':
    'Kies de soort opdrachtgever: voor sommige opdrachtgevers in water, energie, vervoer en postdiensten geldt een deel van het koninklijk besluit van 14 januari 2013 niet (art. 6).',
  'publicContract.undertaking':
    'Voor een overheidsbedrijf in water, energie, vervoer of postdiensten gelden de regels van het koninklijk besluit van 14 januari 2013 over vorderingen, betaling en rente niet (art. 6, § 4). De betaaldagen hieronder tellen alleen als je opdrachtdocumenten ze bepalen. Zonder afspraak moet er betaald worden binnen 30 dagen na ontvangst van de factuur; daarna zijn rente en € 40 verschuldigd (wet van 2 augustus 2002, art. 4 tot 6).',
  'publicContract.exemptBuyer':
    'Voor deze opdrachtgever geldt het koninklijk besluit van 14 januari 2013 niet vanzelf, behalve enkele regels over wijzigingen, onderaannemers en het verbreken van de opdracht (art. 6, § 1, 7°, en § 2). De termijnen hieronder tellen alleen als je opdrachtdocumenten ze bepalen. Zonder afspraak moet er betaald worden binnen 30 dagen na ontvangst van de factuur; daarna zijn rente en € 40 verschuldigd (wet van 2 augustus 2002, art. 4 tot 6).',
  'publicContract.siteUndertaking':
    'Voor deze opdrachtgever tellen de betaaldagen hier alleen als de opdrachtdocumenten ze bepalen; vraag het aan het kantoor.',
  'publicContract.siteNoDecree':
    'Het koninklijk besluit van 14 januari 2013 geldt niet vanzelf voor deze opdracht. De termijnen hier tellen alleen als de opdrachtdocumenten ze bepalen; vraag het aan het kantoor.',
  'publicContract.postBy':
    'Stel de borgtocht uiterlijk op {day}, dertig dagen nadat de opdracht gesloten is.',
  'publicContract.postPassed':
    'De dertig dagen om de borgtocht te stellen eindigden op {day}. Heb je ze gesteld, vul dan die dag in. Zo niet, doe het nu.',
  'publicContract.guaranteePosted': 'Borgtocht gesteld op {day}.',
  'publicContract.field.verificationDays':
    'Aparte termijn voor het nazicht, in dagen (alleen gezondheidszorg, hoogstens 30, optioneel)',
  'publicContract.field.concludedOn': 'Opdracht gesloten op (optioneel)',
  'publicContract.field.guaranteePostedOn': 'Borgtocht gesteld op (optioneel)',
  'publicContract.field.label': 'Nummer of naam van de schuldvordering',
  'publicContract.field.amount': 'Bedrag zonder btw (€)',
  'publicContract.field.receivedOn': 'Ontvangen door de overheid, met de gedetailleerde staat',
  'publicContract.field.recordOn': 'Proces-verbaal van de overheid ontvangen (optioneel)',
  'publicContract.field.invoiceOn': 'Factuur verstuurd (optioneel)',
  'publicContract.field.suspendedDays': 'Andere geschorste dagen',
  'publicContract.field.paidOn': 'Betaald (optioneel)',
  'publicContract.field.authority': 'Aanbestedende overheid',
  'publicContract.field.reference': 'Referentie van de opdracht (optioneel)',
  'publicContract.field.guarantee': 'Borgtocht (%)',
  'publicContract.field.warrantyMonths': 'Waarborgtermijn in maanden, 0 voor één enkele oplevering',
  'publicContract.field.processingDays': 'Betalingstermijn',
  'publicContract.field.estimatedValue':
    'Geraamde waarde van de opdracht zonder btw (€, optioneel)',
  'publicContract.field.orderedOn': 'Aanbesteed of besteld op (optioneel)',
  'publicContract.field.completedOn':
    'Werken voltooid, of vraag tot oplevering ontvangen (optioneel)',
  'publicContract.field.provisionalOn': 'Voorlopige oplevering (optioneel)',
  'publicContract.field.finalOn': 'Definitieve oplevering (optioneel)',
  'recognitions.title': 'Erkenningen als aannemer',
  'recognitions.linkHint':
    'Je categorieën en klassen, vergeleken met wat een overheidsopdracht voor werken vraagt.',
  'recognitions.intro':
    'Neem ze over van je getuigschrift. Flie zoekt ze niet op in de officiële lijst en beslist niet tot welke categorie werken behoren.',
  'recognitions.list': 'Vastgelegde erkenningen',
  'recognitions.none': 'Geen erkenning vastgelegd.',
  'recognitions.one': '{category}, klasse {class}',
  'recognitions.provisional': 'Voorlopig',
  'recognitions.validUntil': 'Geldig tot {date}',
  'recognitions.ended': 'Geëindigd op {date}',
  'recognitions.renewBy': 'Vraag de verlenging uiterlijk op {date}, drie maanden vóór het einde.',
  'recognitions.open': 'Erkenningen openen',
  'recognitions.remove': 'Verwijderen',
  'recognitions.removeOne': '{name} verwijderen',
  'recognitions.removed': '{name} verwijderd.',
  'recognitions.add': 'Een erkenning vastleggen',
  'recognitions.category': 'Categorie of ondercategorie',
  'recognitions.class': 'Klasse',
  'recognitions.number': 'Registratienummer (optioneel)',
  'recognitions.until': 'Laatste dag (verplicht bij een voorlopige erkenning)',
  'recognitions.isProvisional': 'Dit is een voorlopige erkenning',
  'recognitions.record': 'Vastleggen',
  'recognitions.recorded': '{name} vastgelegd.',
  'recognitions.taken': 'Deze categorie is al vastgelegd. Verwijder ze eerst om ze te wijzigen.',
  'recognitions.untilNeeded': 'Vul de laatste dag van een voorlopige erkenning in.',
  'recognitions.law':
    'Wet van 20 maart 1991, art. 10; koninklijk besluit van 26 september 1991, art. 3, 4, 5 en 14. Geen specialist heeft dit nagekeken.',
  'publicChain.title': 'Erkenning en onderaannemers',
  'publicChain.own': 'Je erkenningen',
  'publicChain.share':
    'Een onderaannemer moet voor zijn eigen deel aan de erkenningsregels voldoen. Flie kent de categorie van dat deel niet.',
  'publicChain.print': 'Lijst van onderaannemers afdrukken',
  'publicChain.noSubcontractors': 'Geen onderaannemers in de keten van bedrijven van dit project.',
  'publicChain.source':
    'Wet van 20 maart 1991, art. 3; koninklijk besluit van 26 september 1991, art. 2 tot 5; koninklijk besluit van 14 januari 2013, art. 12/1, 12/3 en 78/1. De beperking van de niveaus geldt voor opdrachten in een fraudegevoelige sector die een aanbestedende overheid plaatst. Leveranciers zonder plaatsing, controle-instellingen en uitzendkantoren tellen daar niet als onderaannemer. Flie kijkt naar de erkenningen die vandaag gelden; wat telt, is de dag waarop de opdracht gesloten wordt. Voor een tijdelijke maatschap geldt een eigen regel (wet, art. 11). Geen specialist heeft dit nagekeken.',
  'publicChain.together':
    'Werken tegelijk: klasse {held} laat {max} zonder btw toe. De vastgelegde contractwaarden van uw actieve projecten zijn samen {total} ({count} geteld).',
  'publicChain.together.withoutValue': 'Actieve projecten zonder vastgelegde waarde: {count}.',
  'publicChain.together.over': 'Dat is boven de grens.',
  'publicChain.together.note':
    'De grens geldt voor al uw werken in uitvoering bij de gunning, openbare en private, ook in het buitenland. Flie weet niet hoe ver elk project staat, dus dit is een ruwe som (koninklijk besluit van 26 september 1991, art. 3, § 3).',
  'publicChain.tooDeep':
    'Dieper dan {max} niveaus. Eén extra niveau kan met voorafgaand schriftelijk akkoord van de overheid, of na onvoorzienbare omstandigheden die binnen dertig dagen schriftelijk gemeld zijn.',
  'publicChain.siteTitle': 'Onderaannemers op deze opdracht',
  'publicChain.siteHint':
    'Uit de keten van bedrijven van het project en hun dossiers. Laat het kantoor weten als hier een ander bedrijf werkt.',
  'publicChain.siteLevelUnknown': 'niveau niet geregistreerd',
  'publicChain.site.recorded': 'erkenning geregistreerd',
  'publicChain.site.ended': 'geregistreerde erkenning afgelopen',
  'publicChain.site.not-recorded': 'erkenning niet geregistreerd',
  'publicChain.levelOf': 'niveau {level}',
  'publicChain.levelUnknown': 'niveau niet gekend: leg vast wie dit bedrijf inschakelde',
  'publicChain.notRecorded': 'erkenning niet vastgelegd',
  'publicChain.recorded': 'erkenning vastgelegd: {label}',
  'publicChain.endedOne': 'erkenning geëindigd op {date}: {label}',
  'publicChain.unnamed': 'zonder categorie',
  'publicChain.listTitle': 'Lijst van onderaannemers',
  'publicChain.name': 'Bedrijf',
  'publicChain.level': 'Niveau',
  'publicChain.hiredBy': 'Ingeschakeld door',
  'publicChain.contact': 'Contactgegevens',
  'publicChain.representatives': 'Wettelijke vertegenwoordigers',
  'publicChain.listDate':
    'Opgemaakt op {date}. De overheid krijgt deze lijst uiterlijk bij de aanvang van de uitvoering (koninklijk besluit van 14 januari 2013, art. 12/1).',
  'publicChain.class.no-category':
    'Kies de categorie uit de opdrachtdocumenten om te zien welke klasse nodig is.',
  'publicChain.class.no-value':
    'Vul de contractwaarde in bij de omvang van het project om te zien welke klasse nodig is.',
  'publicChain.class.older':
    'Flie kent alleen de klassebedragen vanaf 1 juni 2024. Kijk de klasse voor deze oudere opdracht zelf na.',
  'publicChain.class.below':
    'Geen erkenning nodig in {category} tot een geraamde waarde van {amount}. Enkele voorwaarden gelden toch bij het sluiten van de opdracht, zoals geen uitsluiting en geen onbetaalde sociale of fiscale schulden (wet van 20 maart 1991, art. 3).',
  'publicChain.class.covered':
    'Klasse {needed} of hoger nodig in {category} voor {amount}; vastgelegd: klasse {held}.',
  'publicChain.class.not-covered':
    'Klasse {needed} of hoger nodig in {category} voor {amount}; vastgelegd: klasse {held}. Dat volstaat niet.',
  'publicChain.class.none':
    'Klasse {needed} of hoger nodig in {category} voor {amount}; daarvoor is geen geldige erkenning vastgelegd.',
  'publicContract.field.category': 'Erkenningscategorie in de opdrachtdocumenten (optioneel)',
  'publicContract.categoryNone': 'Niet vastgelegd',
  'prevention.title': 'Preventiedocumenten',
  'prevention.linkHint':
    'Je globaal preventieplan, jaaractieplan en externe preventiedienst, met een referentie.',
  'prevention.intro':
    'Leg vast waar je elk document bewaart en welke periode het dekt. Flie bewaart geen kopie, schrijft geen plan en beoordeelt de inhoud niet.',
  'prevention.kind.global-plan': 'Globaal preventieplan',
  'prevention.kind.action-plan': 'Jaaractieplan',
  'prevention.kind.external-service': 'Externe preventiedienst',
  'prevention.state.not-recorded': 'Niet vastgelegd',
  'prevention.state.current': 'Lopend',
  'prevention.state.ends-soon': 'Eindigt binnenkort',
  'prevention.state.ended': 'Geëindigd',
  'prevention.state.future': 'Nog niet begonnen',
  'prevention.draftBy':
    'Als je een Comité voor preventie en bescherming op het werk hebt, krijgt het het ontwerp van het volgende plan uiterlijk op {day}.',
  'prevention.remove': 'Verwijderen',
  'prevention.removeOne': '{name}, {period} verwijderen',
  'prevention.removed': '{name} verwijderd.',
  'prevention.add': 'Een document vastleggen',
  'prevention.kind': 'Soort',
  'prevention.organisation': 'Naam van de dienst',
  'prevention.startsOn': 'Eerste dag',
  'prevention.endsOn': 'Laatste dag',
  'prevention.endsOnOptional': 'Laatste dag (optioneel)',
  'prevention.reference': 'Referentie, zoals een dossiernummer (optioneel)',
  'prevention.record': 'Vastleggen',
  'prevention.recorded': '{name} vastgelegd.',
  'prevention.period': '{from} tot en met {to}',
  'prevention.from': 'Vanaf {from}',
  'prevention.taken':
    'Er is al een document van deze soort vanaf dezelfde dag vastgelegd. Verwijder het eerst om het te wijzigen.',
  'prevention.badEnd': 'Vul een laatste dag in die niet vóór de eerste dag valt.',
  'prevention.law':
    'Codex over het welzijn op het werk, art. I.2-8 (globaal preventieplan, vijf jaar), I.2-9 (jaaractieplan), I.2-10 en II.3-2. “Eindigt binnenkort” begint 90 dagen vóór de laatste dag; dat is een keuze van Flie. Geen specialist heeft dit nagekeken.',
  'chain.title': 'Keten van bedrijven ({count})',
  'chain.empty': 'Nog geen bedrijven vastgelegd. Begin met de opdrachtgever.',
  'chain.own': 'ons bedrijf',
  'chain.declaration': 'Aangifte van werken',
  'chain.reference': 'Referentie van de aangifte',
  'chain.declaredOn': 'Aangegeven op',
  'chain.note': 'Waarom niet verplicht (optioneel)',
  'chain.save': 'Bewaren',
  'chain.cancel': 'Annuleren',
  'chain.clause':
    'Deze schriftelijke overeenkomst bepaalt welke instructies de ene onderneming aan de werknemers van de andere mag geven',
  'chain.clauseOn': 'Overeenkomst ondertekend op (optioneel)',
  'chain.clauseReference': 'Referentie van de overeenkomst (optioneel)',
  'chain.clauseNone': 'Instructieclausule: niet vastgelegd.',
  'chain.clauseRecorded': 'Instructieclausule: vastgelegd.',
  'chain.clauseRecordedWith': 'Instructieclausule: vastgelegd ({details}).',
  'chain.recordClause': 'Instructieclausule vastleggen',
  'chain.recordClauseFor': 'Instructieclausule vastleggen voor {name}',
  'chain.clauseHint':
    'Instructies geven aan werknemers van een andere werkgever mag alleen als een schriftelijke overeenkomst tussen beide ondernemingen ze uitdrukkelijk en gedetailleerd bepaalt; de verplichtingen inzake welzijn op het werk, zoals veiligheidsinstructies, vallen erbuiten (wet van 24 juli 1987, art. 31). Vink de clausule aan op een overeenkomst waarbij uw onderneming partij is, en een ploegbericht aan de werknemers van die onderneming toont de opmerking niet meer. Flie leest geen overeenkomst en beslist niets; dit is niet door een specialist nagekeken.',
  'chain.clauseCouncil':
    'Uw onderneming geeft volgens deze overeenkomst de instructies en brengt haar ondernemingsraad dus onverwijld op de hoogte van de overeenkomst. Zonder ondernemingsraad is dat het comité voor preventie en bescherming op het werk, en zonder comité de leden van de vakbondsafvaardiging. Een lid van de ondernemingsraad dat erom vraagt, krijgt een afschrift van het deel met de instructies; weigert uw onderneming dat, dan wordt de overeenkomst geacht niet te bestaan (wet van 24 juli 1987, art. 31, § 1). Flie licht niemand in en legt niet vast dat dit gebeurd is.',
  'chain.statement.title': 'Verklaring en documenten (Vlaanderen)',
  'chain.statement.none': 'Verklaring en documenten (Vlaanderen): niets vastgelegd.',
  'chain.statement.statementReceivedOn': 'Verklaring ontvangen',
  'chain.statement.evidenceAskedOn': 'Documenten gevraagd',
  'chain.statement.evidenceCompleteOn': 'Documenten volledig',
  'chain.statement.evidenceReportedOn': 'Ontbrekende documenten gemeld',
  'chain.statement.today': '{step}: vandaag',
  'chain.statement.todayFor': '{step}: vandaag, voor {name}',
  'chain.statement.edit': 'Dagen wijzigen',
  'chain.statement.editFor': 'Dagen wijzigen voor {name}',
  'chain.statement.hint':
    'Vlaanderen: een onderneming die een aannemer inschakelt, heeft zijn schriftelijke verklaring nodig dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt of zal tewerkstellen, en zelf niet als zelfstandige werkt zonder verblijfsrecht. Vallen de werken van die aannemer onder de aangifte van werken, dan vraagt de onderneming ook documenten op en meldt ze ontbrekende documenten aan de Vlaamse Sociale Inspectie (wet van 30 april 1999, Vlaams art. 12/4, § 1; besluit van 7 december 2018, art. 79/1 tot 79/3). Leg alleen de dagen vast: Flie bewaart geen document, naam of nationaliteit, meldt niets en beslist niet wat van toepassing is. De Vlaamse overheid raadt aan de documenten vijf jaar te bewaren; de wet staat hoogstens tien jaar toe. Niet nagekeken door een specialist.',
  'chainWages.title': 'Verklaring over het verschuldigd loon: {count} van {total} niet genoteerd',
  'chainWages.intro':
    'Bij bouwwerken kan je bedrijf aangesproken worden voor het loon dat een bedrijf dat je inschakelde aan zijn werknemers verschuldigd is voor jouw werken. Een schriftelijke verklaring die jullie allebei ondertekenden, neemt dat weg. De verklaring zegt het andere bedrijf waar het verschuldigd loon gepubliceerd staat, en het andere bedrijf bevestigt dat het dat loon betaalt. Schakelt het bedrijf dat je inschakelde zelf nog anderen in, vraag dan je adviseur welke regel voor jou geldt.',
  'chainWages.none': 'geen ondertekende verklaring genoteerd.',
  'chainWages.signed': 'ondertekend op {date}.',
  'chainWages.signedKept': 'ondertekend op {date}, bewaard als {reference}.',
  'chainWages.signedOn': 'Door beide ondertekend op',
  'chainWages.reference': 'Waar ze bewaard wordt (optioneel)',
  'chainWages.record': 'Ondertekening noteren',
  'chainWages.recordFor': 'Ondertekening van {name} noteren',
  'chainWages.open': 'Verklaring om te ondertekenen',
  'chainWages.openFor': 'Verklaring om te ondertekenen met {name}',
  'chainWages.limit':
    'De verklaring dekt niet alles. Zodra je bedrijf weet dat het loon niet volledig betaald wordt, kan het aangesproken worden voor werk vanaf 14 werkdagen later. Flie beslist niet of jouw werken onder deze regel vallen, en weet niets van onbetaald loon.',
  'chainWages.illegal':
    'Overal in België kan een aannemer ook aangesproken worden voor loon dat zijn rechtstreekse onderaannemer verschuldigd is, tenzij die onderaannemer schriftelijk bevestigde dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen. Dat is een andere verklaring dan deze, en ze beschermt je niet meer zodra je weet dat ze niet klopt (zelfde wet, art. 35/9 tot 35/11). Vraag je adviseur hoe dit voor jouw keten geldt.',
  'chainWages.source':
    'Wet van 12 april 1965 betreffende de bescherming van het loon, art. 35/6/1 tot 35/6/3. Niet nagekeken door een specialist.',
  'chainClauses.title':
    'Bepalingen in contracten met onderaannemers: {count} van {total} contracten met een niet-geregistreerde bepaling',
  'chainClauses.intro':
    'De wet vraagt deze bepalingen in het contract met elke onderaannemer. Vink aan wat je in het ondertekende contract vond. Flie leest of bewaart het contract niet.',
  'chainClauses.none': 'geen bepaling geregistreerd',
  'chainClauses.all': 'alle vier de bepalingen geregistreerd',
  'chainClauses.some': 'niet geregistreerd: {clauses}',
  'chainClauses.record': 'Bepalingen registreren',
  'chainClauses.recordFor': 'Bepalingen van het contract met {name} registreren',
  'chainClauses.safety-duties':
    'De onderaannemer verbindt zich ertoe zijn verplichtingen over veiligheid en gezondheid op de werf na te leven',
  'chainClauses.safety-own-measures':
    'Doet die dat niet, dan mag de andere partij de veiligheidsmaatregelen op zijn kosten nemen, in de gevallen die het contract noemt',
  'chainClauses.attendance-duty':
    'Aanwezigheden moeten correct geregistreerd en naar de gegevensbank van de overheid gestuurd worden, met vermelding van de artikelen 28 en 32 van de AVG, en de opdrachtgevende aannemer verbindt zich tot hetzelfde',
  'chainClauses.attendance-means': 'Welke registratiemiddelen op de werf gebruikt kunnen worden',
  'chainClauses.short.safety-duties': 'veiligheidsverplichtingen',
  'chainClauses.short.safety-own-measures': 'maatregelen op zijn kosten',
  'chainClauses.short.attendance-duty': 'aanwezigheden registreren',
  'chainClauses.short.attendance-means': 'registratiemiddelen',
  'chainClauses.threshold':
    'De twee bepalingen over aanwezigheden zijn alleen verplicht als de werf groot genoeg is voor de aanwezigheidsregistratie.',
  'chainClauses.source':
    'Welzijnswet van 4 augustus 1996, art. 29, 2°; koninklijk besluit van 11 februari 2014, art. 12 en 16. Een AI-lezing; geen jurist keek ze na.',
  'chain.request.open': 'Brief om ze op te vragen',
  'chain.request.openFor': 'Brief om de verklaring en documenten op te vragen bij {name}',
  'chain.request.language': 'Taal van de brief',
  'chain.request.nl': 'Nederlands',
  'chain.request.fr': 'Frans',
  'chain.request.en': 'Engels',
  'chain.request.documents': 'Vraag ook de documenten op (werken onder de aangifte van werken)',
  'chain.request.hint':
    'Flie verstuurt niets. Druk de brief af of bewaar hem als pdf en verstuur hem zelf. De tekst is niet nagekeken door een specialist.',
  'chain.request.print': 'Afdrukken of bewaren als pdf',
  'chain.refused.future': 'Die dag moet nog komen. Leg vast wat al gebeurd is.',
  'chain.refused.before-asked':
    'Ontbrekende documenten kunnen niet gemeld zijn vóór de dag waarop ze gevraagd werden.',
  'chain.recordDeclaration': 'Aangifte vastleggen',
  'chain.add': 'Bedrijf toevoegen',
  'chain.role': 'Rol',
  'chain.hiredBy': 'In opdracht van',
  'chain.choose': 'Kies…',
  'chain.name': 'Naam',
  'chain.companyNumber': 'Ondernemingsnummer (niet verplicht)',
  'chain.value': 'Contractwaarde excl. btw, € (niet verplicht)',
  'chain.isOwn': 'Dit is ons bedrijf',
  'chainChecks.intro':
    'Voorstel: controleer de inhoudingsplicht voor deze bedrijven, want er is nog geen controle vastgelegd. De RSZ vraagt een controle bij het sluiten van de overeenkomst en opnieuw voor elke betaling.',
  'chainLiability.title': 'Voor wiens sociale schulden je bedrijf kan moeten betalen',
  'chainLiability.intro':
    'Enkel bij werken in onroerende staat. Flie weet niet of een van deze bedrijven schulden heeft.',
  'chainLiability.direct':
    'je bedrijf deed er zelf een beroep op en kan dus rechtstreeks aangesproken worden, tot de prijs van deze werken zonder btw.',
  'chainLiability.directUpTo':
    'je bedrijf deed er zelf een beroep op en kan dus rechtstreeks aangesproken worden, tot de prijs van deze werken zonder btw ({amount} vastgelegd).',
  'chainLiability.after':
    'eerst {names}, in die volgorde; daarna je bedrijf, als wat gevorderd wordt 30 dagen na een aangetekende ingebrekestelling nog niet betaald is.',
  'chainLiability.avoid':
    'Je bedrijf is niet aansprakelijk voor een bedrijf waarop het zelf een beroep deed, als het bij elke betaling correct inhield en aan de RSZ stortte zolang dat bedrijf sociale schulden had. Controleer dat voor elke betaling, bij Controles inhoudingsplicht.',
  'chainLiability.source':
    'Wet van 27 juni 1969, art. 30bis, §§ 3, 3/2 en 4. Het gaat om schulden die bestaan bij het sluiten van de overeenkomst en die ontstaan tijdens de werken, en om hoogstens 65% als dezelfde aansprakelijkheid voor fiscale schulden ook toegepast is. Voor fiscale schulden gelden eigen regels (Invorderingswetboek, art. 53 tot 59). Niet gevalideerd door een specialist.',
  'chain.noRule':
    'Met de hand vastgelegd; Flie verstuurt niets. Of een aangifte van werken nodig is, staat op de pagina Verplichtingen.',
  'chain.service': 'Open de officiële aangiftedienst',
  'chain.valueInvalid': 'Geef een bedrag in euro, met hoogstens twee decimalen.',
  'chain.declaredText': 'Aangegeven: referentie {reference}, op {date}.',
  'chain.notRequiredText': 'Niet verplicht, volgens de adviseur: {note}',
  'chain.notRequiredPlain': 'Niet verplicht.',
  'chain.role.client': 'Opdrachtgever',
  'chain.role.main-contractor': 'Hoofdaannemer',
  'chain.role.subcontractor': 'Onderaannemer',
  'chain.status.not-declared': 'Nog niet aangegeven',
  'chain.status.declared': 'Aangegeven',
  'chain.status.not-required': 'Niet verplicht (adviseur)',
  'chain.refused.client-exists': 'De keten heeft al een opdrachtgever.',
  'chain.refused.unknown-parent': 'Kies wie dit bedrijf inschakelde.',
  'chain.refused.main-under-client': 'Een hoofdaannemer werkt voor de opdrachtgever.',
  'chain.refused.sub-under-contractor':
    'Een onderaannemer werkt voor een aannemer, niet voor de opdrachtgever.',
  'chain.refused.cycle': 'Een bedrijf kan via de keten niet voor zichzelf werken.',
  'chain.refused.own-company-exists': 'Een ander bedrijf staat al als het onze aangeduid.',
  'chain.refused.company-number': 'Dit is geen geldig Belgisch ondernemingsnummer.',
  'chain.refused.stale-version': 'Iemand wijzigde dit intussen; het is opnieuw gelezen.',
  'chain.refused.name': 'Geef het bedrijf een naam.',
  'chain.refused.field':
    'Controleer de velden: een aangegeven contract vraagt referentie en datum, een niet-verplicht een reden.',
  'compliance.keep': 'Bewaren als bewijs',
  'compliance.kept': 'Bewaard. Het verandert niet als de regels of gegevens veranderen.',
  'compliance.offline': 'Bewijs bewaren en een status vastleggen vragen een verbinding.',
  'compliance.keptTitle': 'Bewaard als bewijs ({count})',
  'compliance.keptBy': 'Bewaard {time} door {name}, regelversie {version}.',
  'compliance.stale': 'Verouderd',
  'compliance.statusLabel': 'Wat je vernam',
  'compliance.reference': 'Referentie (optioneel)',
  'compliance.record': 'Vastleggen',
  'compliance.recorded': 'Vastgelegd.',
  'compliance.referenceInvalid':
    'Gebruik één regel met letters, cijfers, spaties en . / : # _ - (hoogstens 64).',
  'compliance.statusNote':
    'Verouderd betekent dat de gegevens of de regel voor die dag veranderd zijn sinds het bewaard werd; bewaar opnieuw om het nieuwe resultaat te zien. Een status is wat een persoon vastlegde, geen antwoord van een overheid.',
  'compliance.noStatus': 'Niet verplicht bij het bewaren, dus zonder status.',
  'compliance.noReference': 'geen referentie',
  'compliance.statusBy': '{status}, vastgelegd {time} door {name} ({reference}).',
  'compliance.status.pending': 'Nog geen status vastgelegd.',
  'compliance.status.confirmed': 'Bevestigd',
  'compliance.status.remarks': 'Opmerkingen',
  'compliance.status.refused': 'Geweigerd',
  'overview.rateLimits': 'Verzoeken geweigerd omdat ze te snel kwamen',
  'overview.rateLimitSignIn':
    'Aanmelden: geweigerd in {minutes} minuut/minuten van de laatste 24 uur, laatst om {time}.',
  'overview.rateLimitMember':
    'Wijzigingen van {name}: geweigerd in {minutes} minuut/minuten van de laatste 24 uur, laatst om {time}.',
  'overview.rateLimitHint':
    'Een telefoon of script stuurde meer verzoeken dan Flie per minuut toelaat. Telefoons sturen hun wachtende werk zelf opnieuw. Gebeurt het blijvend, controleer dan die telefoon of lees Rate limits in de installatiegids.',
  'photos.add': 'Foto toevoegen',
  'photos.show': 'Foto’s tonen',
  'photos.hide': 'Foto’s verbergen',
  'photos.none': 'Nog geen foto’s.',
  'photos.alt': 'Foto {n} van {title}',
  'photos.uploading': 'Foto wordt verstuurd, {percent} %',
  'photos.waiting': 'Foto wacht om verstuurd te worden.',
  'photos.refused': 'Foto niet aanvaard.',
  'photos.retry': 'Nu versturen',
  'photos.remove': 'Verwijderen',
  'photos.added': 'Foto toegevoegd.',
  'photos.full': 'Er wachten te veel foto’s op deze telefoon. Verstuur ze eerst.',
  'photos.shareFor': 'Foto {n} tonen aan de klant',
  'photos.sharedNow': 'De klant ziet deze foto nu.',
  'photos.unsharedNow': 'De klant ziet deze foto niet meer.',
  'photos.noProject':
    'Deze werf hoort bij geen project, dus er is geen klant om de foto aan te tonen.',
  'photos.projectArchived': 'Dit project is gearchiveerd. De klanten zien het niet meer.',
  'photos.unreadable': 'Deze foto kon niet gelezen worden. Probeer een andere.',
  'plan.title': 'Planning',
  'plan.intro':
    'Plan shifts en afwezigheden en publiceer ze, zodat werknemers ze zien bij Vandaag.',
  'plan.publishTitle': 'Gepubliceerde planning',
  'plan.published': 'Versie {n} gepubliceerd {time}.',
  'plan.neverPublished': 'Nog niets gepubliceerd.',
  'plan.unpublished': 'Niet-gepubliceerde wijzigingen',
  'plan.publish': 'Publiceren',
  'plan.publishedNow': 'Planning gepubliceerd.',
  'plan.week': 'Week van {date}',
  'plan.previous': 'Vorige week',
  'plan.next': 'Volgende week',
  'plan.nothing': 'Niets gepland.',
  'plan.absent': 'Afwezig',
  'plan.remove': 'Verwijderen',
  'plan.removeShift': 'Shift van {name} op {date} om {time} verwijderen',
  'plan.removeAbsence': 'Afwezigheid van {name} op {date} om {time} verwijderen',
  'plan.addFor': 'Shift toevoegen voor {name} op {date}',
  'plan.chooseDay': 'Dag',
  'plan.add': 'Toevoegen aan de planning',
  'plan.kind': 'Wat',
  'plan.kindShift': 'Shift',
  'plan.kindAbsence': 'Afwezigheid (deel van een dag)',
  'plan.worker': 'Werknemer',
  'plan.site': 'Werf',
  'plan.date': 'Datum',
  'plan.from': 'Van',
  'plan.until': 'Tot',
  'plan.reason': 'Reden (optioneel)',
  'plan.addButton': 'Toevoegen',
  'plan.shiftAdded': 'Shift toegevoegd. Publiceer om ze aan de werknemer te tonen.',
  'plan.absenceAdded': 'Afwezigheid toegevoegd.',
  'plan.removed': 'Verwijderd. Publiceer om bij te werken wat werknemers zien.',
  'plan.calendarLink': 'Vrije dagen: feestdagen, rustdagen en bouwverlof',
  'plan.off': 'Vrij',
  'plan.dayOffWarnings':
    'Shifts deze week op een vrije dag van het bedrijf: {n}. Ze blijven gepland; kijk na of elk ervan zo bedoeld is.',
  'plan.dayOffWarning':
    '{date} is een vrije dag van het bedrijf ({names}). Je kunt toch een shift plannen.',
  'plan.restDayWarning':
    'Is dit een rustdag van de bouw (paritair comité 124)? Dan mogen arbeiders alleen in enkele gevallen werken, met inhaalrust binnen zes weken, of zeven maanden als de cao een gewoonlijk drukke periode toelaat. De pagina Vrije dagen noemt de gevallen; Flie volgt deze inhaalrust niet op.',
  'plan.dayOffReason': 'Reden om op de vrije dag te werken (niet verplicht)',
  'plan.dayOffShift': 'Vrije dag: {reason}',
  'plan.dayOffNoReason': 'Op een vrije dag ({names})',
  'calendar.back': 'Planning',
  'calendar.title': 'Vrije dagen',
  'calendar.intro':
    'Feestdagen, de collectieve rustdagen van de sector en het bouwverlof. Flie stelt de tien Belgische feestdagen, hun vervangingsdagen en de gepubliceerde rustdagen van de bouw voor; vul de andere dagen in uit je eigen kalender of een gepubliceerde bron. De planning toont deze dagen en waarschuwt voor je er een shift op plant.',
  'calendar.year': 'Vrije dagen in {year}',
  'calendar.none': 'Geen vrije dagen ingevoerd voor {year}.',
  'calendar.originShown': 'Bron: {origin}',
  'calendar.holidaysOffer': 'Belgische feestdagen die nog niet in {year} staan: {names}.',
  'calendar.holidaysSourceHint':
    'Uit het koninklijk besluit van 18 april 1974 over de feestdagen. Valt er een op een zondag of een andere gewone rustdag, dan stelt Flie hieronder een vervangingsdag voor.',
  'calendar.holidaysAdd': 'De {n} feestdagen van {year} toevoegen',
  'calendar.holidaysAdded': 'Feestdagen toegevoegd: {n}.',
  'calendar.holidaysSource':
    'Koninklijk besluit van 18 april 1974, art. 1, tot uitvoering van de wet van 4 januari 1974 betreffende de feestdagen',
  'calendar.holiday.new-year': 'Nieuwjaar',
  'calendar.holiday.easter-monday': 'Paasmaandag',
  'calendar.holiday.labour-day': 'Dag van de Arbeid',
  'calendar.holiday.ascension': 'Onze-Lieve-Heer-Hemelvaart',
  'calendar.holiday.whit-monday': 'Pinkstermaandag',
  'calendar.holiday.national-day': 'Nationale feestdag',
  'calendar.holiday.assumption': 'Onze-Lieve-Vrouw-Hemelvaart',
  'calendar.holiday.all-saints': 'Allerheiligen',
  'calendar.holiday.armistice': 'Wapenstilstand',
  'calendar.holiday.christmas': 'Kerstmis',
  'calendar.restDays.decree.offer':
    'Rustdagen van de bouwsector in {year} volgens koninklijk besluit nr. 213 die nog niet zijn ingevoerd: {dates}.',
  'calendar.restDays.decree.hint':
    'Voor arbeiders van paritair comité 124 (bouw), vastgesteld bij koninklijk besluit van 4 oktober 2026. Ga na of ze voor je bedrijf gelden voor je ze toevoegt.',
  'calendar.restDays.decree.hint2026':
    'Voor arbeiders van paritair comité 124 (bouw), vastgesteld bij koninklijk besluit van 18 mei 2022, art. 5, zoals vervangen bij koninklijk besluit van 19 december 2025. Ga na of ze voor je bedrijf gelden voor je ze toevoegt.',
  'calendar.restDays.decree.add': 'De {n} rustdagen van {year} toevoegen (koninklijk besluit)',
  'calendar.restDays.decree.source':
    'Koninklijk besluit van 4 oktober 2026 tot vaststelling van de rustdagen van de werklieden van paritair comité 124 volgens koninklijk besluit nr. 213 (BS 13 oktober 2026), art. 2 en 3',
  'calendar.restDays.decree.source2026':
    'Koninklijk besluit van 18 mei 2022 over de rustdagen van paritair comité 124, art. 5, zoals vervangen bij koninklijk besluit van 19 december 2025 (BS 31 december 2025)',
  'calendar.restDays.decree.name': 'Rustdag (koninklijk besluit nr. 213)',
  'calendar.restDays.agreement.offer':
    'Bijkomende rustdagen van {year} in de cao van de sector die nog niet zijn ingevoerd: {dates}.',
  'calendar.restDays.agreement.hint':
    'Een cao gesloten in paritair comité 124 bindt werkgevers die lid zijn van een ondertekenende organisatie vanaf haar inwerkingtreding (wet van 5 december 1968, art. 19). De andere werkgevers van PC 124 bindt ze vijftien dagen na de bekendmaking in het Belgisch Staatsblad, tenzij een schriftelijke individuele overeenkomst ervan afwijkt (art. 25 en 26). Het bericht over de cao van 2 juli 2026 verscheen in het Staatsblad van 17 augustus 2026 en de cao treedt in werking op 1 november 2026 (art. 19 van de cao), dus bindt ze hen vanaf 1 november 2026; er is geen koninklijk besluit bewaard dat ze algemeen verbindend verklaart.',
  'calendar.restDays.agreement.hint2026':
    'Cao van 10 februari 2022 (nr. 172954/CO/124), art. 2, zoals gewijzigd door de cao van 28 oktober 2025 (nr. 196413/CO/124). Het koninklijk besluit van 5 maart 2026 verklaart die wijziging algemeen verbindend: ze geldt voor alle werkgevers van paritair comité 124.',
  'calendar.restDays.agreement.add': 'De {n} rustdagen van de cao in {year} toevoegen',
  'calendar.restDays.agreement.source':
    'Cao van 2 juli 2026 over de rustdagen, paritair comité 124 (nr. 200903/CO/124), art. 3 en 6; bericht in het Staatsblad van 17 augustus 2026, in werking op 1 november 2026',
  'calendar.restDays.agreement.source2026':
    'Cao van 10 februari 2022 over de rustdagen (nr. 172954/CO/124), art. 2, gewijzigd door cao nr. 196413/CO/124, algemeen verbindend door het koninklijk besluit van 5 maart 2026 (BS 17 maart 2026)',
  'calendar.restDays.agreement.name': 'Rustdag (cao van 2 juli 2026)',
  'calendar.restDays.agreement.name2026': 'Rustdag (cao van 28 oktober 2025)',
  'calendar.restDays.regime.hint':
    'Daarnaast geeft de cao in {year} twee rustdagen volgens een regime. A geldt voor vestigingen in het Vlaamse Gewest en de gemeenten van de Duitstalige Gemeenschap, B voor de andere vestigingen in het Waalse Gewest. Een bedrijf kon vóór 1 december {before} het andere regime kiezen. Voor een vestiging in Brussel moest het bedrijf zelf A of B kiezen, vóór 15 december {before} (cao, art. {articles}). Is er geen keuze gemaakt, vraag dan raad aan je sociaal secretariaat.',
  'calendar.restDays.regime.one':
    'Voeg alleen het regime toe dat voor je bedrijf geldt. Volgen je vestigingen een verschillend regime, voeg de dagen dan niet hier toe: ze zouden voor het hele bedrijf gelden.',
  'calendar.restDays.regime.add': 'Regime {regime} toevoegen: {dates}',
  'calendar.restDays.work':
    'Op deze dagen mogen arbeiders niet werken. Uitzonderingen: waar zondagsarbeid mag (Arbeidswet, art. 12), klantendienst bij handelaars in bouwmaterialen en, alleen op de dagen van de cao, een gewoonlijk drukke periode. Wie dan werkt, krijgt inhaalrust binnen zes weken; na werk in zo’n drukke periode binnen zeven maanden (koninklijk besluit nr. 213, art. 3 en 4; cao 172954, art. 3 en 4, voor 2026; cao 200903, art. 7 en 8, vanaf 2027).',
  'calendar.restDaysAdded': 'Rustdagen toegevoegd: {n}.',
  'replacement.jointCommittee':
    'Een paritair comité kan de vervangingsdagen vastleggen; ze gelden zodra een koninklijk besluit ze algemeen verbindend verklaart (art. 7), en gaan dan voor op de eerste gewone activiteitsdag na de feestdag. Voor de bouwsector (PC 124) legt het koninklijk besluit van 7 september 2026 de dagen voor 2027 en 2028 vast. Voor andere sectoren kent Flie geen zulk besluit.',
  'replacement.pc124':
    'Bouw (PC 124): {date}, vastgesteld bij beslissing van het paritair comité van 2 juli 2026, algemeen verbindend verklaard bij koninklijk besluit van 7 september 2026. Geldt als je onderneming onder PC 124 valt.',
  'replacement.usePc124': 'De dag van PC 124 gebruiken',
  'replacement.pc124Recorded':
    'Bouw (PC 124): {date}, vastgesteld bij beslissing van het paritair comité van 2 juli 2026, algemeen verbindend verklaard bij koninklijk besluit van 7 september 2026. Eerst voorgesteld omdat je onderneming paritair comité 124 voor haar arbeiders heeft vastgelegd; Flie laat je een andere dag invullen, bijvoorbeeld voor personeel onder een ander paritair comité; een onderneming stelt alleen zelf een dag vast als er geen algemeen verbindend verklaarde beslissing van het paritair comité geldt (wet van 4 januari 1974, art. 8).',
  'replacement.pc124ChosenRecorded':
    'De dag die het koninklijk besluit vastlegt voor PC 124, het paritair comité dat je onderneming voor haar arbeiders heeft vastgelegd.',
  'replacement.useFirstWorkingDay': 'De eerste gewone activiteitsdag erna gebruiken',
  'replacement.pc124Chosen': 'De dag die het koninklijk besluit voor PC 124 vastlegt.',
  'replacement.title': 'Feestdagen die een vervangingsdag nodig hebben in {year}',
  'replacement.intro':
    'Een feestdag op een zondag of een gewone inactiviteitsdag wordt vervangen door een gewone activiteitsdag. Tenzij een andere dag werd vastgesteld door het paritair comité (pas zodra een koninklijk besluit dat algemeen verbindend verklaart), de ondernemingsraad, de vakbondsafvaardiging of de werknemers, of bij individueel akkoord, is dat de eerste gewone activiteitsdag na de feestdag (wet van 4 januari 1974 betreffende de feestdagen, art. 6 tot 9). Flie stelt die dag voor, of, voor een onderneming die paritair comité 124 voor haar arbeiders heeft vastgelegd, de dag die het koninklijk besluit voor PC 124 vastlegt; je voegt hem toe, of een andere dag, en de planning behandelt hem als vrije dag.',
  'replacement.usualDaysOff': 'Gewone inactiviteitsdagen naast zondag',
  'replacement.onSunday': '{date}, een zondag',
  'replacement.onUsualDayOff': '{date}, een gewone inactiviteitsdag',
  'replacement.replacedBy': 'Vervangen door {date}',
  'replacement.day': 'Vervangingsdag voor {name}',
  'replacement.add': 'Vervangingsdag toevoegen',
  'replacement.none': 'Geen feestdag van {year} valt op een zondag of een gewone inactiviteitsdag.',
  'replacement.suggested': 'De eerste gewone activiteitsdag na de feestdag.',
  'replacement.otherDay':
    'Een andere dag dan de eerste gewone activiteitsdag na de feestdag: bewaar de beslissing die hem vastlegt.',
  'replacement.notWorkingDay':
    'Deze dag is een zondag, een gewone inactiviteitsdag of al een vrije dag. Je kunt hem toch toevoegen.',
  'replacement.beforeHoliday': 'Deze dag valt niet na de feestdag. Je kunt hem toch toevoegen.',
  'replacement.noSuggestion': 'Geen vrije werkdag gevonden in de maand erna; kies een dag.',
  'replacement.name': 'Vervangingsdag voor {name}',
  'replacement.origin':
    'Vervangt de feestdag van {date} (wet van 4 januari 1974 betreffende de feestdagen, art. 6 tot 9)',
  'replacement.added':
    'Vervangingsdag voor {name} toegevoegd op {date}. De planning toont hem als vrije dag.',
  'replacement.noticeTitle': 'Bericht van de vervangingsdagen',
  'replacement.deadline':
    'Onderteken en dagteken het bericht en hang het uit in de onderneming uiterlijk op {date}, vóór 15 december (wet van 4 januari 1974, art. 13); voeg een kopie bij het arbeidsreglement. Zonder arbeidsreglement stuur je ook een afschrift naar de door de Koning aangewezen ambtenaar (art. 13 § 3); de gelezen teksten noemen de dienst niet.',
  'replacement.deadlinePassed':
    'Het bericht moest uithangen uiterlijk op {date} (vóór 15 december, art. 13). Je kunt het nog afdrukken en uithangen.',
  'replacement.noticeOpen':
    'Feestdagen nog zonder vervangingsdag: {n}. Het bericht laat hun regel leeg.',
  'replacement.print': 'Het bericht afdrukken',
  'replacement.noticeHeading': 'Feestdagen en vervangingsdagen {year}',
  'replacement.noticeLaw':
    'Bericht volgens art. 13 van de wet van 4 januari 1974 betreffende de feestdagen.',
  'replacement.noticeHoliday': 'Feestdag',
  'replacement.noticeDate': 'Datum',
  'replacement.noticeReplacement': 'Vervangingsdag',
  'replacement.noticeNotChosen': '……………………',
  'replacement.noticeCatchUp':
    'Inhaalrust na arbeid op een feestdag (art. 11): ……………………………………………………',
  'replacement.noticeSignedOn': 'Datum: ……………………',
  'replacement.noticeSignature': 'Handtekening: ……………………',
  'replacement.noticePost': 'Uitgehangen vóór 15 december, uiterlijk op {date}.',
  'calendar.remove': 'Verwijderen',
  'calendar.removeOne': '{name} verwijderen, {period}',
  'calendar.removed': '{name} verwijderd. Shifts die er al op gepland zijn, behouden hun reden.',
  'calendar.add': 'Een dag of periode toevoegen',
  'calendar.kind': 'Soort',
  'calendar.kind.public-holiday': 'Feestdag',
  'calendar.kind.rest-day': 'Collectieve rustdag',
  'calendar.kind.building-holiday': 'Bouwverlof',
  'calendar.name': 'Naam',
  'calendar.from': 'Van',
  'calendar.until': 'Tot (optioneel)',
  'calendar.untilHint': 'Leeg laten voor één dag. Hoogstens {days} dagen.',
  'calendar.origin': 'Waar de data vandaan komen (optioneel)',
  'calendar.originHint':
    'Bijvoorbeeld een beslissing van het bedrijf zelf, of de titel en datum van de gepubliceerde sectorkalender.',
  'calendar.addButton': 'Toevoegen',
  'calendar.added':
    'Vrije dag toegevoegd. De planning toont hem nu; al geplande shifts veranderen niet.',
  'calendar.file': 'Toevoegen uit een bestand',
  'calendar.fileIntro':
    'Een CSV-bestand bewaard vanuit een rekenblad, met een eerste regel die de kolommen start, end, kind en name noemt. Kind is public-holiday, rest-day of building-holiday. Datums als 2031-05-02 of 02/05/2031; laat end leeg voor één dag. Er wordt niets verstuurd voor je toevoegt.',
  'calendar.fileExample': 'Voorbeeldbestand met verzonnen datums',
  'calendar.fileChoose': 'Kalenderbestand',
  'calendar.fileNoHeader': 'De eerste regel moet de kolommen start, kind en name noemen.',
  'calendar.fileReady': 'Dagen of periodes gelezen uit het bestand: {n}.',
  'calendar.fileProblems':
    'Regels die niet toegevoegd kunnen worden: {n}. Verbeter het bestand en kies het opnieuw.',
  'calendar.fileLine': 'Regel {line}: {problem}',
  'calendar.fileOriginHint': 'Geldt voor elke regel van het bestand.',
  'calendar.fileAdd': 'Toevoegen uit het bestand ({n})',
  'calendar.fileAdded': 'Toegevoegd uit het bestand: {n}.',
  'calendar.scope': 'Geldt voor',
  'calendar.scope.company': 'Het hele bedrijf',
  'calendar.scope.regions': 'Werven van een gewest',
  'calendar.scope.region': 'Werven in {region}',
  'calendar.scope.sites': 'Eén werf',
  'calendar.scope.oneSite': 'Eén werf',
  'calendar.scopeHint':
    'Een vrije dag voor een gewest of één werf markeert alleen shifts die daar gepland zijn. Werknemers zien hem niet op Vandaag en hij telt niet mee in de lonen of het verlof. Een vrije dag voor een gewest geldt alleen voor werven waarvan het gewest ingevuld is.',
  'calendar.siteEntries': 'Alleen voor één werf of gewest',
  'calendar.siteEntriesHint': 'De planning waarschuwt alleen voor shifts op deze werven.',
  'calendar.removeOneFor': '{name} voor {scope} verwijderen, {period}',
  'ical.title': 'Toevoegen uit een agendabestand (.ics)',
  'ical.intro':
    'Een iCalendar-bestand, zoals agenda-apps en websites het exporteren. Zo’n bestand zegt niet welke soort vrije dag een gebeurtenis is: kies de gebeurtenissen en de soort, en kies opnieuw voor een andere soort. Er wordt niets verstuurd voor je toevoegt.',
  'ical.choose': 'iCalendar-bestand',
  'ical.notCalendar': 'Dit is geen iCalendar-bestand.',
  'ical.read': 'Gebeurtenissen in {year}: {n}.',
  'ical.otherYears':
    'Gebeurtenissen in andere jaren: {n}. Kies hierboven een ander jaar om ze te zien.',
  'ical.events': 'Deze gebeurtenissen van {year} toevoegen',
  'ical.known': 'staat al in de kalender',
  'ical.skipped': 'Niet gelezen gebeurtenissen: {n}. Voeg ze met de hand toe als je ze nodig hebt.',
  'ical.noName': 'Gebeurtenis zonder naam',
  'ical.recurring': 'Ze herhaalt zich volgens een regel en het bestand noemt de datums niet.',
  'ical.kind': 'Toevoegen als',
  'ical.add': 'De gekozen gebeurtenissen toevoegen ({n})',
  'calendar.problem.date': 'Een datum is niet leesbaar.',
  'calendar.problem.end-before-start': 'Het einde ligt voor het begin.',
  'calendar.problem.too-long': 'Een vrije dag duurt hoogstens 42 dagen.',
  'calendar.problem.kind': 'De soort is niet public-holiday, rest-day of building-holiday.',
  'calendar.problem.name': 'De naam ontbreekt of is langer dan 80 tekens.',
  'schedule.daysOff': 'Vrije dagen van het bedrijf',
  'schedule.title': 'Jouw planning',
  'schedule.revision': 'Planningsversie {n}, gepubliceerd {time}',
  'schedule.offline': 'offline, laatst geziene planning',
  'schedule.changed': 'De planning is gewijzigd sinds je laatst keek (versie {from}).',
  'schedule.change.added': 'Nieuw',
  'schedule.change.removed': 'Geschrapt',
  'schedule.change.changed': 'Gewijzigd',
  'schedule.none': 'Er is nog geen planning gepubliceerd.',
  'schedule.empty': 'Geen shifts voor jou in de komende twee weken.',
  'schedule.all': 'Alle {n} shiften tonen',
  'schedule.fewer': 'Minder tonen',
  'schedule.today': 'Vandaag',
  'schedule.tomorrow': 'Morgen',
  'settings.photos': 'Fotoruimte',
  'settings.photoUsage': '{used} MB van {budget} MB gebruikt ({percent} %), {count} foto(’s).',
  'settings.photoUsageLabel': 'Gebruikte fotoruimte',
  'settings.photoRetention': 'Foto’s bewaren (dagen)',
  'settings.photoBudget': 'Opslagbudget (MB)',
  'settings.photoHint':
    'Uploads worden geweigerd voor het budget bereikt is. Foto’s van aanvaarde werkbonnen ouder dan de termijn worden ’s nachts verwijderd; foto’s van open werk nooit.',
  'settings.photoSaved': 'Foto-instellingen opgeslagen.',
  'settings.records': 'Bewaartermijnen',
  'settings.recordYears': 'Tijdsregistraties bewaren',
  'settings.recordNotSet': 'Niet ingesteld: alles bewaren',
  'settings.receiptYears': 'Besliste onkostenbonnen bewaren',
  'settings.coordinatorLinkDays':
    'Koppeling van de coördinator van een werf aan een persoon in Flie wissen, dagen na het archiveren van de werf',
  'settings.coordinatorLinkHint':
    'Van 1 tot 365 dagen; 365 tot je het wijzigt. Een langere termijn kan niet. Het bedrijf van de coördinator en de data blijven bij de werf. Wie de persoon wist, wist de koppeling meteen.',
  'settings.receiptHint':
    'Geteld vanaf het jaar van de beslissing, tot 31 december: met zeven jaar blijft een bonnetje dat in 2026 beslist is bewaard tot 31 december 2033. Bonnetjes die op een beslissing wachten, worden nooit verwijderd. Foto’s hebben hun eigen termijn onder Fotoruimte. Afgesloten bestellingen, met hun leveringen en foto’s van leveringsbonnen, en afgehandelde aanvragen volgen dezelfde termijn, geteld vanaf het jaar waarin ze werden afgesloten.',
  'settings.retentionLaw':
    'Belgische fiscale en boekhoudkundige teksten bewaren facturen, contracten, leverings- en betalingsstukken en andere verantwoordingsstukken zeven jaar, geteld tot het einde van een jaar: een stuk van 2026 tot minstens 31 december 2033. Stukken over het oprichten, kopen of duurzaam verbouwen van een gebouw dat je bedrijf gebruikt en waarop je btw hebt afgetrokken, worden vijftien jaar bewaard, of vijfentwintig als het met btw verhuurd wordt, geteld vanaf 1 januari na het stuk, of vanaf 1 januari van het jaar waarin het gebouw in gebruik werd genomen als dat later is. Flie weet niet welke van zijn gegevens zulke stukken zijn. Vraag het je boekhouder en bewaar die stukken in je eigen boekhouding voor Flie ze verwijdert. Dit is een lezing van de teksten, geen juridisch advies.',
  'settings.receiptReference':
    'Flie bewaart een werkkopie van een bonnetje. Het is niet je factuurarchief: bewaar het papier of het origineel zoals voorheen bij je boekhouding. Valt je boekjaar niet samen met het kalenderjaar, kies dan acht jaar. Bonnetjes voor zo’n gebouw moeten soms vijftien of vijfentwintig jaar bewaard worden; geef die aan je boekhouder voor Flie ze verwijdert.',
  'settings.recordYearsOption': '{years} jaar',
  'settings.recordUnsetHint':
    'Behalve onkostenbonnen en de koppeling van een werfcoördinator aan een persoon wordt er niets verwijderd tot je een termijn kiest. Kies elke termijn op basis van je wettelijke plichten en eigen noden; gegevens worden elke nacht verwijderd zodra hun hele termijn voorbij is.',
  'settings.recordHint':
    'Goedgekeurde weken die langer geleden eindigden, worden verwijderd met hun correcties en goedkeuringen. Een week die niet is goedgekeurd, wordt nooit verwijderd. Kies dit op basis van je wettelijke plicht om arbeidstijd te bewaren. Sociale documenten bewaar je vijf jaar (koninklijk besluit van 8 augustus 1980, art. 25), afwijkingen van deeltijdse roosters vijf jaar en tot vier maanden (wet van 22 december 1989, art. 167): zes jaar dekt beide. Vraag je sociaal secretariaat welke gegevens meetellen.',
  'settings.planYears': 'Vroegere planning bewaren',
  'settings.planHint':
    'Diensten en afwezigheden van langer geleden, en oudere gepubliceerde planningen. De twee nieuwste planningen blijven altijd bewaard.',
  'settings.workOrderYears': 'Aanvaarde werkbonnen bewaren',
  'settings.workOrderHint':
    "Aanvaarde werkbonnen die langer geleden voor het laatst wijzigden, met hun foto's en geschiedenis. Openstaand werk wordt nooit verwijderd.",
  'settings.endedRecordYears':
    'Beëindigde toewijzingen, gearchiveerde werven en vroegere werkers bewaren',
  'settings.endedRecordHint':
    'Gerekend vanaf het einde van een tewerkstelling of toewijzing, het archiveren van een werf of project, of het deactiveren van een werker zonder aanmelding of een klant. Elk verdwijnt pas als geen bewaarde uren, planning of werkopdracht er nog naar verwijzen. Klantbezoeken verdwijnen met hun gearchiveerde werf. Zijn er werkers opgeleid voor gevaarlijke goederen op de weg, bewaar die opleidingsgeschiedenis dan minstens vijf jaar (koninklijk besluit van 28 juni 2009, art. 16).',
  'settings.auditYears': 'Auditgeschiedenis bewaren',
  'settings.auditHint':
    'Oudere aanmeldingen en geschiedenis over gegevens die niet meer bestaan. Geschiedenis over gegevens die nog bewaard worden, blijft.',
  'settings.recordSaved': 'Bewaartermijnen opgeslagen.',
  'error.last-admin': 'Het bedrijf heeft minstens één actieve beheerder nodig.',
  'error.self-deactivation': 'Je kunt je eigen account niet deactiveren.',
  'error.self-demotion':
    'Je kunt je eigen beheerdersrol niet verwijderen. Vraag het aan een andere beheerder.',
  'error.invalid-transition':
    'Je status is gewijzigd, bijvoorbeeld op een ander toestel. De nieuwste status wordt getoond.',
  'error.timeline-changed':
    'Je status is gewijzigd, bijvoorbeeld op een ander toestel. De nieuwste status wordt getoond.',
  'error.out-of-order':
    'Dit ligt vóór je laatst geregistreerde actie. Vraag je ploegleider om het te corrigeren.',
  'error.in-the-future':
    'De klok van dit toestel loopt voor. Stel datum en tijd van je telefoon in en probeer opnieuw.',
  'error.too-old':
    'Dit is te lang geleden om zelf te registreren. Vraag je ploegleider om het te corrigeren.',
  'error.not-engaged': 'Je hebt vandaag geen actieve tewerkstelling. Vraag het aan je beheerder.',
  'error.no-worker': 'Je account is niet gekoppeld aan een medewerker. Vraag het aan je beheerder.',
  'error.mutation-reused':
    'Deze actie is al met andere gegevens geregistreerd. Vernieuw en probeer opnieuw.',
  'error.already-linked': 'Voor dit werk is al een werf gekozen.',
  'error.not-a-start': 'Een werf kan alleen bij een start worden gekozen.',
  'error.open-session': 'Er loopt nog werk. Stop het voor je goedkeurt.',
  'error.site-pending':
    'Voor sommig werk is nog geen werf gekozen. Kies de werf voor je goedkeurt.',
  'error.stale-revision':
    'De uren zijn gewijzigd terwijl je keek. De nieuwste cijfers worden getoond; controleer ze en keur opnieuw goed.',
  'error.self-approval': 'Je kunt je eigen uren niet goedkeuren.',
  'error.already-approved': 'Deze week is al goedgekeurd.',
  'error.nothing-to-approve': 'Er is geen tijd om goed te keuren of in te dienen.',
  'error.not-approved': 'Deze week is niet goedgekeurd.',
  'error.self-correction': 'Je kunt je eigen uren niet corrigeren.',
  'error.week-approved': 'Deze week is goedgekeurd. Heropen ze voor je corrigeert.',
  'error.inconsistent-timeline':
    'Dan klopt de dag niet meer, bijvoorbeeld een stop zonder start. Controleer de volgorde.',
  'error.already-voided': 'Deze registratie telt al niet meer mee.',
  'error.no-engagement': 'Deze medewerker heeft geen tewerkstelling voor die data.',
  'error.overlapping-assignment':
    'Deze medewerker is al voor een deel van die periode aan deze werf toegewezen.',
  'error.overlapping-engagement':
    'Deze medewerker heeft al een tewerkstelling op een deel van die data.',
  'error.site-archived': 'Deze werf is gearchiveerd.',
  'error.project-archived': 'Dit project is gearchiveerd.',
  'error.worker-inactive': 'Deze medewerker is inactief.',
  'error.user-already-linked': 'Dat gebruikersaccount is al aan een andere medewerker gekoppeld.',
  'error.already-ended': 'Dit eindigt al op of vóór die datum.',
  'error.end-before-start': 'De einddatum ligt vóór de startdatum.',
  'error.self-acceptance': 'Je kunt je eigen werk niet aanvaarden of terugsturen.',
  'error.not-editable': 'Het werk is gestart, dus dit kan niet meer gewijzigd worden.',
  'error.not-assigned-to-site':
    'Deze werknemer is op de geplande datum niet aan de werf toegewezen.',
  'error.not-in-progress': 'Foto’s kunnen alleen toegevoegd worden terwijl het werk bezig is.',
  'error.too-many-photos': 'Deze werkbon heeft al het maximale aantal foto’s.',
  'error.overlapping-shift': 'Dit overlapt met een andere shift of afwezigheid van deze werknemer.',
  'error.worker-absent': 'De werknemer is op dat moment afwezig.',
  'error.storage-budget':
    'De fotoruimte van het bedrijf is vol. Vraag een beheerder het budget te verhogen of foto’s korter te bewaren.',
  'history.title': 'Goedkeuringsgeschiedenis',
  'history.approval': 'Goedkeuring {n}: {total}',
  'history.approvedBy': 'Goedgekeurd door {name}, {time}',
  'history.reopenedBy': 'Heropend door {name}, {time}: {reason}',
  'history.download': 'Downloaden',
  'history.downloadLabel': 'Goedkeuring {n} downloaden als CSV',
  'history.none': 'Nog niet goedgekeurd.',
  'workers.exportData': 'Gegevens exporteren',
  'workers.exportDataFor': 'Alle persoonsgegevens van {name} exporteren',
  'workers.erase': 'Wissen',
  'workers.eraseFor': '{name} wissen',
  'workers.eraseExplain':
    'De naam wordt overal een neutraal label, en de aanmelding, sessies, afwezigheden, foto’s en regels in het ongevallenlogboek worden verwijderd. Goedgekeurde weken blijven onder het label tot de bewaartermijn voor tijdsregistraties ze verwijdert. Dit kan niet ongedaan worden: exporteer eerst de gegevens als je ze nodig hebt.',
  'workers.eraseConfirmLabel': 'Typ {name} om te bevestigen',
  'workers.eraseConfirm': 'Definitief wissen',
  'workers.erased': 'Gewist',
  'workers.eraseDone': 'Gewist. Het record heet nu {label}.',
  'ninePoints.title': 'Zelfstandige in je ploeg: de negen punten',
  'ninePoints.link': 'Zelfstandige? De negen punten',
  'ninePoints.linkFor': 'Zelfstandige? De negen punten voor {name}',
  'ninePoints.notFound':
    'Deze pagina is alleen voor iemand die bij een ander bedrijf geregistreerd staat, niet voor werknemers van jezelf of van een uitzendkantoor.',
  'ninePoints.intro':
    'In de bouw vermoedt de wet een arbeidsovereenkomst zodra minstens vijf van negen punten vervuld zijn. Beantwoord ze samen met de persoon, en pas daarna de samenwerking aan of vraag raad aan je adviseur.',
  'ninePoints.notStored':
    'Flie bewaart de antwoorden niet. Ze verdwijnen als je deze pagina verlaat, dus druk het blad eerst af.',
  'ninePoints.first': 'Eerst vier vragen',
  'ninePoints.through': 'Hoe werkt deze persoon voor {company}?',
  'ninePoints.through.self': 'Als zelfstandige, in eigen naam',
  'ninePoints.through.company': 'Als zelfstandige, via een eigen vennootschap',
  'ninePoints.through.employee': 'Als werknemer van dat bedrijf',
  'ninePoints.first.ownEmployee': 'Is de persoon ook je werknemer, voor gelijkaardig werk?',
  'ninePoints.first.family':
    'Is de persoon bloed- of aanverwant tot de derde graad, of wettelijk samenwonend, met jou of met wie meer dan de helft van de aandelen heeft?',
  'ninePoints.first.sector':
    'Gaat het om werk aan een gebouw of aan grond dat onder paritair comité 124, 126, 111 of 149.01 valt?',
  'ninePoints.start': 'Samenwerking sinds',
  'ninePoints.startHint':
    'Overgenomen uit Flie. Pas dit aan als jullie vroeger begonnen samen te werken.',
  'ninePoints.points': 'De negen punten',
  'ninePoints.pointsHint':
    '‘Ja’ wijst altijd naar een arbeidsovereenkomst. Punten a, b en c worden twee keer gevraagd, omdat de officiële commissie ze op beide manieren gelezen heeft. Kies liever ‘niet bekend’ dan te gokken.',
  'ninePoints.answer.yes': 'ja',
  'ninePoints.answer.no': 'nee',
  'ninePoints.answer.unknown': 'niet bekend',
  'ninePoints.q.aCompany':
    'In jouw bedrijf: draagt de persoon geen financieel of economisch risico, bijvoorbeeld geen substantiële eigen investering of geen deelname in winst en verlies?',
  'ninePoints.q.aPerson':
    'In de eigen zaak van de persoon: draagt die geen zulk risico, bijvoorbeeld geen aansprakelijkheid voor het geleverde werk?',
  'ninePoints.q.bCompany':
    'In jouw bedrijf: heeft de persoon geen beslissingsmacht over de financiële middelen?',
  'ninePoints.q.bPerson':
    'In de eigen zaak van de persoon: heeft die geen beslissingsmacht over de financiële middelen?',
  'ninePoints.q.cCompany':
    'In jouw bedrijf: heeft de persoon geen beslissingsmacht over aankopen en prijzen, of geen vrijheid om klanten te zoeken en contracten te sluiten?',
  'ninePoints.q.cPerson':
    'In de eigen zaak van de persoon: heeft die geen beslissingsmacht over aankopen en prijzen, of geen vrijheid om klanten te zoeken en contracten te sluiten?',
  'ninePoints.q.d':
    'Is een vaste vergoeding gegarandeerd, los van de resultaten of de omvang van het werk? Vaste voorschotten voor materiaal tellen niet mee.',
  'ninePoints.q.e':
    'Kan de persoon voor dit werk geen personeel aanwerven of zich niet laten vervangen?',
  'ninePoints.q.f':
    'Treedt de persoon niet naar buiten als onderneming, bijvoorbeeld zonder logo, belettering op een bestelwagen of reclame?',
  'ninePoints.q.gFact': 'Komt de helft of meer van de opdrachten van de persoon van jou?',
  'ninePoints.q.gFreedom': 'Mag de persoon niet vrij voor anderen werken?',
  'ninePoints.q.h':
    'Werkt de persoon met voertuigen, materieel of gereedschap die niet van hem of haar zijn en ook niet gehuurd, of in zo’n opslag- of werkplaats?',
  'ninePoints.q.i': 'Werkt de persoon niet onafhankelijk van je ploegen?',
  'ninePoints.rentedLegend':
    'Vink aan wat de persoon van je huurt. De rest staat op het blad als uitgeleend.',
  'ninePoints.sheet': 'De negen punten van het koninklijk besluit van 7 juni 2013',
  'ninePoints.filledIn': 'Ingevuld op {date}',
  'ninePoints.notTheQuestion': 'De negen punten zijn hier niet de vraag.',
  'ninePoints.reason.employee':
    'Deze persoon is werknemer van een ander bedrijf, dus er is geen blad om in te vullen. Voor het uitlenen van werknemers gelden andere regels: vraag raad aan je adviseur.',
  'ninePoints.reason.ownEmployee':
    'Gelijkaardig bijkomend werk voor dezelfde werkgever geldt als werk onder een arbeidsovereenkomst, en tegenbewijs is niet mogelijk (Arbeidsovereenkomstenwet, art. 5bis).',
  'ninePoints.reason.family':
    'Het vermoeden geldt niet voor familie (Programmawet (I) van 27 december 2006, art. 337/1, § 3). De algemene criteria blijven gelden: wat is afgesproken, de vrijheid om de tijd en het werk te organiseren, en of je controle hebt zoals een werkgever (art. 333).',
  'ninePoints.reason.sector':
    'Deze negen punten gelden alleen voor werk aan gebouwen en grond onder die vier paritaire comités. Voor ander werk aan gebouwen en grond staan negen algemene punten in de Programmawet (I) van 27 december 2006 (art. 337/2); voor de rest tellen de algemene criteria (art. 333). Vraag raad aan je adviseur.',
  'ninePoints.firstOpen':
    'Niet alle vier de eerste vragen zijn beantwoord. Misschien gelden de negen punten niet.',
  'ninePoints.throughCompany':
    'Tussen twee vennootschappen is er in principe geen arbeidsovereenkomst, maar de commissie kijkt door de vennootschap heen als het eigenlijk om het werk van deze ene persoon gaat. Een eenpersoonsvennootschap beschermt niet.',
  'ninePoints.point': 'Punt',
  'ninePoints.answer': 'Antwoord',
  'ninePoints.count': 'De telling',
  'ninePoints.readCompany': 'a, b en c voor jouw bedrijf',
  'ninePoints.readPerson': 'a, b en c voor de eigen zaak',
  'ninePoints.read.gFact': 'g als aandeel van de opdrachten',
  'ninePoints.read.gFreedom': 'g als vrijheid om voor anderen te werken',
  'ninePoints.counted': 'ja {yes}, nee {no}, niet bekend {open}.',
  'ninePoints.presumption.employment': 'Vijf of meer ja: de wet vermoedt een arbeidsovereenkomst.',
  'ninePoints.presumption.selfEmployed':
    'Vijf of meer nee: de wet vermoedt een zelfstandigenovereenkomst.',
  'ninePoints.presumption.neither':
    'Minder dan vijf aan elke kant: geen van beide vermoedens is aangetoond.',
  'ninePoints.differs':
    'De leeswijzen geven een verschillend resultaat. Welke een rechter volgt, is niet bekend.',
  'ninePoints.rebut':
    'Elk vermoeden kan weerlegd worden door hoe er echt gewerkt wordt. Deze telling is geen vaststelling.',
  'ninePoints.facts': 'Wat Flie weet bij punten g, h en i',
  'ninePoints.factDays': 'g) Dagen bij jou gepland van {from} tot en met {to}: {count}.',
  'ninePoints.factDaysLimit': 'Flie kent het andere werk van de persoon niet.',
  'ninePoints.factLent': 'h) Door jou uitgeleend: {name}.',
  'ninePoints.factRented': 'h) Van jou gehuurd: {name}.',
  'ninePoints.factNothingLent':
    'h) Flie kent geen voertuig of materiaal van jou bij deze persoon in die periode.',
  'ninePoints.factItemsOff':
    'h) De lijst met uitgereikt materiaal staat uit, dus Flie keek alleen naar voertuigen.',
  'ninePoints.factCrew':
    'i) Dagen gepland op dezelfde werf als je eigen werknemers: {count} van {total}.',
  'ninePoints.unread': 'Kon niet gelezen worden: {parts}.',
  'ninePoints.commission': 'Vraag aan de officiële commissie',
  'ninePoints.commissionUntil': 'Commissie: tot en met {date}.',
  'ninePoints.commissionPassed': 'Commissie: het jaar na de start eindigde op {date}.',
  'ninePoints.commissionText':
    'Jij of de persoon kan de commissie voor de arbeidsrelaties iets vragen vóór de start, binnen een jaar erna, of binnen een jaar na een nieuw element dat reden geeft om opnieuw te kijken. De wet zegt niet hoe de laatste dag geteld wordt, dus toont Flie de vroegste. Het kan niet zolang een onderzoek loopt, of zodra de zaak bij een arbeidsrechtbank ligt.',
  'ninePoints.inspector': 'Een inspecteur mag dit blad opvragen, ook op papier.',
  'ninePoints.source':
    'Programmawet (I) van 27 december 2006, art. 333 tot 338, en koninklijk besluit van 7 juni 2013. Geen juridisch advies; geen jurist heeft dit blad nagekeken.',
  'leaving.title': 'Als een werknemer vertrekt',
  'leaving.link': 'Vertrek: data en open punten',
  'leaving.linkFor': 'Vertrek: data en open punten voor {name}',
  'leaving.period': 'in dienst van {from} tot en met {to}',
  'leaving.notFound': 'Dit is geen beëindigde tewerkstelling van je eigen bedrijf.',
  'leaving.dates': 'Documenten en data',
  'leaving.c4':
    'Werkloosheidsbewijs (C4): uiterlijk op de laatste arbeidsdag, {date} als dat de laatste gewerkte dag is. Vermeld er ook de inhaalrustdagen op die nog open staan voor werk op een rustdag van de sector (cao 172954, art. 4; vanaf 2027 cao 200903, art. 8).',
  'leaving.employment':
    'Getuigschrift van tewerkstelling: bij het einde van de overeenkomst, {date}.',
  'leaving.dimona': 'Dimona uit dienst: uiterlijk op {date}, de eerste werkdag na het einde.',
  'leaving.wage': 'Loon dat nog verschuldigd is: uiterlijk op de eerste betaaldag na het einde.',
  'leaving.wage124':
    'In PC 124, na ontslag met opzegging: binnen vier dagen na het einde van de opzeggingstermijn. Of dat werkdagen zijn, staat er niet bij.',
  'leaving.account':
    'Afschrift van de individuele rekening: uiterlijk op {date}, twee maanden na het einde van het kwartaal.',
  'leaving.holidays': 'Feestdagen na het einde die misschien nog betaald moeten worden:',
  'leaving.holiday124': 'enkel PC 124, binnen zestig dagen',
  'leaving.holidaysIf':
    'Er is niets verschuldigd als de werknemer zonder dringende reden vertrok of om een dringende reden ontslagen werd, en nooit nadat de werknemer bij een nieuwe werkgever begint.',
  'leaving.datesHint':
    'Flie telt werkdagen van maandag tot en met vrijdag, zonder feestdagen. Misschien maakt je sociaal secretariaat de C4 en de Dimona al: vraag ernaar tegen deze data.',
  'leaving.open': 'Nog open in Flie',
  'leaving.nothing': 'Niets gevonden.',
  'leaving.shifts': 'Diensten gepland na de laatste dag: {days}.',
  'leaving.absences': 'Afwezigheden gepland na de laatste dag: {days}.',
  'leaving.weeks': 'Weken met uren die niet goedgekeurd zijn, beginnend op: {days}.',
  'leaving.rest': 'Inhaalrust nog niet gegeven, voor werk op: {days}.',
  'leaving.notGiven':
    'Goedgekeurde weken die niet gemarkeerd zijn als gegeven aan de loonadministratie, beginnend op: {days}.',
  'leaving.givenPart': 'weken gegeven aan de loonadministratie',
  'leaving.restPart': 'inhaalrust',
  'leaving.vehicle': 'Voertuig nog toegewezen: {vehicle}.',
  'leaving.login': 'De werknemer kan nog aanmelden.',
  'leaving.unread': 'Kon niet gelezen worden: {parts}.',
  'leaving.openHint':
    'Flie kijkt naar de planning van de twee maanden na de laatste dag, naar de laatste zes weken met uren, en naar inhaalrust voor werk in de laatste zes weken. Weken die niet aan de loonadministratie gegeven zijn, staan er pas vanaf de eerste week die je bedrijf bij Loonexport markeerde.',
  'leaving.printFacts': 'Deze pagina afdrukken',
  'leaving.certificate': 'Getuigschrift van tewerkstelling',
  'leaving.certificateHint':
    'Een ontwerp om na te kijken en te ondertekenen. De wet laat enkel de begindatum, de einddatum en de aard van het werk toe, tenzij de werknemer meer vraagt. Flie bewaart niet wat je hier typt.',
  'leaving.work': 'Aard van het werk',
  'leaving.printCertificate': 'Getuigschrift afdrukken',
  'leaving.certificateText':
    '{company} verklaart dat {worker} in dienst was van {from} tot en met {to}.',
  'leaving.signature': 'Datum en handtekening van de werkgever:',
  'leaving.source':
    'Koninklijk besluit van 25 november 1991, art. 137; koninklijk besluit van 5 november 2002, art. 9; wet van 3 juli 1978, art. 21; wet van 12 april 1965, art. 11; koninklijk besluit van 8 augustus 1980, art. 21; koninklijk besluit van 18 april 1974, art. 14; overeenkomst PC 124 van 10 april 2008. Flie verstuurt niets en berekent geen loon. Niet gevalideerd door een specialist.',
  'workers.welcome': 'Onthaal',
  'workers.welcomeFor': 'Onthaal van {name}',
  'workers.welcomeHint':
    'Voor een nieuwe werknemer, ook wie vandaag of morgen niet gepland is. De onthaaldag is hoogstens 31 dagen geleden. Alleen advies: voor wie langer geleden begon, vraagt Flie niets.',
  'workers.welcomeSaved': 'Bewaard.',
  'workers.category': 'Arbeider',
  'workers.categoryFor': 'Arbeider: {name}',
  'workers.category.unknown': 'Niet ingevuld',
  'workers.category.manual': 'Arbeider (vooral handarbeid)',
  'workers.category.other': 'Ander personeel',
  'workers.categoryHint':
    'Arbeider of niet, per tewerkstelling: de PC 124-opmerkingen (tellingen van besluit 213, de veiligheidsopfrissing, economische werkloosheid) verschijnen voor een arbeider wanneer het bedrijf paritair comité 124 heeft ingevuld, zeggen "als deze werknemer onder PC 124 valt" zolang een van beide niet is ingevuld, en verschijnen niet voor ander personeel. Gegevens van uw bedrijf; Flie controleert ze niet, blokkeert niets en de werknemer ziet ze niet.',
  'workers.categorySaved': 'Ingevuld voor {name}.',
  'workers.eraseBlocked': 'Deze persoon kan nog niet gewist worden:',
  'workers.eraseMismatch': 'De getypte naam klopt niet.',
  'erase.blocker.active-member': 'Het account is nog actief. Deactiveer het eerst bij Mensen.',
  'erase.blocker.live-session': 'Deze persoon is nog aangemeld op een toestel.',
  'erase.blocker.active-engagement': 'De tewerkstelling is niet beëindigd.',
  'erase.blocker.active-assignment': 'Een werfopdracht is niet beëindigd.',
  'erase.blocker.future-shift': 'Er zijn shiften gepland vanaf vandaag.',
  'erase.blocker.open-work-order':
    'Een werkbon voor deze persoon, of met haar foto’s, is nog niet aanvaard.',
  'erase.blocker.unapproved-week': 'Een week met tijd van deze persoon is niet goedgekeurd.',
  'persona.title': 'Kies wie je bent',
  'persona.intro': 'Iedereen bij {company} is verzonnen. Wissel op elk moment via de banner.',
  'persona.filter': 'Rol',
  'persona.search': 'Zoek op naam',
  'persona.none': 'Niemand gevonden.',
  'persona.back': 'Doorgaan als {name}',
  'persona.signOut': 'Afmelden bij de demo',
  'persona.changed':
    'Een ander tabblad koos intussen iemand anders. Controleer de huidige persoon en kies opnieuw.',
  'persona.pending':
    '{count} wijziging(en) als {name} zijn nog niet verzonden. Verstuur ze voor je wisselt, of verwijder ze: ze worden nooit als iemand anders verzonden.',
  'persona.sendNow': 'Nu versturen',
  'persona.discard': 'Verwijderen',
  'persona.discardConfirm':
    '{count} niet-verzonden wijziging(en) verwijderen? Dit kan niet ongedaan worden.',
  'account.actingAs': 'Je handelt als {name}',
  'absence.title': 'Verlof',
  'absence.intro':
    'Vraag vakantie of ander verlof aan. Een beheerder antwoordt; goedgekeurde dagen komen in de planning.',
  'absence.none': 'Je hebt nog geen verlof aangevraagd.',
  'absence.ask': 'Verlof aanvragen',
  'absence.category': 'Reden',
  'absence.category.holiday': 'Vakantie',
  'absence.category.compensatory-rest': 'Inhaalrustdag',
  'absence.category.unpaid-leave': 'Onbetaald verlof',
  'absence.category.family-event': 'Familiale gebeurtenis',
  'absence.category.training': 'Opleiding',
  'absence.category.other-leave': 'Ander verlof',
  'absence.noSickness':
    'Ziek? Volg de gewone procedure van je werkgever: Flie registreert geen ziekte.',
  'absence.from': 'Eerste dag',
  'absence.to': 'Laatste dag',
  'absence.length': 'Hoe lang',
  'absence.wholeDays': 'Hele dagen',
  'absence.partDay': 'Deel van elke dag',
  'absence.startsAt': 'Van',
  'absence.endsAt': 'Tot',
  'absence.send': 'Aanvraag versturen',
  'absence.sent': 'Aanvraag verstuurd. Een beheerder zal antwoorden.',
  'absence.tooLong': 'Kies een laatste dag op of na de eerste dag, in totaal hoogstens 31 dagen.',
  'absence.inThePast': 'Verlof kan vanaf vandaag aangevraagd worden.',
  'absence.tooFarAhead': 'Dat is te ver vooruit. Vraag het opnieuw aan dichter bij de datum.',
  'absence.nonexistentTime':
    'Dat uur bestaat niet op die dag, omdat de klok vooruit gaat. Kies een ander uur.',
  'absence.offline':
    'Verlof aanvragen of annuleren vraagt een verbinding. Niets blijft op deze telefoon bewaard om later te versturen.',
  'absence.state.pending': 'Wacht op antwoord',
  'absence.state.approved': 'Goedgekeurd',
  'absence.state.refused': 'Geweigerd',
  'absence.state.cancelled': 'Geannuleerd',
  'absence.cancel': 'Aanvraag annuleren',
  'absence.cancelFor': 'De aanvraag voor {dates} annuleren',
  'absence.cancelled': 'Aanvraag geannuleerd.',
  'absence.wholeDayCount': '{n} hele dag(en)',
  'absence.hours': '{hours} u',
  'absence.reason.staffing': 'Te weinig mensen',
  'absence.reason.schedule-conflict': 'Botst met de planning',
  'absence.reason.short-notice': 'Te laat gevraagd',
  'absence.reason.worker-asked': 'Op vraag van de werknemer',
  'absence.reason.entered-in-error': 'Per vergissing ingevoerd',
  'absence.reason.other': 'Andere reden',
  'absence.notHolidayDays':
    'Feestdagen, de dagen die ze vervangen, de rustdagen van de sector, zondagen en je gewone inactiviteitsdagen binnen de periode tellen niet als vakantiedagen, al mag per schijf van zes vakantiedagen één gewone inactiviteitsdag toch als vakantiedag tellen, tenzij het paritair comité anders beslist (koninklijk besluit van 30 maart 1967, art. 68). Flie telt geen vakantiedagen; dat doen het bedrijf en zijn sociaal secretariaat.',
  'absence.namedDays':
    'In de bedrijfskalender binnen deze periode, niet geteld als vakantiedagen: {days}.',
  'absence.namedDay.public-holiday': '{date}: {name} (feestdag)',
  'absence.namedDay.rest-day': '{date}: {name} (collectieve rustdag)',
  'absence.halfDays':
    'Vakantie wordt in hele dagen genomen, behalve een halve dag samen met een halve gewone inactiviteitsdag of een halve dag aanvullende vakantie, en drie dagen van de vierde week die je in halve dagen mag vragen, wat het bedrijf mag weigeren als het de werking stoort (koninklijk besluit van 30 maart 1967, art. 64, 6°). De tekst kent alleen halve dagen. Flie kan niet zien of een van deze uitzonderingen voor deze aanvraag geldt.',
  'absence.illnessDuringHoliday':
    'Een ziektedag tijdens een vakantie is geen vakantiedag. Meld het meteen aan het kantoor en bezorg een medisch attest, met het adres waar je verblijft als je niet thuis bent, zoals het arbeidsreglement van het bedrijf beschrijft. Flie registreert niets over ziekte.',
  'absenceReview.title': 'Verlofaanvragen',
  'absenceReview.pending': 'Wachten op antwoord',
  'absenceReview.none': 'Er wachten geen aanvragen.',
  'absenceReview.approvedUpcoming': 'Goedgekeurd en nog niet voorbij',
  'absenceReview.conflicts':
    'Overlapt met geplande shifts. Goedkeuren verwijdert ze uit de planning; wil je ze houden, verplaats ze dan eerst in de planning:',
  'absenceReview.partTimeHint':
    'Voor een deeltijdse werknemer verwacht de sociale inspectie dat een afwijking van het werkrooster in het afwijkingsdocument staat, telkens door de werknemer ondertekend, of in een evenwaardig registratiesysteem (SIOD-checklist; het wetsartikel is niet gelezen). Flie levert dat document niet.',
  'absenceReview.constructionCatchUp':
    'Inhaalrust bouw (PC 124: rust op grond van koninklijk besluit nr. 213 of een cao van PC 124 over arbeidsduurvermindering). Laat dit uit voor rust op grond van de Arbeidswet of de Feestdagenwet, of van een andere regeling van arbeidsduurvermindering. Het payrollbestand noemt de soort.',
  'absenceReview.published':
    'Een shift die uit het ontwerp verwijderd is, staat nog in de gepubliceerde planning. Publiceer na het goedkeuren zodat de werknemer ziet dat ze weg is.',
  'absenceReview.refuseReason': 'Reden van weigering (optioneel)',
  'absenceReview.cancelReason': 'Reden van annulering',
  'absenceReview.noReason': 'Geen reden opgegeven',
  'absenceReview.approve': 'Goedkeuren',
  'absenceReview.refuse': 'Weigeren',
  'absenceReview.cancel': 'Goedkeuring annuleren',
  'absenceReview.approveFor': 'De aanvraag van {name} goedkeuren',
  'absenceReview.approveRemove': 'Goedkeuren en de shifts verwijderen',
  'absenceReview.approveRemoveFor':
    'De aanvraag van {name} goedkeuren en de overlappende shifts verwijderen',
  'absenceReview.refuseFor': 'De aanvraag van {name} weigeren',
  'absenceReview.cancelFor': 'De goedgekeurde aanvraag van {name} annuleren',
  'absenceReview.approved': 'Goedgekeurd. De dagen staan nu in de planning.',
  'absenceReview.approvedRemoved':
    'Goedgekeurd. De dagen staan in de planning en de overlappende shifts zijn verwijderd; publiceer de planning zodat de werknemers het zien.',
  'absenceReview.refused': 'Geweigerd.',
  'absenceReview.cancelledDone': 'Goedkeuring geannuleerd. De dagen zijn uit de planning.',
  'absenceReview.namedDays': 'In de bedrijfskalender, niet geteld als vakantiedagen: {days}.',
  'absenceReview.rowTitle': 'Aaneengesloten vakantie, {year}',
  'absenceReview.noWeek':
    'Flie ziet geen goedgekeurde vakantie van 7 kalenderdagen na elkaar in {year} voor: {names}.',
  'absenceReview.noSummer':
    'Flie ziet geen goedgekeurde vakantie van 14 kalenderdagen na elkaar tussen 1 mei en 31 oktober {year} voor: {names}.',
  'absenceReview.rowAll':
    'Flie ziet een goedgekeurde vakantie van 7 kalenderdagen na elkaar in {year}, en een van 14 tussen 1 mei en 31 oktober, voor iedereen in de planning.',
  'absenceReview.rowHint':
    'Een ononderbroken week is in elk geval gewaarborgd; tussen 1 mei en 31 oktober twee weken, of drie voor een werknemer die op het einde van vorig jaar jonger was dan 18, behalve op andersluidend verzoek van de werknemer (koninklijk besluit van 30 maart 1967, art. 64). Flie registreert geen geboortedatum en noemt dus beide lengtes. Een week als 7 kalenderdagen tellen is een keuze van Flie, niet van het besluit: zaterdagen, zondagen en vrije dagen van het bedrijf tussen vakantiedagen onderbreken de reeks niet, het bouwverlof telt als vakantie en delen van dagen tellen niet. Vakantie die buiten Flie is afgesproken, een eigen wens van de werknemer en een werknemer met minder dagen zien er hier hetzelfde uit. Een AI-lezing van de teksten, geen juridisch advies.',
  'absenceReview.yearEnd':
    'De vakantie van het jaar wordt genomen tegen 31 december. Dagen die niet genomen zijn door ziekte, een ongeval, moederschapsrust of een andere oorzaak uit art. 64, 1°/1 moeten binnen 24 maanden na het einde van het vakantiejaar worden genomen.',
  'error.overlapping-request': 'Je hebt al verlof aangevraagd dat met deze dagen overlapt.',
  'error.from-request':
    'Deze afwezigheid komt uit een goedgekeurde aanvraag. Annuleer de aanvraag.',
  'error.already-started': 'Dit verlof is begonnen. Vraag een beheerder om het te wijzigen.',
  'error.absence-over': 'Dit verlof is voorbij en kan niet meer geannuleerd worden.',
  'erase.blocker.active-vehicle-assignment': 'Er is nog een voertuig aan deze persoon toegewezen.',
  'vehicles.title': 'Voertuigen',
  'vehicles.hint':
    'Bedrijfsvoertuigen en wie ermee rijdt. Een voertuig is per dag bij één persoon: om het door te geven, beëindig je hun toewijzing en wijs je de volgende persoon toe vanaf een latere dag.',
  'vehicles.add': 'Voertuig toevoegen',
  'vehicles.label': 'Naam',
  'vehicles.plate': 'Nummerplaat (optioneel)',
  'vehicles.unit': 'Eenheid kilometerteller',
  'vehicles.unitHint': 'De eenheid kan later niet meer veranderen.',
  'vehicles.km': 'Kilometer',
  'vehicles.mi': 'Mijl',
  'vehicles.list': 'Bedrijfsvoertuigen',
  'vehicles.none': 'Nog geen voertuigen.',
  'vehicles.noReading': 'Nog geen ritten',
  'vehicles.lastReading': 'Laatste stand {reading} {unit}',
  'vehicles.archived': 'Gearchiveerd',
  'vehicles.unassigned': 'Aan niemand toegewezen.',
  'vehicles.endFor': 'Gebruik van {vehicle} door {name} beëindigen',
  'vehicles.assignTo': '{vehicle} toewijzen aan',
  'vehicles.chooseWorker': 'Kies een werknemer',
  'vehicles.startsOn': 'Vanaf',
  'vehicles.assign': 'Toewijzen',
  'vehicles.added': 'Voertuig toegevoegd.',
  'vehicles.assigned': 'Voertuig toegewezen.',
  'vehicles.ended': 'Toewijzing beëindigd.',
  'vehicles.archivedDone': 'Voertuig gearchiveerd.',
  'vehicles.restored': 'Voertuig hersteld.',
  'vehicles.error.overlapping':
    'Iemand heeft dit voertuig al op een van die dagen. Beëindig eerst die toewijzing en wijs het dan toe vanaf de volgende dag.',
  'vehicles.error.assigned':
    'Dit voertuig is nog toegewezen. Beëindig de toewijzing voor je het archiveert.',
  'vehicles.error.archived': 'Dit voertuig is gearchiveerd. Herstel het eerst.',
  'vehicles.error.label': 'Geef het voertuig een naam van hoogstens 80 tekens.',
  'vehicles.error.plate': 'Een nummerplaat heeft hoogstens 20 tekens.',
  'trips.title': 'Ritten',
  'trips.scopeAll': 'Alle ritten die in het bedrijf geregistreerd zijn.',
  'trips.scopeSupervisor':
    'Je eigen ritten en die gekoppeld aan een werf waar je die dag toezicht houdt.',
  'trips.scopeOwn': 'Je eigen ritten.',
  'trips.ownCorrections':
    'Je kunt je eigen ritten tot 7 dagen terug verbeteren. Wat je eerst noteerde, blijft zichtbaar.',
  'trips.period': 'Periode',
  'trips.from': 'Van',
  'trips.to': 'Tot',
  'trips.show': 'Tonen',
  'trips.download': 'CSV downloaden',
  'trips.downloaded': 'Het CSV-bestand is op dit toestel gemaakt uit de getoonde ritten.',
  'trips.list': 'Ritten in deze periode',
  'trips.count': '{count} ritten',
  'trips.readings': '{start} tot {end}',
  'trips.recorded': 'Geregistreerd als {start} tot {end}',
  'trips.corrected': 'Gecorrigeerd',
  'trips.correctionBy': 'Gecorrigeerd door {name}: {reason}',
  'trips.correct': 'Standen corrigeren',
  'trips.correctLabel': 'Standen van {vehicle} op {date} corrigeren',
  'trips.startReading': 'Beginstand',
  'trips.endReading': 'Eindstand',
  'trips.reason': 'Reden',
  'trips.saveCorrection': 'Correctie opslaan',
  'trips.correctionSaved': 'Correctie opgeslagen. De geregistreerde standen blijven bewaard.',
  'trips.none': 'Geen ritten in deze periode.',
  'trips.purpose.site': 'Verplaatsing naar werf',
  'trips.purpose.supplies': 'Materiaal',
  'trips.purpose.client': 'Klantbezoek',
  'trips.purpose.other': 'Andere',
  'trips.cardTitle': 'Kilometers',
  'trips.vehicle': 'Voertuig',
  'trips.startReadingUnit': 'Kilometerteller bij vertrek ({unit})',
  'trips.endReadingUnit': 'Kilometerteller bij aankomst ({unit})',
  'trips.distance': 'Afstand: {distance} {unit}',
  'trips.date': 'Datum',
  'trips.purpose': 'Doel',
  'trips.site': 'Werf',
  'trips.inspectionUntil': '{vehicle}: keuringsbewijs geldig tot {date}.',
  'trips.inspectionEnded':
    '{vehicle}: keuringsbewijs geëindigd op {date}. Vraag het aan het kantoor.',
  'trips.open': 'Rit invoeren',
  'trips.record': 'Rit registreren',
  'trips.myTrips': 'Mijn ritten',
  'trips.recordedDone': 'Rit geregistreerd: {distance} {unit}.',
  'trips.reviewLink': 'Ritten en kilometerexport',
  'trips.error.overlapping-trip': 'Deze standen overlappen met een andere rit van dit voertuig.',
  'trips.error.reading-out-of-order':
    'Deze standen passen niet bij de ritten van andere dagen: de kilometerteller kan niet teruglopen.',
  'trips.error.vehicle-not-assigned': 'Dit voertuig is die dag niet aan jou toegewezen.',
  'trips.error.nothing-to-correct': 'De standen zijn niet veranderd.',
  'trips.error.too-many-trips': 'Te veel ritten voor één export. Kies een kortere periode.',
  'trips.error.in-the-future': 'Een rit kan niet voor een latere dag geregistreerd worden.',
  'trips.error.too-old':
    'Ritten kunnen tot 7 dagen terug geregistreerd worden. Een beheerder kan deze rit nog voor je registreren, bij Ritten.',
  'trips.error.not-held': 'Die werknemer had dit voertuig niet op die dag.',
  'trips.missedTitle': 'Een gemiste rit registreren',
  'trips.missedIntro':
    'Voor een rit die een werknemer niet op tijd kon registreren. Jij blijft bewaard als wie hem registreerde, met je reden.',
  'trips.worker': 'Werknemer',
  'trips.missedReason': 'Waarom hij nu geregistreerd wordt',
  'trips.missedSaved': 'Rit geregistreerd voor {name}.',
  'trips.recordedLate': 'Later geregistreerd door een beheerder: {reason}',
  'trips.error.office-trip':
    'Het kantoor heeft deze rit geregistreerd of verbeterd. Vraag een beheerder om ze te wijzigen.',
  'trips.error.no-worker': 'Je account is niet aan een werknemer gekoppeld.',
  'trips.error.before-start': 'De eindstand is lager dan de beginstand.',
  'trips.error.too-long': 'Meer dan 2.000 in één rit. Controleer de standen.',
  'trips.error.not-assigned-to-site': 'Je bent die dag niet aan die werf toegewezen.',
  'trips.error.reason': 'Geef een reden van minstens 3 tekens.',
  'trips.error.range': 'Kies een periode van hoogstens een jaar.',
  'payroll.title': 'Loonexport',
  'payroll.open': 'Loonexport',
  'payroll.intro':
    'Goedgekeurde uren en goedgekeurd verlof van een week, als regels met de codes van je loonverwerker. Het bestand wordt op dit toestel gemaakt en met de goedgekeurde cijfers vergeleken voor je het kunt downloaden.',
  'payroll.exportTitle': 'Deze week exporteren',
  'payroll.versionChoice': 'Versie van de koppeling',
  'payroll.versionInForce': 'De versie die deze week geldt',
  'payroll.versionOption': 'Versie {version}, vanaf {date}',
  'payroll.inForce': 'Koppeling versie {version} ({format}), geldig vanaf {date}.',
  'payroll.noMapping':
    'Voor deze week geldt geen loonkoppeling, dus het bestand heeft geen codes. Je kunt het toch downloaden en de codes in je loonsoftware invullen, of hieronder een versie bewaren.',
  'payroll.heldBack': 'Niet in het bestand omdat hun uren nog niet goedgekeurd zijn: {names}.',
  'payroll.missing':
    'Deze soorten uren hebben geen code in koppeling versie {version}: {kinds}. Hun lijnen staan in het bestand met een lege code; vul die in je loonsoftware in.',
  'payroll.nothing': 'Niets goedgekeurd om deze week te exporteren.',
  'payroll.reconciliation': 'Controle',
  'payroll.person': 'Persoon',
  'payroll.kind': 'Soort',
  'payroll.approved': 'Goedgekeurd',
  'payroll.inFile': 'In het bestand',
  'payroll.difference': 'Verschil',
  'payroll.rowMatches': 'klopt',
  'payroll.matches': 'Het bestand klopt tot op de minuut met de goedgekeurde uren en het verlof.',
  'payroll.differs':
    'Totalen die verschillen van de goedgekeurde cijfers: {count}. Het bestand kan nog niet gedownload worden. Laad de pagina opnieuw; verschilt een totaal nog, open dan de week in Uren en bekijk de vetgedrukte rijen.',
  'payroll.download': 'Loonbestand downloaden',
  'payroll.downloadHint':
    'Eén regel per persoon, dag en soort uren, in exacte uren en minuten, met de versie van de koppeling op elke regel. Bij gewerkte uren geven de laatste kolommen de minuten boven 8 en 9 uur per dag, de minuten na 40 uur in de week, of het een zaterdag, een zondag of een feestdag uit je kalender is, en de minuten gewerkt tussen 20 en 22 uur en tussen 22 en 6 uur. Werk na middernacht telt op de dag waarop het begon. De nachtminuten zijn leeg voor weken die zijn goedgekeurd voordat Flie ze bijhield. Het zijn feiten: of het overuren zijn of recht geven op een toeslag, beslist je loonadministratie.',
  'payroll.daysOffHint':
    'Een dag van een goedgekeurde vakantie die de bedrijfskalender als feestdag aanduidt, krijgt een feestdaglijn, en een collectieve rustdag krijgt een rustdaglijn voor een werknemer die als arbeider van een PC 124-werkgever is aangeduid, met dezelfde minuten; de kolom day_off noemt de dag. Een dag bouwverlof blijft een vakantielijn. De minuten zijn de aangevraagde tijd, geen getelde vakantiedagen.',
  'payroll.restDaysKept':
    'Collectieve rustdagen in de goedgekeurde vakantie van een werknemer die niet als arbeider van een PC 124-werkgever is aangeduid, blijven vakantielijnen, genoemd in de kolom day_off, zodat je sociaal secretariaat kan beslissen: {days}.',
  'payroll.monthTitle': 'Hele maand',
  'payroll.monthField': 'Maand',
  'payroll.monthDownload': 'Het bestand voor de maand downloaden',
  'payroll.monthHint':
    'Op dit toestel gemaakt uit elke week van de maand, elke week nagekeken zoals hierboven. Een week die doorloopt in de vorige of volgende maand wordt aan de rand van de maand afgeknipt.',
  'payroll.monthNotReady':
    'Nog niet klaar: de weken vanaf {weeks}. Open elk van die weken hierboven om te zien wat ontbreekt.',
  'payroll.monthEmpty': 'Nog geen goedgekeurde uren of verlof in deze maand.',
  'payroll.monthWithoutCode':
    'Regels zonder code, in de weken vanaf {weeks}, hebben een lege code: vul die in je loonprogramma in.',
  'payroll.monthReady': 'Bestand gemaakt met {n} regels.',
  'payroll.periodTitle': 'Betaalperiode',
  'payroll.periodPresets': 'Snelle keuzes',
  'payroll.periodFirst': '1 tot 15 van de maand',
  'payroll.periodSecond': '16 tot het einde van de maand',
  'payroll.periodFrom': 'Eerste dag van de periode',
  'payroll.periodTo': 'Laatste dag van de periode',
  'payroll.periodRange': 'Van {from} tot {to}: {n} dagen.',
  'payroll.periodInvalid': 'Kies een eerste dag en een laatste dag op of na die dag.',
  'payroll.periodGap':
    'Deze periode is langer dan {max} dagen; het bestand wordt toch gemaakt. Betalingen aan werknemers die geen bedienden zijn, liggen hoogstens zestien dagen uit elkaar (wet van 12 april 1965, art. 9). Een voorschot met een maandelijkse afrekening is een manier om dat te doen. De betaaldag volgt uit een collectieve arbeidsovereenkomst of, zoals de hier gelezen akkoorden van PC 124 het laten, uit het arbeidsreglement van het bedrijf, waarvoor de wet als uiterste grens de zevende werkdag na de periode stelt. Flie houdt geen betaaldata bij en controleert dus noch de tussenpoos noch de betaaldag.',
  'payroll.periodDownload': 'Het bestand voor de betaalperiode downloaden',
  'payroll.periodHint':
    'Op dit toestel gemaakt uit elke week die de periode raakt, elke week nagekeken zoals hierboven; een week over de rand van de periode geeft alleen haar dagen binnen de periode.',
  'payroll.periodCatchUp':
    'Minuten blijven op de dag waarop ze gewerkt zijn. Uren die een werknemer als inhaalrust neemt, worden betaald wanneer de rust wordt toegekend (koninklijk besluit nr. 213, art. 7); je loonbureau past dat toe. Voor zaterdagen wordt de toeslag van 50% toch betaald wanneer de uren gepresteerd worden.',
  'payroll.periodEmpty': 'Nog geen goedgekeurde uren of verlof in deze periode.',
  'payroll.wageLink': 'Looncategorie per werknemer',
  'payroll.travelLink': 'Dagelijkse verplaatsingen per werknemer',
  'payroll.withoutWage':
    'Op sommige dagen geen looncategorie vastgelegd voor: {names}. Hun lijnen blijven in het bestand met een lege kolom wage_category.',
  'payroll.withoutWageLink': 'Categorieën vastleggen',
  'payroll.agencyLink': 'Facturen van uitzendkantoren: de gefactureerde uren naast de goedgekeurde',
  'payroll.weatherLink': 'Uren verloren door weerstilstand, per maand',
  'agency.title': 'Facturen van uitzendkantoren',
  'agency.hint':
    'Typ de uren die de factuur van een uitzendkantoor per werknemer vermeldt, vergelijk ze met de uren die in Flie goedgekeurd zijn en aanvaard of betwist elk verschil met een opmerking.',
  'agency.backToPayroll': 'Terug naar de loonexport',
  'agency.openDifferences': 'Lijnen met een verschil waarover nog niet beslist is: {count}.',
  'agency.noWorkers': 'Dit uitzendkantoor had deze week niemand bij het bedrijf.',
  'agency.reference': 'Factuurnummer of referentie',
  'agency.tableOf': 'Uren van {agency}',
  'agency.worker': 'Werknemer',
  'agency.approved': 'Goedgekeurd in Flie',
  'agency.invoiced': 'Op de factuur',
  'agency.difference': 'Verschil',
  'agency.decision': 'Beslissing',
  'agency.decision.open': 'Te beslissen',
  'agency.decision.accepted': 'Aanvaard',
  'agency.decision.disputed': 'Betwist',
  'agency.ended': 'tewerkstelling beëindigd op {date}',
  'agency.hoursFor': 'Uren op de factuur voor {name}',
  'agency.saveLines': 'Uren van de factuur opslaan',
  'agency.decidedBy': '{name} op {date}',
  'agency.decidedOnOther':
    'Beslist toen {hours} goedgekeurd was; de goedgekeurde uren zijn sindsdien veranderd. Beslis opnieuw.',
  'agency.nothingApproved': 'niets',
  'agency.decideFor': 'Beslissing over de uren van {name}',
  'agency.note': 'Opmerking (nodig om te betwisten)',
  'agency.noteNeeded': 'Om te betwisten schrijf je waarom, in minstens 3 tekens.',
  'agency.accept': 'Aanvaarden',
  'agency.dispute': 'Betwisten',
  'agency.decideAgain': 'Opnieuw beslissen',
  'agency.withdraw': 'Lijn intrekken',
  'agency.withdrawFor': 'De factuurlijn van {name} intrekken',
  'agency.noAgencies': 'Nog geen werkgever is als uitzendkantoor aangeduid.',
  'agency.which': 'Uitzendkantoren',
  'agency.whichHint':
    'Vink elke werkgever aan die een uitzendkantoor is. Zijn werknemers staan onder Medewerkers met het uitzendkantoor als werkgever en de gedateerde tewerkstelling.',
  'agency.noEmployers':
    'Er zijn nog geen andere werkgevers. Voeg het uitzendkantoor toe onder Medewerkers.',
  'agency.limits': 'Voor je uitzendkrachten vraagt',
  'agency.limits.cases':
    'In de bouw mag uitzendarbeid maar in drie gevallen: om een vaste arbeider te vervangen die arbeidsongeschikt is, bij een tijdelijke vermeerdering van werk en voor een vacature (cao PC 124 van 4 december 2014, art. 3).',
  'agency.limits.union':
    'Betrek eerst de vakbondsafvaardiging. Bij een vermeerdering van werk moet de meerderheid ervan toestemmen, voor een vacature wordt ze geïnformeerd en geraadpleegd, bij een vervanging geïnformeerd. Is er geen afvaardiging, dan meldt het uitzendbureau een vermeerdering van werk aan het sociaal fonds van de uitzendarbeid (cao, art. 4 tot 6).',
  'agency.limits.agency':
    'Werk alleen met een uitzendbureau dat voor de bouw erkend is, en alleen als voor je onderneming geen inhoudingsplicht geldt (cao, art. 7 en 8).',
  'agency.limits.unemployment':
    'Bij tijdelijke werkloosheid door gebrek aan werk of slecht weer mogen uitzendkrachten het werk niet doen dat je tijdelijk werkloze arbeiders normaal doen (wet van 24 juli 1987, art. 1, § 2, 1°; cao PC 124 van 4 december 2014, art. 12).',
  'agency.limits.dismissal':
    'Tot 6 maanden na een collectief ontslag mag de onderneming geen uitzendkrachten inzetten (cao, art. 12).',
  'agency.limits.former':
    'Wie je onderneming in de 12 maanden voor de aanvraag heeft ontslagen, mag niet als uitzendkracht terugkomen (cao, art. 13).',
  'agency.limits.length':
    'Een contract voor één dag is niet toegestaan. Bij een tijdelijke vermeerdering van werk mag een uitzendkracht hoogstens 6 maanden blijven, en een onderneming met meer dan 10 arbeiders mag hoogstens 10% van de werkbare mandagen van vorig jaar gebruiken (cao, art. 10 en 11).',
  'agency.limits.user':
    'Zolang een uitzendkracht bij je werkt, staat je onderneming in voor de arbeidsregels op de werkplek, zoals arbeidsduur, feestdagen en arbeidsreglement (wet van 24 juli 1987, art. 19).',
  'agency.limits.sanction':
    'Worden deze regels niet gevolgd, dan kan de uitzendkracht gelden als vast in dienst bij je onderneming, en mag je onderneming 12 maanden geen uitzendarbeid gebruiken (cao, art. 15).',
  'agency.limits.source':
    'Herinneringen voor de bouw (PC 124), geen controles: Flie houdt niet bij waarom je een uitzendkracht vraagt. Of de cao na 2015 is gewijzigd, is niet nagegaan. Niet gevalideerd door een specialist.',
  'agency.notes':
    'Flie bewaart de referentie van de factuur en de uren die je typt, nooit een kopie van de factuur. Facturen ontvangen via Peppol komt later. Officiële aanwezigheidsregistraties voor een uitzendkracht gebruiken het nummer dat onder Officiële nummers voor het uitzendkantoor staat; vraag je adviseur of de jouwe het uitzendkantoor moeten vermelden. In de bouw (PC 124) moet de gebruiker erop toezien dat de uitzendkracht een veiligheidspas kan voorleggen voor een veiligheidsopleiding van ten minste 16 uur, behoudens uitzondering (cao PC 124 van 4 december 2014, art. 3). Een AI-lezing, geen juridisch advies.',
  'agency.noTime': 'Geen tijd geregistreerd',
  'agency.notApproved': 'Nog niet goedgekeurd',
  'agency.matches': 'Klopt',
  'agency.referenceNeeded': 'Typ eerst het nummer of de referentie van de factuur.',
  'agency.hoursWrong': 'De uren voor {name} zijn geen aantal uren, zoals 38, 38,5 of 37:30.',
  'agency.nothingTyped': 'Typ de uren van minstens één werknemer.',
  'agency.refused.not-an-agency': 'Deze werkgever is niet als uitzendkantoor aangeduid.',
  'agency.refused.no-agency-engagement':
    'Deze werknemer was deze week niet via het uitzendkantoor tewerkgesteld.',
  'agency.refused.line-exists':
    'Deze werknemer heeft al een lijn voor dit uitzendkantoor en deze week. Trek ze eerst in om ze opnieuw te typen.',
  'agency.refused.stale-approval':
    'De goedgekeurde uren veranderden terwijl je keek. Bekijk de lijn opnieuw en beslis.',
  'agency.refused.stale-version':
    'Iemand heeft deze lijn intussen gewijzigd. Ze toont nu wat bewaard is.',
  'agency.refused.withdrawn': 'Deze lijn is ingetrokken.',
  'agency.refused.own-company': 'Je eigen bedrijf kan geen uitzendkantoor zijn.',
  'payroll.kind.worked': 'Gewerkte uren',
  'payroll.kind.public-holiday': 'Feestdag in een vakantie',
  'payroll.kind.rest-day': 'Rustdag in een vakantie (PC 124)',
  'payroll.kind.construction-catch-up-rest': 'Inhaalrust bouw (PC 124)',
  'payroll.kind.weather-stop': 'Slecht weer na aanvang van het werk (bouw)',
  'payrollGiven.title': 'Aan de loonadministratie gegeven',
  'payrollGiven.count':
    '{given} van de {total} goedgekeurde weken in dit bestand zijn gemarkeerd als gegeven aan de loonadministratie.',
  'payrollGiven.open': 'Niet gemarkeerd: {names}.',
  'payrollGiven.changed':
    'Heropend nadat ze aan de loonadministratie gegeven was: {names}. De loonadministratie heeft misschien nog de vorige uren; laat weten wat er veranderde.',
  'payrollGiven.mark': 'Deze week markeren als gegeven',
  'payrollGiven.markPeriod':
    'Markeren als gegeven aan de loonadministratie: {count} goedgekeurde weken',
  'payrollGiven.unmark': 'Markering weghalen',
  'payrollGiven.marked': 'Gemarkeerd als gegeven aan de loonadministratie.',
  'payrollGiven.unmarked': 'De markering is weggehaald.',
  'payrollGiven.weekChanged':
    'Een week is intussen heropend of opnieuw goedgekeurd, dus er is niets gemarkeerd. Laad de pagina opnieuw en download het bestand opnieuw.',
  'payrollGiven.hint':
    'Druk hierop nadat je het bestand doorgegeven hebt; downloaden markeert niets. De pagina voor wie uit dienst gaat, toont dan de weken zonder markering.',
  'payrollGiven.periodHint':
    'Druk hierop nadat je het bestand doorgegeven hebt. Elke week die in deze periode eindigt, wordt gemarkeerd. Een week die erna doorloopt, markeer je bij het volgende bestand.',
  'payrollCheck.title': 'De codes uitproberen met een voorbeeld',
  'payrollCheck.intro':
    'Flie maakt een bestand van één verzonnen week, met drie mensen die niet bestaan en elke soort uren. Laat je loonprogramma of loonbureau het als test inlezen, zonder iemand te betalen, voordat je echte uren doorstuurt.',
  'payrollCheck.which': 'Welke codes?',
  'payrollCheck.form': 'De codes in het formulier hierboven, nog niet bewaard',
  'payrollCheck.broken':
    'Het voorbeeld van Flie zelf klopt niet. Gebruik dit bestand niet en meld de fout.',
  'payrollCheck.shared':
    'Eén code voor meer soorten: {codes}. De loonadministratie kan die uren niet aan de code onderscheiden.',
  'payrollCheck.without':
    'Geen code: {kinds}. Deze lijnen staan in het bestand met een lege code. Laat dat zo als je ze nooit gebruikt.',
  'payrollCheck.download': 'Voorbeeldbestand downloaden',
  'payrollCheck.type':
    'Typ daarna per code de uren die de loonadministratie inlas, zoals 36:32 of 36,53. Flie vergelijkt ze en bewaart niets.',
  'payrollCheck.row': '{code}: {hours} verwacht',
  'payrollCheck.same': 'Hetzelfde.',
  'payrollCheck.different': 'Verschillend. Kijk deze code na met je loonbureau.',
  'payrollCheck.unreadable': 'Typ uren zoals 36:32 of 36,53.',
  'payrollCheck.differs': 'Codes met andere uren dan het voorbeeld: {count}.',
  'payrollCheck.allSame': 'De loonadministratie las elke code zoals in het voorbeeld.',
  'payrollCheck.progress': '{done} van {total} vergeleken en hetzelfde.',
  'payrollCheck.wholeDay':
    'Een hele dag verlof is 24:00 in het bestand, met “yes” in de kolom whole_day. Leest de loonadministratie dat als 24 te betalen uren, vraag dan je loonbureau hoe het hele dagen wil krijgen.',
  'payrollCheck.limits':
    'Het voorbeeld toont of de codes en uren aankomen. Het toont niet of het loon juist is.',
  'payroll.mappingTitle': 'Loonkoppeling',
  'payroll.mappingIntro':
    'Vul per soort uren de code in die je loonverwerker gebruikt; Flie kent de codes van geen enkele verwerker. Een bewaarde versie verandert nooit: om een code te wijzigen bewaar je een nieuwe versie vanaf een latere maandag.',
  'payroll.versions': 'Versies',
  'payroll.noVersions': 'Nog geen koppeling bewaard.',
  'payroll.versionLine': 'Versie {version} · vanaf {date} · {format}',
  'payroll.notMapped': 'niet gekoppeld',
  'payroll.newVersion': 'Nieuwe versie',
  'payroll.effectiveFrom': 'Geldig vanaf',
  'payroll.effectiveHint': 'Een maandag na het begin van de laatste versie.',
  'payroll.formatName': 'Naam van het loonformaat',
  'payroll.codes': 'Codes',
  'payroll.codeHint':
    'Tot 20 letters, cijfers, punten, liggende streepjes, koppeltekens of schuine strepen, beginnend met een letter of cijfer. Laat een soort leeg als je ze niet gebruikt.',
  'payroll.save': 'Als nieuwe versie bewaren',
  'payroll.saved': 'Versie {version} bewaard.',
  'payroll.notMonday': 'Kies een maandag.',
  'payroll.notAfterLatest': 'Kies een maandag na het begin van de laatste versie.',
  'payroll.noCodes': 'Vul minstens één code in.',
  'payroll.badCode':
    'Een code heeft hoogstens 20 letters, cijfers, punten, liggende streepjes, koppeltekens of schuine strepen en begint met een letter of cijfer.',
  'payroll.badName': 'Vul een naam in van hoogstens 60 tekens.',
  'payroll.staleVersion':
    'Iemand anders heeft intussen een versie bewaard. De lijst is nu bijgewerkt; controleer ze en bewaar opnieuw.',
  'scope.region': 'Gewest: {region}',
  'scope.noRegion': 'Geen gewest vastgelegd',
  'scope.region.flanders': 'Vlaanderen',
  'scope.region.brussels': 'Brussel-Hoofdstad',
  'scope.region.wallonia': 'Wallonië',
  'scope.value': 'contractwaarde {amount} zonder btw',
  'scope.noValue': 'geen contractwaarde vastgelegd',
  'scope.role.main-contractor': 'hoofdaannemer',
  'scope.role.subcontractor': 'onderaannemer',
  'scope.noRole': 'plaats in de keten niet vastgelegd',
  'scope.levels0': 'geen onderaannemers',
  'scope.levels1': 'één niveau onderaannemers',
  'scope.levels2': 'twee of meer niveaus onderaannemers',
  'scope.noLevels': 'onderaanneming niet vastgelegd',
  'scope.priorNotice': 'werken met voorafgaande kennisgeving',
  'scope.noPriorNoticeNeeded': 'werken zonder voorafgaande kennisgeving',
  'scope.noPriorNotice': 'voorafgaande kennisgeving niet vastgelegd',
  'scope.project': 'Project: {facts}',
  'scope.changed.declaration': 'aangifte van werken',
  'scope.changed.ciaoStart': 'startdatum CIaO',
  'scope.changed.region': 'gewest',
  'scope.changed.project': 'project',
  'scope.changed.value': 'contractwaarde',
  'scope.changed.chain': 'onderaannemingsketen',
  'scope.changed.priorNotice': 'voorafgaande kennisgeving',
  'compliance.changed': 'Gewijzigd sinds het bewaard werd: {facts}.',
  'compliance.changedRule': 'De regel of het resultaat is gewijzigd sinds het bewaard werd.',
  'region.title': 'Land en gewest',
  'region.hint':
    'Een gewestelijke regel geldt pas als het gewest van de werf vastgelegd is. Tot dan blijft ze onbekend.',
  'region.label': 'Gewest van deze werf',
  'region.unknown': 'Niet vastgelegd',
  'region.save': 'Bewaren',
  'region.saved': 'Gewest bewaard.',
  'region.cleared': 'Gewest verwijderd.',
  'region.country': 'Land van deze werf',
  'region.abroad':
    'Een werf buiten België heeft geen Belgisch gewest. De verplichtingen in Flie zijn geschreven voor werven in België, dus er worden er geen getoond; de controle klaar om te starten vraagt of voor je eigen werknemers die hier gepland zijn een Belgisch A1-attest ingevuld is.',
  'region.savedAbroad': 'Land bewaard.',
  'projectScope.title': 'Contract en keten',
  'projectScope.hint':
    'De aangifte van werken leest deze gegevens, en de keten van bedrijven hieronder als die vastgelegd is. Zolang een gegeven niet vastgelegd is, blijft een regel die het nodig heeft onbekend.',
  'projectScope.value': 'Contractwaarde zonder btw (€)',
  'projectScope.valueHint':
    'Het totaal van al je contracten voor de werken op deze werf, zonder btw; voor doorlopende werken zonder vast einde het jaarbedrag (richtlijn van de RSZ). Splits één opdracht niet over meerdere projecten.',
  'projectScope.priorNoticeHint':
    'Ja voor een werf van meer dan 30 werkdagen met meer dan 20 werknemers tegelijk, of meer dan 500 mandagen, voor werken met verhoogd risico gedurende meer dan vijf werkdagen, voor asbestverwijdering, of voor het eerste gebruik van biologische agentia van groep 2 tot 4. Werk onder overdruk en met ioniserende straling is werk met verhoogd risico (art. 26). Of ander werk een kennisgeving vraagt, is onbekend: vraag het aan de FOD WASO. Niet zeker: laat het niet vastgelegd.',
  'projectScope.role': 'Je bedrijf is',
  'projectScope.levels': 'Onderaanneming onder je bedrijf',
  'projectScope.priorNotice':
    'De werken hebben een voorafgaande kennisgeving volgens de Welzijnswet nodig',
  'projectScope.yes': 'Ja',
  'projectScope.no': 'Nee',
  'projectScope.notRecorded': 'Niet vastgelegd',
  'projectScope.save': 'Bewaren',
  'projectScope.saved': 'Bewaard.',
  'projectScope.valueInvalid':
    'Vul een bedrag in van 0 tot 10 miljard euro, met hoogstens twee decimalen.',
  'complianceSettings.title': 'Nalevingsgegevens',
  'complianceSettings.supervisorsSeeContractValue':
    'Ploegleiders zien de contractwaarde van hun projecten',
  'complianceSettings.supervisorsHint':
    'Op de kaart Verplichtingen, bij de gegevens waarmee elke werf beoordeeld werd. Beheerders zien ze altijd.',
  'complianceSettings.exportIncludesEvidence':
    'De gegevensexport van een persoon toont de beoordelingen die die als bewijs bewaarde',
  'complianceSettings.exportHint':
    'Ook die waarvoor die een status vastlegde, met de werf, dag, verplichting, status en referentie.',
  'complianceSettings.saved': 'Bewaard.',
  'payroll.agencyChoice.leave-out':
    'Uitzendkrachten: dagen die een uitzendkantoor betaalt, staan niet in dit bestand en worden hieronder opgesomd. Dat is de keuze van het bedrijf onder Instellingen; bevestig ze met je sociaal secretariaat.',
  'payroll.agencyChoice.mark':
    'Uitzendkrachten: dagen die een uitzendkantoor betaalt, staan in dit bestand, met het uitzendkantoor in een extra kolom “agency”, en worden hieronder opgesomd. Dat is de keuze van het bedrijf onder Instellingen; bevestig ze met je sociaal secretariaat.',
  'payroll.agencyChoice.include':
    'Uitzendkrachten: dagen die een uitzendkantoor betaalt, staan in dit bestand zoals elke andere dag. Dat is de keuze van het bedrijf onder Instellingen; bevestig ze met je sociaal secretariaat.',
  'payroll.agencyTitle': 'Betaald door een uitzendkantoor',
  'payroll.agencyIntro.leave-out':
    'Het uitzendkantoor is hun werkgever en betaalt hen, dus deze uren staan niet in het loonbestand. Vergelijk ze met de factuur van het uitzendkantoor.',
  'payroll.agencyIntro.mark':
    'Het uitzendkantoor is hun werkgever en betaalt hen. Deze uren staan in het bestand, gemarkeerd met het uitzendkantoor, zodat je sociaal secretariaat ze kan onderscheiden.',
  'payroll.agencyName': 'Uitzendkantoor',
  'payroll.agencyDays': 'Dagen',
  'payroll.agencyHours': 'Uren',
  'payroll.agencyOnly': 'deze week alleen bij het uitzendkantoor',
  'payroll.agencyNotApproved': 'nog niet goedgekeurd',
  'payroll.agencyLeftOut':
    'Uren van dagen die een uitzendkantoor betaalt, staan in geen van beide kolommen.',
  'payrollSettings.title': 'Loonbestand',
  'payrollSettings.agencyWorkers': 'Uitzendkrachten in het loonbestand',
  'payrollSettings.choice.leave-out':
    'Weglaten en opsommen als betaald door het uitzendkantoor (standaard)',
  'payrollSettings.choice.mark': 'Opnemen, met het uitzendkantoor in een extra kolom',
  'payrollSettings.choice.include': 'Opnemen zoals elke andere werknemer',
  'payrollSettings.hint':
    'Een uitzendkantoor is de werkgever van de werknemers die het bij jullie plaatst, en betaalt hen. De keuze geldt voor elke dag waarop iemands tewerkstelling bij een uitzendkantoor is. Vraag je sociaal secretariaat welk bestand het verwacht voor je ze wijzigt; de loonpagina toont de keuze die geldt.',
  'payrollSettings.saved': 'Bewaard.',
  'chain.agencyGuidance':
    'Uitzendkrachten: een uitzendkantoor dat werknemers ter beschikking stelt, is voor art. 30bis een onderaannemer van de onderneming die ze inzet (wet van 27 juni 1969, art. 30bis § 1, 4°), dus het uitzendkantoor hoort in deze keten. Of officiële aanwezigheidsregistraties onder het ondernemingsnummer van het uitzendkantoor aanvaard worden, is nog niet getest in de officiële simulatie.',
  'chain.agencySource': 'RSZ: wie registreert de aanwezigheid (Checkinatwork)',
  'agency.chainGuidance':
    'Volgens de cao PC 124 van 4 december 2014, art. 7, is een bouwuitzendkantoor voor artikel 30bis van de wet van 27 juni 1969 onderaannemer van de bouwonderneming die zijn uitzendkrachten inzet; de richtlijnen van de RSZ zeggen hetzelfde voor de melding van werken. Het uitzendkantoor moet dus mogelijk in de keten van bedrijven van een project staan (onder Projecten). Art. 31octies van de welzijnswet legt de plichten van de aanwezigheidsregistratie bij de gebruiker. Of officiële aanwezigheidsregistraties onder het ondernemingsnummer van het uitzendkantoor worden aanvaard, is nog niet getest in de officiële simulatie.',
  'agency.chainSource': 'RSZ: wie registreert de aanwezigheid (Checkinatwork)',
  'scope.valueHidden': 'contractwaarde niet zichtbaar voor ploegleiders',
  'customers.title': 'Klanten',
  'customers.intro':
    'Klanten melden zich aan om de bezoeken te zien die je op hun projecten bevestigt. Ze zien nooit werknemers, uren of kosten.',
  'customers.add': 'Klant toevoegen',
  'customers.name': 'Naam',
  'customers.email': 'E-mailadres',
  'customers.emailHint': 'Om de klant te contacteren. Het wordt nooit gebruikt om aan te melden.',
  'customers.create': 'Klant toevoegen',
  'customers.list': 'Klanten',
  'customers.count': '{count} klanten',
  'customers.none': 'Nog geen klanten.',
  'customers.signedIn': 'Heeft zich aangemeld',
  'customers.notSignedIn': 'Heeft zich nog niet aangemeld',
  'customers.invitationPending': 'Uitnodiging wacht, tot {date}',
  'customers.invite': 'Uitnodiging maken',
  'customers.inviteAgain': 'Nieuwe uitnodiging',
  'customers.inviteReady':
    'Stuur deze link zelf naar {name}; Flie verstuurt geen e-mail. Hij werkt één keer en vervalt na 7 dagen. Hij wordt alleen nu getoond.',
  'customers.inviteLink': 'Uitnodigingslink voor {name}',
  'customers.revoke': 'Uitnodiging intrekken',
  'customers.edit': 'Wijzigen',
  'customers.editFor': '{name} wijzigen',
  'customers.deactivate': 'Deactiveren',
  'customers.confirmDeactivate':
    '{name} deactiveren? De klant wordt overal afgemeld en de uitnodiging werkt niet meer.',
  'customers.projects': 'Projecten',
  'customers.noProjects': 'Nog geen projecten.',
  'customers.grant': 'Toegang geven tot een project',
  'customers.grantFor': '{name} toegang geven tot een project',
  'customers.project': 'Project',
  'customers.startsOn': 'Vanaf',
  'customers.endsOn': 'Tot (optioneel)',
  'customers.grantButton': 'Toegang geven',
  'customers.endAccess': 'Toegang van {name} tot {project} beëindigen',
  'customers.gone': 'Dit bestaat niet meer. De lijst toont nu de laatste stand.',
  'customers.reactivateHint':
    'Wordt ’s nachts gedeactiveerd zodra er geen toegang tot een project meer is, of door jou. Toegang geven die vandaag of later loopt, maakt de klant weer actief; die meldt zich aan zoals voorheen.',
  'customers.grantAgain': 'Opnieuw toegang geven',
  'customers.exportData': 'Gegevens exporteren',
  'customers.exportDataFor': 'Alle gegevens over {name} exporteren',
  'customers.erase': 'Wissen',
  'customers.eraseFor': '{name} wissen',
  'customers.eraseExplain':
    'De naam wordt een neutraal label. Het e-mailadres, de aanmelding, uitnodigingen, toegang tot projecten en notities “Ik kan er niet zijn” worden verwijderd. Bezoeken blijven in je gegevens. Dit kan niet ongedaan worden gemaakt.',
  'customers.eraseConfirmLabel': 'Typ {name} om te bevestigen',
  'customers.eraseConfirm': 'Definitief wissen',
  'customers.eraseMismatch': 'De getypte naam komt niet overeen.',
  'customers.eraseActive': 'Deactiveer deze klant eerst.',
  'customers.erased': 'Gewist',
  'customers.eraseDone': 'Gewist. De fiche heet nu {label}.',
  'visits.title': 'Klantbezoeken',
  'visits.intro':
    'Zodra je een bezoek bevestigt, ziet de klant de datum, voormiddag of namiddag en wat voor te bereiden. Nooit wie komt of hoe lang.',
  'visits.none': 'Nog geen bezoeken.',
  'visits.window': 'Moment van de dag',
  'visits.window.morning': 'voormiddag',
  'visits.window.afternoon': 'namiddag',
  'visits.window.day': 'hele dag',
  'visits.slot': '{date}, {window}',
  'visits.state.planned': 'Gepland',
  'visits.state.confirmed': 'Bevestigd',
  'visits.state.done': 'Gedaan',
  'visits.state.cancelled': 'Geannuleerd',
  'visits.notShown': 'nog niet zichtbaar voor de klant',
  'visits.movedFrom': 'Verplaatst van {slot}',
  'visits.prepare': 'Voor te bereiden',
  'visits.flag': '{name} kan er niet zijn',
  'visits.resolve': 'Als afgehandeld markeren',
  'visits.confirm': 'Bevestigen',
  'visits.done': 'Als gedaan markeren',
  'visits.move': 'Verplaatsen',
  'visits.moveFor': 'Het bezoek van {slot} verplaatsen',
  'visits.newDate': 'Nieuwe datum',
  'visits.editNote': 'Notitie wijzigen',
  'visits.editNoteFor': 'Wijzigen wat voor te bereiden voor {slot}',
  'visits.cancel': 'Bezoek annuleren',
  'visits.cancelFor': 'Het bezoek van {slot} annuleren',
  'visits.confirmCancel': 'Het bezoek van {slot} annuleren? De klant ziet het als geannuleerd.',
  'visits.add': 'Bezoek toevoegen',
  'visits.site': 'Werf',
  'visits.date': 'Datum',
  'visits.note': 'Voor te bereiden (optioneel)',
  'visits.noteHint': 'De klant leest dit, bijvoorbeeld “Gelieve de auto van de oprit te zetten.”',
  'visits.showCustomer': 'Tonen aan de klant',
  'visits.addPlanned': 'Nog niet: gepland',
  'visits.addConfirmed': 'Ja: bevestigd',
  'visits.addButton': 'Bezoek toevoegen',
  'visits.gone': 'Dit bezoek bestaat niet meer. De lijst toont nu de laatste stand.',
  'customerArea.title': 'Uw bezoeken',
  'customerArea.intro': 'Wanneer {company} komt en wat u kunt voorbereiden.',
  'customerArea.noProjects': 'Er is nog niets te tonen. {company} voegt uw project toe.',
  'customerArea.noVisits': 'Er zijn nog geen bezoeken bevestigd.',
  'customerArea.slot': '{date} in de {window}',
  'customerArea.window.morning': 'voormiddag',
  'customerArea.window.afternoon': 'namiddag',
  'customerArea.window.day': 'loop van de dag',
  'customerArea.state.confirmed': 'Bevestigd',
  'customerArea.state.done': 'Gedaan',
  'customerArea.state.cancelled': 'Geannuleerd',
  'customerArea.movedFrom': 'Verplaatst van {from} naar {to}.',
  'customerArea.prepare': 'Gelieve voor te bereiden',
  'customerArea.cantBeThere': 'Ik kan er niet zijn',
  'customerArea.flagNote': 'Een korte notitie voor het kantoor',
  'customerArea.flagHint':
    'Bijvoorbeeld wanneer u wel beschikbaar bent. Het bezoek blijft zoals het is tot het kantoor het wijzigt.',
  'customerArea.flagSend': 'Het kantoor laten weten',
  'customerArea.flagged': 'Het kantoor weet sinds {date} dat u er niet kunt zijn:',
  'customerArea.flagAlready': 'U hebt het kantoor al over dit bezoek ingelicht.',
  'customerArea.gone':
    'Dit bezoek kan niet meer gewijzigd worden. De lijst toont nu de laatste stand.',
  'customerInvite.title': 'Volg uw project bij {company}',
  'customerInvite.body':
    '{company} nodigt {name} uit om te zien wanneer de ploeg komt en wat u kunt voorbereiden.',
  'customerInvite.expires': 'Deze uitnodiging werkt één keer, tot {date}.',
  'customerInvite.invalid':
    'Deze uitnodigingslink is niet geldig, verlopen of al gebruikt. Vraag {company} om een nieuwe.',
  'review.title': 'Na te kijken',
  'review.intro':
    'Papieren die de agent van je bedrijf vond. Niets staat in het dossier tot jij het vastlegt. Open het papier zelf waar je bedrijf het bewaart en vergelijk voor je beslist.',
  'review.none': 'Niets na te kijken. Wat een agent voorstelt, verschijnt hier.',
  'review.waiting': 'Papieren van je agent om na te kijken: {count}',
  'review.open': 'Nakijken',
  'review.gone': 'Hierover is al beslist of het is ingetrokken. De lijst is opnieuw gelezen.',
  'review.paperOf': '{paper} van {name}',
  'review.worksFor': 'werkt voor {name}',
  'review.by': 'voorgesteld door {name} op {date}',
  'review.source': 'Waar de agent dit volgens hem vond:',
  'review.current': 'Nu in het dossier, zelfde soort:',
  'review.currentNone': 'Niets van deze soort.',
  'review.same': 'Lijkt hetzelfde',
  'review.check': 'Verbeter wat niet klopt en leg het dan vast.',
  'review.unread': 'De agent kon deze datum niet lezen.',
  'review.record': 'Vastleggen in het dossier',
  'review.reject': 'Weigeren',
  'review.confirmReject': '{paper} weigeren? Wat de agent voorstelde, wordt verwijderd.',
  'review.recorded': 'Vastgelegd: {paper}.',
  'review.rejected': 'Geweigerd: {paper}.',
  'agents.title': 'Agents',
  'agents.linkHint': 'een sleutel voor de eigen AI-assistent van je bedrijf',
  'agents.back': 'Instellingen',
  'agents.intro':
    'Verbind de eigen AI-assistent van je bedrijf via een webadres, of geef hem een eigen sleutel. Een agent leest alleen de velden hieronder en stelt papieren voor het dossier voor. Niets daarvan telt tot jij het vastlegt onder Na te kijken.',
  'agents.active': 'Actief',
  'agents.expired': 'Sleutel verlopen',
  'agents.revoked': 'Ingetrokken',
  'agents.none': 'Nog geen agents.',
  'agents.list': 'Jullie agents',
  'agents.until': 'sleutel werkt tot {date}',
  'agents.lastUsed': 'laatst gebruikt op {date}',
  'agents.neverUsed': 'nog niet gebruikt',
  'agents.madeBy': 'gemaakt door {name}',
  'agents.company': 'Papieren van bedrijven',
  'agents.worker': 'Papieren van werknemers',
  'agents.companyShares':
    'Deelt de namen van je onderaannemers en, voor hun verzekeringen en andere papieren, de soort, naam, referentie en datums.',
  'agents.workerShares':
    'Deelt de namen van werknemers die nu of binnen 30 dagen aan de slag zijn, hun werkgever en, voor hun Limosa, A1, arbeidsvergunning en kwalificaties, de referentie, de datums en het land van een A1.',
  'agents.new': 'Nieuwe agent',
  'agents.name': 'Naam',
  'agents.nameHint': 'Bijvoorbeeld de naam van de assistent. Ze staat in het auditspoor.',
  'agents.may': 'Wat hij mag lezen en voorstellen',
  'agents.days': 'Sleutel werkt gedurende',
  'agents.daysOption': '{days} dagen',
  'agents.confirm':
    'Ik begrijp dat wat de agent leest naar de AI-leverancier gaat die ons bedrijf koos, en dat ons bedrijf beslist of dat mag.',
  'agents.create': 'Agent maken',
  'agents.key': 'Sleutel van {name}',
  'agents.keyReady':
    'Kopieer deze sleutel nu en bewaar hem waar je agent zijn geheimen leest. Flie toont hem alleen deze keer. Hoe je je agent verbindt, staat in docs/agent-connector.md in de repository van Flie (in het Engels).',
  'agents.copy': 'Sleutel kopiëren',
  'agents.keyLost':
    'De agent bestaat, maar zijn sleutel kan niet meer getoond worden. Geef hem een nieuwe sleutel.',
  'agents.replace': 'Nieuwe sleutel',
  'agents.replaceFor': 'Nieuwe sleutel voor {name}',
  'agents.confirmReplace': '{name} een nieuwe sleutel geven? De oude sleutel stopt meteen.',
  'agents.revoke': 'Intrekken',
  'agents.revokeFor': '{name} intrekken',
  'agents.confirmRevoke':
    '{name} intrekken? De sleutel stopt meteen en de agent kan niet meer gebruikt worden. Wat hij voorstelde en nog wacht, wordt verwijderd.',
  'agents.tooMany': 'Hoogstens vijf agents. Trek er een in die je niet meer gebruikt.',
  'agents.paused': 'Gepauzeerd: wie hem verbond, is geen beheerder meer',
  'agents.connectedWith': 'verbonden met {host}',
  'agents.connectedUntil': 'verbonden tot {date}',
  'agents.address': 'Verbinden via een webadres',
  'agents.addressSignIn':
    'Voeg dit adres toe aan je assistent als connector. In Claude of ChatGPT meld je je daarna aan bij Flie en kies je wat hij mag lezen. Maak voor andere assistenten hieronder een sleutel en geef die samen met dit adres aan de assistent.',
  'agents.addressKey':
    'Voeg dit adres toe aan je assistent als connector, met een sleutel die je hieronder maakt.',
  'agents.addressShared':
    'Iedereen die de connector in de assistent kan gebruiken, kan lezen wat de agent mag lezen, ook wie dat in Flie niet mag zien. Deel hem alleen met wie dat mag. De AI-leverancier bewaart de sleutel of de verbinding.',
  'agents.copyAddress': 'Adres kopiëren',
  'connect.title': 'Een assistent verbinden',
  'connect.asks':
    'Deze assistent, gepubliceerd door {host}, vraagt om met Flie te verbinden. Hij kan alleen papieren voorstellen: een beheerder legt elk papier vast of wijst het af.',
  'connect.returns':
    'Je gaat terug naar {host}. Ga alleen verder als je dit net zelf vanuit je eigen assistent startte.',
  'connect.local':
    'Je gaat terug naar een programma op deze computer. Ga alleen verder als je dit net zelf startte.',
  'connect.ends':
    'De verbinding duurt 90 dagen, of tot je ze intrekt onder Instellingen, Agents. Ze stopt meteen als je geen beheerder meer bent.',
  'connect.allow': 'Verbinden',
  'connect.refuse': 'Niet verbinden',
  'connect.none': 'Er wacht geen assistent. Begin in je assistent en voeg Flie daar toe.',
  'connect.unknown':
    'Flie kent deze assistent niet en heeft hem niet verbonden. Maak een sleutel voor hem onder Instellingen, Agents.',
  'connect.invalid': 'Deze vraag om te verbinden is niet geldig. Begin opnieuw in je assistent.',
  'connect.unreachable':
    'Flie kon niet nagaan wie deze assistent is. Probeer het later opnieuw vanuit je assistent.',
  'links.title': 'Een leeslink delen',
  'links.intro':
    'Stuur de klant voor een kleine klus een link in plaats van een uitnodiging. Die toont de bevestigde bezoeken, wat voor te bereiden en de foto’s die u voor de klant koos, verder niets, en laat geen wijzigingen toe.',
  'links.none': 'Nog geen links.',
  'links.label': 'Notitie voor jezelf',
  'links.labelHint': 'Bijvoorbeeld naar wie je hem stuurt. De klant ziet dit niet.',
  'links.expiresOn': 'Werkt tot',
  'links.expiresHint': 'Hoogstens {days} dagen na vandaag.',
  'links.create': 'Link maken',
  'links.ready':
    'Iedereen met deze link ziet de datums van de bezoeken, wat voor te bereiden en de foto’s die u voor de klant koos, dus deel hem alleen met de klant. Flie verstuurt geen e-mail. De link wordt alleen nu getoond.',
  'links.url': 'Leeslink “{label}”',
  'links.state.active': 'Werkt',
  'links.state.expired': 'Verlopen',
  'links.state.revoked': 'Ingetrokken',
  'links.until': 'tot {date}',
  'links.opened': '{count}× geopend, laatst op {date}',
  'links.neverOpened': 'nog niet geopend',
  'links.revoke': 'Intrekken',
  'links.revokeFor': 'De link “{label}” intrekken',
  'links.confirmRevoke':
    'De link “{label}” intrekken? Hij werkt meteen niet meer voor iedereen die hem heeft.',
  'links.gone': 'Deze link bestaat niet meer. De lijst toont nu de laatste stand.',
  'projectLink.readOnly':
    'Deze pagina toont alleen de bezoeken en foto’s. Neem contact op met {company} om een bezoek te wijzigen of te melden dat u er niet kunt zijn.',
  'projectLink.unusableTitle': 'Deze link werkt niet meer',
  'projectLink.unusable': 'Hij is verlopen of ingetrokken. Vraag {company} om een nieuwe.',
  // Lage-emissiezones (BC21, ADR 0035).
  'emissions.summary': 'Uitstoot: {facts}',
  'emissions.notRecorded': 'niet ingevuld',
  'emissions.hint':
    'Uit het inschrijvingsbewijs. Vul een hybride in volgens zijn verbrandingsmotor, zoals Vlaanderen en Brussel hem beoordelen. Het Waalse decreet laat een hybride van ten hoogste 50 g CO2 per km toe, wat zijn motor ook is; vul daarvoor de CO₂ in.',
  'emissions.fuel': 'Brandstof',
  'emissions.category': 'Categorie',
  'emissions.euro': 'Euronorm',
  'emissions.unknown': 'Niet ingevuld',
  'emissions.save': 'Uitstoot bewaren',
  'emissions.saveFor': 'Uitstoot van {vehicle} bewaren',
  'emissions.saved': 'Uitstoot bewaard.',
  'fuel.diesel': 'Diesel',
  'fuel.petrol': 'Benzine',
  'fuel.gas': 'Gas (lpg of cng)',
  'fuel.electric': 'Elektrisch',
  'fuel.hydrogen': 'Waterstof',
  'category.m1': 'Personenwagen (M1)',
  'category.n1': 'Bestelwagen (N1)',
  'category.n2': 'Vrachtwagen tot 12 t (N2)',
  'category.n3': 'Vrachtwagen boven 12 t (N3)',
  'zones.title': 'Lage-emissiezones',
  'zones.hint':
    'Flie bevat geen regels voor zones. Vul elke zone in waar je voertuigen binnenrijden en, uit de gepubliceerde bron van de stad, welke voertuigen er vanaf welke dag in mogen. De pagina Planning waarschuwt dan wanneer een voertuig dat de zone niet in mag, gepland is voor een werf in die zone.',
  'zones.add': 'Zone toevoegen',
  'zones.name': 'Zone, bijvoorbeeld de stad',
  'zones.addButton': 'Zone toevoegen',
  'zones.added': 'Zone toegevoegd.',
  'zones.none': 'Geen zones ingevuld. Zonder zone wordt niets gecontroleerd.',
  'zones.archived': 'Gearchiveerd',
  'zones.archivedDone': 'Zone gearchiveerd.',
  'zones.restored': 'Zone hersteld.',
  'zones.sites': 'Werven in deze zone: {sites}',
  'zones.noSites': 'Nog geen werf in deze zone. Kies de zone op de pagina van een werf.',
  'zones.versions': 'Versies van de regel',
  'zones.noVersions':
    'Geen regel ingevuld, dus voertuigen voor de werven van deze zone worden niet gecontroleerd.',
  'zones.from': 'Vanaf {date}',
  'zones.source': 'Bron: {title}, gelezen op {date}',
  'zones.addVersion': 'Versie van de regel toevoegen',
  'zones.addVersionHint':
    'Een versie geldt vanaf haar dag tot een latere versie. Versies worden nooit gewijzigd: om er een te verbeteren, voeg je een nieuwe versie toe vanaf dezelfde dag.',
  'zones.effectiveFrom': 'Geldt vanaf',
  'zones.sourceCheckedOn': 'Bron gelezen op',
  'zones.sourceTitle': 'Titel van de gepubliceerde bron',
  'zones.sourceUrl': 'Webadres van de bron (https)',
  'zones.criteria': 'Criteria',
  'zones.criterion': 'Criterium {n}',
  'zones.categories': 'Voertuigcategorieën',
  'zones.access': 'Mag binnen',
  'zones.access.allowed': 'Ja',
  'zones.access.banned': 'Nee',
  'zones.access.minimum': 'Vanaf een euronorm',
  'zones.minimum': 'Laagste euronorm',
  'zones.addCriterion': 'Criterium toevoegen',
  'zones.removeCriterion': 'Criterium {n} verwijderen',
  'zones.saveVersion': 'Versie bewaren',
  'zones.versionAdded': 'Versie van de regel bewaard.',
  'zones.rule.allowed': '{fuel} — {categories}: mag binnen',
  'zones.rule.banned': '{fuel} — {categories}: mag niet binnen',
  'zones.rule.minimum': '{fuel} — {categories}: vanaf {euro}',
  'zones.error.inUse': 'Er ligt nog een actieve werf in deze zone. Haal ze eerst uit de zone.',
  'zones.error.archived': 'Deze zone is gearchiveerd. Herstel ze eerst.',
  'zones.error.overlapping':
    'Twee criteria gelden voor dezelfde brandstof en categorie. Hou er één.',
  'zones.error.url': 'Geef het webadres van de bron, beginnend met https://.',
  'zones.error.title': 'Geef de bron een titel van 3 tot 200 tekens.',
  'zones.error.checkedOn': 'De dag waarop je de bron las, kan niet in de toekomst liggen.',
  'zones.error.minimum': 'Kies de laagste euronorm voor elk criterium dat er een vraagt.',
  'zones.error.name': 'Geef de zone een naam van hoogstens 80 tekens.',
  'siteZone.title': 'Lage-emissiezone',
  'siteZone.hint':
    'Voertuigen die voor deze werf gepland zijn, worden op de pagina Planning getoetst aan de regels van de zone. Zonder zone wordt niets gecontroleerd.',
  'siteZone.label': 'Zone van deze werf',
  'siteZone.none': 'In geen ingevulde zone',
  'siteZone.save': 'Zone bewaren',
  'siteZone.saved': 'Zone bewaard.',
  'siteZone.cleared': 'Werf uit de zone gehaald.',
  'siteZone.manage': 'Zones beheren op de pagina Voertuigen',
  'planZones.title': 'Lage-emissiezones deze week',
  'planZones.hint':
    'Getoetst aan de regels die je bedrijf voor de zones invulde, niet aan een officieel register.',
  'planZones.allClear': 'Deze week wordt geen gepland voertuig uit een zone geweerd.',
  'planZones.notAllowed': '{vehicle} mag {zone} niet in bij {site} op {date}',
  'planZones.why.minimum':
    'De regel vanaf {date} vraagt {euro} of schoner; dit voertuig is {actual}.',
  'planZones.why.banned': 'De regel vanaf {date} weert {fuel}, {category}.',
  'planZones.who': 'Gepland met: {names}',
  'planZones.source': 'Bron: {title}',
  'planZones.otherVehicle': 'Ander voertuig kiezen',
  'planZones.keep': 'Behouden met een reden',
  'planZones.reason': 'Reden, bijvoorbeeld een dagpas',
  'planZones.keepSave': 'Planning behouden',
  'planZones.kept': 'Behouden: {reason}',
  'planZones.keptDone': 'Planning behouden met je reden.',
  'planZones.notChecked': 'Niet gecontroleerd ({count})',
  'planZones.notCheckedItem': '{vehicle} bij {site} op {date}: {why}',
  'planZones.why.no-rule': 'op die dag geldt geen regel van {zone}',
  'planZones.why.vehicle-facts': 'de uitstoot van het voertuig is niet ingevuld',
  'planZones.why.not-covered': 'de regel van {zone} zegt niets over deze brandstof en categorie',
  'planZones.error.stale': 'De regel van de zone is gewijzigd. Bekijk de waarschuwing opnieuw.',
  'planZones.error.reason': 'Geef een reden van 3 tot 500 tekens.',
  'emissions.classShort': 'klasse {n1Class}',
  'emissions.registeredShort': 'eerste inschrijving {date}',
  'emissions.n1Class': 'Gewichtsklasse (bestelwagen)',
  'emissions.n1ClassOption': 'Klasse {n1Class}',
  'emissions.firstRegistered': 'Eerste inschrijving',
  'emissions.estimateHint':
    'Zonder euronorm schat de Planning-pagina er een uit de datum van eerste inschrijving. Een schatting kan waarschuwen, maar telt nooit als toegelaten.',
  'region.flanders': 'Vlaanderen',
  'region.brussels': 'Brussel',
  'region.wallonia': 'Wallonië',
  'zones.region': 'Gewest waarvan de zone de regels volgt',
  'zones.regionUnknown': 'Niet ingevuld',
  'zones.noRegion':
    'Gewest niet ingevuld: er wordt geen euronorm geschat waar de tabellen van de gewesten verschillen.',
  'zones.regionIs': 'Gewest: {region}',
  'zones.regionSaved': 'Gewest opgeslagen.',
  'zones.classes': 'klasse {classes}',
  'zones.n1Classes': 'Gewichtsklassen van bestelwagens',
  'zones.passesPerYear': 'Dagpassen per voertuig en kalenderjaar: {count}',
  'zones.passesUnknown': 'Dagpassen per voertuig en jaar: niet ingevuld',
  'zones.dayPasses': 'Dagpassen per voertuig en kalenderjaar (optioneel)',
  'zones.dayPassesHint':
    'Zoals u het in de bron leest. Laat leeg als de bron geen aantal geeft: Flie toont de grens dan als onbekend.',
  'zones.error.passes': 'Geef een aantal dagpassen van 0 tot 366, of laat het leeg.',
  'planZones.estimate': 'geschat {euro} uit de datum van eerste inschrijving ({table})',
  'planZones.estimate.allRegions': 'de Vlaamse, Brusselse en Waalse tabellen komen overeen',
  'planZones.estimate.flanders': 'Vlaamse tabel',
  'planZones.estimate.brussels': 'Brusselse tabel',
  'planZones.estimate.wallonia': 'Waalse tabel',
  'planZones.readCertificate':
    'Dit steunt op een schatting. Lees de euronorm van het inschrijvingsbewijs en vul ze in.',
  'planZones.passes':
    'Dagpassen ingevuld in {zone} dit kalenderjaar: {count} van de {limit} in de bron.',
  'planZones.passesReached':
    'Dagpassen ingevuld in {zone} dit kalenderjaar: {count}. De {limit} uit de bron zijn bereikt.',
  'planZones.passesUnknown':
    'Dagpassen ingevuld in {zone} dit kalenderjaar: {count}. Het toegelaten aantal is niet ingevuld.',
  'planZones.recordDayPass': 'Dagpas invullen',
  'planZones.dayPassHint':
    'Vul een pas in nadat u hem bij de overheid kocht. Flie koopt niets en controleert niet of de pas geldig is. De telling omvat alleen de passen die hier zijn ingevuld.',
  'planZones.dayPassReference': 'Referentie (optioneel)',
  'planZones.dayPassSave': 'Dagpas opslaan',
  'planZones.dayPass': 'Dagpas ingevuld.',
  'planZones.dayPassRef': 'Dagpas ingevuld: {reference}',
  'planZones.dayPassDone': 'Dagpas ingevuld.',
  'planZones.why.n1-class':
    'de regel van {zone} deelt bestelwagens op per gewichtsklasse en de klasse van het voertuig is niet ingevuld',
  'planZones.why.n2-mass':
    'de regel van {zone} splitst N2-vrachtwagens op 2.610 kg en de referentiemassa van het voertuig is niet geregistreerd',
  'planZones.why.derogation':
    'De regel van {date} laat een mobiele kraan alleen met een afwijking toe, en voor deze dag is er geen geregistreerd.',
  'emissions.n2Mass': 'Referentiemassa (N2-vrachtwagen)',
  'emissions.n2Mass.light': 'tot 2.610 kg',
  'emissions.n2Mass.heavy': 'boven 2.610 kg',
  'emissions.crane': 'Mobiele kraan',
  'emissions.craneHint':
    'Alleen een voertuig van categorie N3 dat niet is uitgerust om goederen te vervoeren en een kraan heeft met een hefmoment van minstens 400 kNm. Een vrachtwagen met een laadkraan is er geen.',
  'emissions.lettersHint':
    'Op het certificaat van overeenstemming, vak 47, staat bij Euro VI van een vrachtwagen een letter. Kies Euro VI-D of VI-E als er D of E staat, en Euro 6 voor A, B of C.',
  'emissions.hybridCo2': 'CO₂ in g/km (alleen hybride)',
  'emissions.hybridShort': 'hybride, {co2} g CO₂/km',
  'zones.hybridUpTo': 'hybrides tot {co2} g CO₂/km',
  'zones.hybridMaxCo2': 'Alleen hybrides tot deze CO₂ in g/km (laat leeg voor elk voertuig)',
  'zones.onlyCranes': 'Alleen mobiele kranen',
  'zones.access.derogation': 'Alleen met een afwijking',
  'zones.rule.derogation': '{fuel} — {categories}: alleen met een afwijking',
  'zones.error.accessForKind':
    'Een mobiele kraan mag binnen, mag niet binnen, of alleen met een afwijking.',
  'zones.error.hybrid': 'Typ de CO₂ als een geheel getal van 0 tot 999.',
  'planZones.why.no-estimate':
    'de euronorm is niet ingevuld en kan voor {zone} niet geschat worden uit de datum van eerste inschrijving; lees ze van het inschrijvingsbewijs',
  'planZones.why.estimated':
    '{estimate} zou toegang geven, maar een schatting telt nooit; lees de euronorm van het inschrijvingsbewijs',
  'planZones.error.dayPassExists':
    'Voor dit voertuig, deze zone en deze dag is al een dagpas ingevuld.',
  'planZones.error.reference': 'Houd de referentie op hoogstens 100 tekens.',
  'planZones.withdraw': 'Dagpas intrekken',
  'planZones.withdrawHint':
    'Trek een dagpas in die per vergissing is ingevuld. Hij telt dit jaar niet meer mee en de waarschuwing verschijnt opnieuw. Flie bewaart hem in de auditgeschiedenis.',
  'planZones.withdrawReason': 'Reden (optioneel)',
  'planZones.withdrawSave': 'Intrekken',
  'planZones.withdrawDone': 'Dagpas ingetrokken.',
  'planZones.error.withdrawn': 'Dit is al ingetrokken.',
  'planZones.error.withdrawReason': 'Houd de reden op hoogstens 200 tekens.',
  'planZones.recordDerogation': 'Afwijking of vergunning invullen',
  'planZones.derogationHint':
    'Vul ze pas in als de overheid ze heeft toegekend, met de eerste en de laatste dag van de beslissing. Een aanvraag die nog loopt, telt niet. Flie controleert de beslissing niet.',
  'planZones.firstDay': 'Eerste dag',
  'planZones.lastDay': 'Laatste dag',
  'planZones.derogationSave': 'Opslaan',
  'planZones.derogation': 'Afwijking of vergunning ingevuld van {from} tot en met {to}.',
  'planZones.derogationRef':
    'Afwijking of vergunning ingevuld van {from} tot en met {to}: {reference}',
  'planZones.derogationDone': 'Afwijking of vergunning ingevuld.',
  'planZones.derogationWithdraw': 'Afwijking of vergunning intrekken',
  'planZones.derogationWithdrawHint':
    'Trek ze in als ze per vergissing is ingevuld. De waarschuwing verschijnt dan opnieuw. Flie bewaart ze in de auditgeschiedenis.',
  'planZones.derogationWithdrawn': 'Afwijking of vergunning ingetrokken.',
  'planZones.error.lastDay': 'De laatste dag kan niet voor de eerste dag liggen.',
  'crewMessages.title': 'Berichten voor de ploeg',
  'crewMessages.waiting': '{count} te bevestigen',
  'crewMessages.offline': 'Geen verbinding: dit zijn de berichten van je vorige bezoek.',
  'crewMessages.kind.instruction': 'Instructie',
  'crewMessages.kind.safety': 'Veiligheid',
  'crewMessages.untranslated':
    'Niet vertaald in het {language}. Dit is het origineel in het {original}.',
  'crewMessages.otherVersions': 'Lezen in:',
  'crewMessages.confirm': 'Ik heb dit gelezen',
  'crewMessages.confirmOnline':
    'Maak verbinding om te bevestigen: Flie noteert het tijdstip waarop het je bevestiging ontvangt.',
  'crewMessages.confirmedAt': 'Je bevestigde op {time}, in het {language}.',
  'crewMessages.showIn': 'Berichten tonen in',
  'crewMessages.appLanguage': 'De taal van de app ({language})',
  'crewMessages.showInHint':
    'Alleen op deze telefoon bewaard. Een bericht zonder jouw taal toont het origineel.',
  'crewMessages.siteTitle': 'Berichten voor de ploeg',
  'crewMessages.intro':
    'Stuur een instructie of veiligheidsnota naar wie hier vandaag of morgen werkt. Voeg de versies toe die je ploeg leest; Flie vertaalt niets.',
  'crewMessages.none': 'Geen berichten in de laatste 14 dagen.',
  'crewMessages.versions': 'In: {languages}',
  'crewMessages.confirmedCount': '{confirmed} van {total} bevestigd',
  'crewMessages.noLogin': 'geen login: zeg het persoonlijk',
  'crewMessages.readAt': 'gelezen op {time}, in het {language}',
  'crewMessages.notYet': 'nog niet bevestigd',
  'crewMessages.sentTo': 'verstuurd',
  'crewMessages.new': 'Nieuw bericht',
  'crewMessages.day': 'Voor de ploeg van',
  'crewMessages.today': 'Vandaag',
  'crewMessages.tomorrow': 'Morgen',
  'crewMessages.kind': 'Soort',
  'crewMessages.writtenIn': 'Geschreven in',
  'crewMessages.text': 'Bericht',
  'crewMessages.translationLanguage': 'Versie {number}: taal',
  'crewMessages.translationText': 'Bericht in het {language}',
  'crewMessages.removeTranslation': 'Verwijderen',
  'crewMessages.removeTranslationFor': 'De versie in het {language} verwijderen',
  'crewMessages.addTranslation': 'Een versie in een andere taal toevoegen',
  'crewMessages.instructionsNote':
    'Ontvangers die die dag voor een andere onderneming werken: {count} ({employers}). Geen overeenkomst in de ketting van het project van deze werf waarbij uw onderneming partij is, vermeldt dat ze de instructies bepaalt die u hun mag geven. Instructies aan werknemers van een andere werkgever mogen alleen als een schriftelijke overeenkomst tussen beide ondernemingen ze uitdrukkelijk en gedetailleerd bepaalt; de verplichtingen inzake welzijn op het werk, zoals veiligheidsinstructies, vallen erbuiten (wet van 24 juli 1987, art. 31). Een beheerder kan de clausule vastleggen in de ketting van het project onder Werven. U kunt het bericht toch versturen; Flie beslist niets, en dit is niet door een specialist nagekeken.',
  'crewMessages.translateHint':
    'Typ of plak elke versie zelf, of laat ze nakijken door iemand die de taal spreekt. Heeft deze browser een ingebouwde vertaler, dan kan die op dit toestel een versie voorstellen; lees en verbeter ze voor je verstuurt. Een verstuurd bericht kan niet meer veranderen.',
  'crewMessages.dutch':
    'Heeft je bedrijf een exploitatiezetel in het Nederlandse taalgebied? Dan moeten schriftelijke instructies aan het personeel in het Nederlands zijn (Vlaams decreet van 19 juli 1973, art. 2, 4 en 5): voeg een Nederlandse versie toe naast die welke je ploeg leest. Vraag het je adviseur voor Brussel, Wallonië en gemeenten met een bijzondere taalregeling.',
  'crewMessages.duplicateLanguage': 'Elke taal kan maar één versie hebben.',
  'crewMessages.emptyTranslation': 'Vul elke versie in, of verwijder de lege.',
  'crewMessages.askConfirmation': 'Vraag iedereen te bevestigen dat ze het lazen',
  'crewMessages.send': 'Naar de ploeg sturen',
  'crewMessages.sentNotice': 'Verstuurd naar {count} personen.',
  'crewMessages.error.no-crew': 'Er is die dag niemand anders aan deze werf toegewezen.',
  // Ground works and utility plans (BC27, ADR 0066).
  'groundWorks.title': 'Grondwerken en leidingplannen',
  'groundWorks.back': 'Terug',
  'groundWorks.offline':
    'Geen verbinding: je ziet wat deze telefoon het laatst zag. Wat je nu vastlegt, wordt verstuurd zodra er weer verbinding is.',
  'groundWorks.recordTitle': 'Mechanische grondwerken',
  'groundWorks.recordHint':
    'Door het kantoor ingevuld vanuit de planaanvraag (KLIP in Vlaanderen). Flie raadpleegt geen plannendienst, bewaart geen plannen en beslist niet of het werk mag starten.',
  'groundWorks.flagged': 'Deze opdracht omvat mechanische grondwerken',
  'groundWorks.reference': 'Referentie van de planaanvraag',
  'groundWorks.requestedOn': 'Plannen aangevraagd op',
  'groundWorks.plansReceivedOn': 'Plannen ontvangen op',
  'groundWorks.notRecorded': 'Niet ingevuld',
  'groundWorks.save': 'Bewaren',
  'groundWorks.saved': 'Bewaard.',
  'groundWorks.updated': 'Laatst gewijzigd door {name} op {date}.',
  'groundWorks.findingsTitle': 'Onverwachte kabels en leidingen',
  'groundWorks.findingsHint':
    'Leg een kabel of leiding vast die niet op de plannen stond, of niet waar de plannen ze toonden. Ze blijft op deze telefoon en wordt verstuurd zodra er verbinding is.',
  'groundWorks.noFindings': 'Niets vastgelegd bij deze opdracht.',
  'groundWorks.newFinding': 'Kabel of leiding vastleggen',
  'groundWorks.installation': 'Wat werd gevonden',
  'groundWorks.installation.electricity': 'Elektriciteitskabel',
  'groundWorks.installation.gas': 'Gasleiding',
  'groundWorks.installation.water': 'Waterleiding',
  'groundWorks.installation.sewer': 'Riolering',
  'groundWorks.installation.telecom': 'Telecomkabel',
  'groundWorks.installation.other': 'Andere kabel of leiding',
  'groundWorks.installation.unknown': 'Niet gekend',
  'groundWorks.situation': 'Vergeleken met de plannen',
  'groundWorks.situation.not-on-plan': 'Niet op de plannen',
  'groundWorks.situation.elsewhere': 'Niet waar de plannen ze toonden',
  'groundWorks.elsewhereBy': '{cm} cm van waar de plannen ze toonden',
  'groundWorks.offset': 'Afstand tot de plannen (cm, indien gemeten)',
  'groundWorks.damagedField': 'Ze werd beschadigd',
  'groundWorks.damaged': 'Beschadigd',
  'groundWorks.note': 'Opmerking (optioneel)',
  'groundWorks.withPhoto': 'Foto toevoegen',
  'groundWorks.photoChosen': 'Foto toegevoegd',
  'groundWorks.recordFinding': 'Vastleggen',
  'groundWorks.recordedNotice': 'Vastgelegd. Het wordt verstuurd zodra er verbinding is.',
  'groundWorks.recorded': 'Vastgelegd door {name}, {date}',
  'groundWorks.waiting': 'Wacht om te versturen',
  'groundWorks.photoAlt': 'Foto {n} van vaststelling {finding}',
  'groundWorks.notTold': 'Nog niemand verwittigd volgens Flie',
  'groundWorks.told': '{whom} verwittigd op {date} (vastgelegd door {name})',
  'groundWorks.recordTold': 'Vastleggen wie we verwittigden',
  'groundWorks.correctTold': 'Verbeteren wie we verwittigden',
  'groundWorks.toldWhom': 'Verwittigde organisatie',
  'groundWorks.toldWhomHint':
    'De netbeheerder of dienst, bijvoorbeeld zijn storingslijn. Geen naam van een persoon.',
  'groundWorks.toldAt': 'Verwittigd op',
  'groundWorks.toldSaved': 'Vastgelegd wie het kantoor verwittigde.',
  'groundWorks.notSent': 'Een vaststelling werd niet verstuurd: {reason}',
  'groundWorks.workerLink': 'Onverwachte kabel of leiding?',
  'groundWorks.siteLink': 'Grondwerken en leidingplannen',
  'groundWorks.siteLinkMarked': 'Mechanische grondwerken',
  'fire.siteLink': 'Bij een klant in bedrijf of brandgevaar',
  'installed.siteLink': 'Geplaatste toestellen en meldingen',
  'installed.title': 'Geplaatste toestellen',
  'installed.off':
    'Uw bedrijf houdt geplaatste toestellen niet bij in Flie. Een beheerder kan dat inschakelen bij de bedrijfskeuzes.',
  'installed.noRegion':
    'Deze werf heeft nog geen gewest. Flie kan dus niet zeggen welke melding nodig is. Noteer het gewest bij de werf.',
  'installed.list': 'Bij deze werkbon',
  'installed.on': 'geplaatst op {date}',
  'installed.sent': 'Gemarkeerd als verstuurd op {date}',
  'installed.changedAfterSent': 'Gewijzigd nadat het verstuurd was',
  'installed.missing': 'Ontbreekt nog: {list}',
  'installed.edit': 'Wijzigen',
  'installed.remove': 'Verwijderen',
  'installed.removeSure': 'Definitief verwijderen',
  'installed.removed': 'Verwijderd.',
  'installed.cancel': 'Annuleren',
  'installed.add': 'Toestel toevoegen',
  'installed.change': 'Toestel wijzigen',
  'installed.device': 'Soort toestel',
  'installed.device.solar': 'Zonnepanelen',
  'installed.device.battery': 'Batterij',
  'installed.device.heat-pump': 'Warmtepomp',
  'installed.device.charging-point': 'Laadpunt',
  'installed.device.oil-boiler': 'Stookolieketel',
  'installed.installedOn': 'Geplaatst op',
  'installed.inServiceOn': 'In dienst sinds',
  'installed.placement': 'Nieuw of een uitbreiding?',
  'installed.placement.new': 'Nieuwe installatie',
  'installed.placement.extension': 'Uitbreiding van een bestaande',
  'installed.ean': 'EAN-code van de aansluiting',
  'installed.eanHint': '18 cijfers, op de energiefactuur van de klant. Al getypt: {count}.',
  'installed.inverterVa': 'Vermogen omvormer (kVA)',
  'installed.panelsWp': 'Vermogen zonnepanelen (kWp)',
  'installed.capacityWh': 'Bruikbare capaciteit (kWh)',
  'installed.powerW': 'Vermogen (kW)',
  'installed.customer': 'Klant',
  'installed.customerHint':
    'Voor een particulier: voor- en achternaam. Voor een bedrijf: een naam of een btw-nummer. Ook een e-mailadres of een telefoonnummer.',
  'installed.boiler.flanders':
    'Vlaanderen: geen stookolieketel in een nieuwbouw of ingrijpende energetische renovatie met een vergunning aangevraagd vanaf 1 januari 2022. In andere gebouwen alleen als er geen aardgasnet in de straat is of als het gebouw er niet op aangesloten kan worden (Energiedecreet, art. 11.1/1.3).',
  'installed.boiler.brussels':
    'Brussel: sinds 1 juni 2025 mag een nieuwe ketel op vloeibare brandstof alleen op hernieuwbare vloeibare brandstof werken, met een rendement en deeltjesuitstoot gelijkwaardig aan een gascondensatieketel. Nieuwbouw met een vergunning aangevraagd vanaf 1 januari 2025 verwarmt alleen met elektriciteit of hernieuwbare energie. Er zijn afwijkingen: vraag het aan Leefmilieu Brussel (Brussels wetboek van lucht, klimaat en energie, art. 2.2.28).',
  'installed.boiler.wallonia':
    'Wallonië: vanaf 1 januari 2031 mag er geen stookolieketel meer geplaatst worden in een bestaand gebouw (decreet over de energieprestatie van gebouwen, art. 71/1, ingevoegd door het decreet van 2 juli 2026). Vraag het gewest naar de regels voor nieuwbouw.',
  'installed.customerName': 'Naam of bedrijf',
  'installed.customerFirstName': 'Voornaam',
  'installed.customerEmail': 'E-mail',
  'installed.customerPhone': 'Telefoon',
  'installed.customerVat': 'Btw-nummer',
  'installed.route': 'Hoe verneemt Fluvius het?',
  'installed.route.own-list': 'Wij zetten het op onze maandlijst; de klant meldt het ook zelf aan',
  'installed.route.in-customer-name': 'Wij doen de volledige aanmelding in naam van de klant',
  'installed.route.customer-declares': 'Nog niet beslist, of de klant begint eraan',
  'installed.more': 'Merk, serienummer en keuring',
  'installed.make': 'Merk',
  'installed.model': 'Model',
  'installed.serial': 'Serienummer',
  'installed.inspectedOn': 'Gekeurd op',
  'installed.inspectionReport': 'Verslagnummer',
  'installed.inspectorVat': 'Btw-nummer van het keuringsorganisme',
  'installed.noNational':
    'Typ nooit een rijksregisternummer. Flie vraagt het niet en laat het uit elke lijst weg.',
  'installed.sheet.title': 'Blad voor de klant: wat u zelf nog moet aangeven',
  'installed.sheet.hint':
    'Gemaakt uit wat hierboven bewaard is. Druk het af of bewaar het als pdf.',
  'installed.gap.installedOn': 'dag van plaatsing',
  'installed.gap.address': 'adres van de werf',
  'installed.gap.ean': 'EAN-code',
  'installed.gap.eanLength': 'EAN-code heeft geen 18 cijfers',
  'installed.gap.placement': 'nieuw of uitbreiding',
  'installed.gap.inServiceOn': 'dag van indienststelling',
  'installed.gap.inverter': 'vermogen omvormer',
  'installed.gap.panels': 'vermogen zonnepanelen',
  'installed.gap.capacity': 'bruikbare capaciteit',
  'installed.gap.power': 'vermogen',
  'installed.gap.customer': 'naam of btw-nummer van de klant',
  'installed.gap.contact': 'e-mail of telefoon van de klant',
  'installed.error.stale': 'Iemand anders bewaarde dit toestel eerst. U ziet nu wat er bewaard is.',
  'installed.error.tooMany': 'Deze werkbon heeft al 50 toestellen.',
  'installed.error.future': 'Deze dag moet nog komen.',
  'installed.error.sentOn': 'Bij een referentie hoort de dag van verzending.',
  'installed.error.amount': 'Typ een getal zoals 4,6.',
  'installed.error.ean': 'De EAN-code heeft alleen cijfers, hoogstens 18.',
  'installed.error.inspectorVat': 'Het btw-nummer van het keuringsorganisme klopt niet.',
  'installed.error.customerVat': 'Het btw-nummer van de klant klopt niet.',
  'installed.error.customerEmail': 'Het e-mailadres van de klant klopt niet.',
  'notices.title': 'Meldingen als installateur',
  'notices.hint':
    'Wat u plaatste: in Vlaanderen per maand voor Fluvius en per kwartaal voor het energieagentschap VEKA, in Brussel per opdracht voor Sibelga. In Wallonië ziet u wie nog zelf moet aangeven. U verstuurt alles zelf; Flie verstuurt niets.',
  'notices.elsewhere':
    'Vlaamse warmtepompen en laadpunten staan hier niet, en stookolieketels buiten Vlaanderen ook niet. Het blad voor de klant op de werkopdracht zegt wat bekend is. Toestellen worden {years} jaar bewaard.',
  'notices.list.fluvius': 'Zonnepanelen en batterijen voor Fluvius: {period}',
  'notices.list.veka': 'Stookolieketels voor VEKA: {period}',
  'notices.list.sibelga': 'Brussel, te melden aan Sibelga: {period}',
  'notices.list.wallonia': 'Wallonië, de klant geeft zelf aan: {period}',
  'notices.period.none': 'nog geen dag',
  'notices.period.quarter': 'kwartaal {quarter} van {year}',
  'notices.noDay': 'Noteer de dag van plaatsing om ze op een lijst te zetten.',
  'notices.allSent': 'Alles is gemarkeerd als verstuurd.',
  'notices.open': 'Niet gemarkeerd als verstuurd: {count}.',
  'notices.running':
    'Niet gemarkeerd als verstuurd: {count}. Deze periode loopt nog; er kan nog bij komen.',
  'notices.fluvius':
    'Fluvius beschrijft zijn bestand alleen voor zonnepanelen: geef batterijen één voor één in op het portaal. Na een bestand of een gedeeltelijke melding moet de klant ook nog zelf aanmelden.',
  'notices.fileHint':
    'Vergelijk het bestand eerst met de voorbeeldlijst in het portaal: Fluvius publiceert de precieze kolomnamen, datumvorm en scheidingstekens niet. Het rijksregisternummer blijft leeg, want Flie bewaart dat nooit. Bewaar het bestand niet in Excel: dat kan de EAN-codes veranderen.',
  'notices.veka':
    'VEKA vraagt de datum, de plaats en de installateur. Tweedehandse ketels en ketellichamen tellen ook mee.',
  'notices.sibelga':
    'Sibelga vraagt een melding per opdracht, geen lijst. Het Brusselse reglement noemt de installateur samen met de klant: zonnepanelen, laadpunten en voor de zekerheid batterijen vóór de plaatsing (art. 3.25, § 7, en 3.71, § 3), en alles vóór de indienststelling (art. 2.5). Datzelfde artikel noemt ook dertig dagen erna; wat voorgaat, is niet duidelijk. Is er nog niets gemeld, doe het dan meteen. Zonnepanelen boven 10,8 kW, een grotere batterij, en laadpunten boven 25 kVA samen of die terugleveren, vragen eerst een werkaanvraag.',
  'notices.wallonia':
    'In Wallonië vraagt het technisch reglement de melding aan de klant (art. I.15, § 1), vóór de ingebruikname: zonnepanelen, batterijen, laadpunten, en warmtepompen vanaf 4 kW warmtevermogen. Boven 10 kVA moet de netbeheerder de aansluiting eerst toestaan. Wij vonden geen plicht voor de installateur. Geef de klant het blad van de werkopdracht, en noteer hier de dag waarop de klant het aangaf. Volgens de CWaPE geldt deze tekst sinds 30 november 2026.',
  'notices.installer': 'Installateur: {name}',
  'notices.copy': 'Lijst kopiëren',
  'notices.copied': 'Gekopieerd.',
  'notices.copyFailed': 'Kopiëren lukte niet. Selecteer de lijst en kopieer ze zelf.',
  'notices.download': 'Bestand voor Fluvius downloaden (zonnepanelen: {count})',
  'notices.linkFluvius': 'Pagina van Fluvius openen (nieuw tabblad)',
  'notices.linkVeka': 'Pagina van VEKA openen (nieuw tabblad)',
  'notices.linkSibelga': 'De pagina van Sibelga openen (nieuw tabblad)',
  'notices.sentOn': 'Verstuurd op',
  'notices.declaredOn': 'Door de klant aangegeven op',
  'notices.reference': 'Referentie (niet verplicht)',
  'notices.markSent': 'Markeren als verstuurd ({count})',
  'notices.marked': 'Gemarkeerd als verstuurd: {count}.',
  'notices.stale':
    'Iemand wijzigde ondertussen een toestel. Er is dus niets gemarkeerd. Controleer de lijst en probeer opnieuw.',
  'notices.none':
    'Nog geen toestel dat op een lijst hoort. Voeg ze toe op een werkopdracht, vanaf de pagina van de werf.',
  'notices.due.fluvius': '{period}, voor Fluvius: lijst niet gemarkeerd als verstuurd ({count})',
  'notices.due.veka': '{period}, voor VEKA: lijst niet gemarkeerd als verstuurd ({count})',
  'notices.due.sibelga': '{period}, voor Sibelga: niet als gemeld genoteerd ({count})',
  'notices.openPage': 'Lijsten openen',
  'fire.back': 'Terug naar de werf',
  'fire.title': 'Werken in het bedrijf van een klant',
  'fire.recordTitle': 'Deze werkbon',
  'fire.inBusiness':
    'In het bedrijf van een klant dat in gebruik blijft (winkel, fabriek, kantoor, school)',
  'fire.fireRisk': 'Dit werk kan brand veroorzaken',
  'fire.advice.home':
    'De regels over de vuurvergunning van een klant gelden voor bedrijven met werknemers. Uw eigen brandpreventie blijft nodig.',
  'fire.advice.abroad':
    'Deze werf ligt buiten België. Flie kent alleen de Belgische regels; vraag het aan uw preventieadviseur.',
  'fire.advice.noEmployees':
    'De regels over ondernemingen van buitenaf gelden voor een klant die er werknemers tewerkstelt (welzijnswet, art. 8). De klant of zijn verzekeraar kan toch een vuurvergunning vragen.',
  'fire.advice.otherContractors':
    'Op dit project staan nog andere aannemers: misschien gelden de regels voor bouwplaatsen in plaats van deze. Vraag het aan uw preventieadviseur.',
  'fire.advice.employsUnknown':
    'Vraag de klant of er werknemers in dienst zijn op deze plaats: alleen dan gelden deze regels.',
  'fire.advice.information':
    'Meld de klant de risico’s van uw werk, vraag zijn veiligheidsinformatie en geef die door aan de ploeg (welzijnswet, art. 10, § 1; codex welzijn op het werk, art. III.3-27).',
  'fire.advice.permission':
    'Brengt uw werk een extra brandrisico mee, dan geeft de klant eerst toestemming in een document dat de klant, zijn preventieadviseur en u ondertekenen (codex, art. III.3-28). De klant beslist of dat zo is. Niet nagekeken door een specialist.',
  'fire.employs': 'Heeft de klant hier werknemers?',
  'fire.employs.yes': 'Ja',
  'fire.employs.no': 'Nee',
  'fire.employs.unknown': 'Nog niet bekend',
  'fire.kinds': 'Soort werk',
  'fire.kind.welding': 'Lassen',
  'fire.kind.cutting': 'Snijbranden',
  'fire.kind.grinding': 'Slijpen',
  'fire.kind.soldering': 'Solderen',
  'fire.kind.open-flame': 'Open vlam',
  'fire.kind.other': 'Andere',
  'fire.risks': 'Risico’s die ons werk meebrengt',
  'fire.measures': 'Maatregelen die wij nemen',
  'fire.addAssessment': 'Verwijs naar de risicoanalyse “{subject}”',
  'fire.assessmentLine': 'Zie onze risicoanalyse “{subject}” van {date}.',
  'fire.papers': 'Wat er is uitgewisseld',
  'fire.risksSentOn': 'Onze risico’s bezorgd aan de klant op',
  'fire.informationReceivedOn': 'Veiligheidsinformatie van de klant ontvangen op',
  'fire.crewToldOn': 'Doorgegeven aan de ploeg op',
  'fire.tellCrew': 'Schrijf dit aan de ploeg',
  'fire.tellCrewHint':
    'Opent de ploegberichten van de werf met een eerste regel. Vul daar de instructies van de klant aan, verstuur het bericht en vul daarna hierboven de dag in. Bewaar deze pagina eerst.',
  'fire.crewMessage': '{work}: veiligheids- en brandinstructies van de klant:\n',
  'fire.signedOn': 'Ondertekende vuurvergunning ontvangen op',
  'fire.signedInfoOn': 'Ondertekend blad ontvangen op',
  'fire.validFrom': 'Geldig van',
  'fire.validUntil': 'Geldig tot en met',
  'fire.validHint':
    'Neem de dagen over van het ondertekende blad. De codex legt geen geldigheidsduur vast; verzekeraars vaak wel.',
  'fire.paperPlace': 'Waar het blad bewaard wordt',
  'fire.save': 'Opslaan',
  'fire.saved': 'Opgeslagen.',
  'fire.updated': 'Laatst gewijzigd door {name} op {date}.',
  'fire.noHold':
    'Niets wacht hierop: het werk kan altijd gepland worden en uren kunnen altijd geregistreerd worden.',
  'fire.sheet.title': 'Blad voor de klant',
  'fire.sheet.hint':
    'Uw deel is ingevuld met wat hierboven staat. De klant vult de rest met de hand in en iedereen tekent op papier. Of een elektronische handtekening volstaat, is niet bekend.',
  'fire.sheet.language': 'Taal van het blad',
  'fire.sheet.language.nl': 'Nederlands',
  'fire.sheet.language.fr': 'Frans',
  'fire.sheet.language.en': 'Engels',
  'fire.sheet.letter': 'Met een begeleidende brief die de klant vraagt om zijn deel in te vullen',
  'fire.sheet.print': 'Afdrukken',
  'fire.error.stale':
    'Iemand anders heeft dit eerst opgeslagen. Dit is wat die persoon opsloeg; doe uw wijziging opnieuw.',
  'fire.error.future': 'Voor wat al gedaan is, is een dag in het verleden of vandaag nodig.',
  'fire.error.beforeStart': '“Geldig tot en met” kan niet vóór “geldig van” liggen.',
  'groundWorks.openFindings': '{count} niet gemeld',
  'groundWorks.error.stale-version':
    'Iemand wijzigde dit intussen. De pagina toont nu de laatste versie.',
  'groundWorks.error.mutation-reused':
    'Dit werd al met een andere inhoud verstuurd. Verwijder het en leg het opnieuw vast.',
  'groundWorks.error.too-many-findings': 'Deze opdracht heeft al 50 vaststellingen.',
  'groundWorks.error.too-many-photos': "Een vaststelling kan hoogstens 6 foto's hebben.",
  'groundWorks.error.future': 'Die dag of dat uur moet nog komen. Leg vast wat gebeurd is.',
  'groundWorks.error.before-request':
    'De plannen kunnen niet ontvangen zijn voor ze aangevraagd werden.',
  'groundWorks.error.before-notice':
    'De vervoerders kunnen niet antwoorden voor ze verwittigd werden.',
  'groundWorks.pipeline.near':
    'Werken binnen 15 meter van een vervoerleiding (zoals gas onder hoge druk of olie)',
  'groundWorks.pipeline.hint':
    'Vul in wat je bedrijf gedaan heeft. Flie contacteert geen vervoerder of meldpunt en zegt niet of het werk mag starten.',
  'groundWorks.pipeline.notifiedOn': 'Vervoerders verwittigd op',
  'groundWorks.pipeline.answeredOn': 'Antwoord van alle vervoerders ontvangen op',
  'groundWorks.pipeline.confirmedOn': 'Start telefonisch bevestigd op',
  'groundWorks.pipeline.findingsOn': 'Document van vaststelling ondertekend op',
  'groundWorks.pipeline.answersEnd':
    'De vervoerders hebben vijftien werkdagen om te antwoorden: tot {date}.',
  'groundWorks.pipeline.confirmBy':
    'Bevestig de start telefonisch aan de vervoerders, uiterlijk op {date}: minstens drie werkdagen vóór de geplande dag.',
  'groundWorks.pipeline.count':
    'Koninklijk besluit van 21 september 1988, art. 4. Het besluit zegt niet wat een werkdag is; Flie telt zaterdagen, zondagen en feestdagen niet mee. Niet gevalideerd door een specialist.',
  'groundWorks.pipeline.title': 'Bij een vervoerleiding',
  'groundWorks.pipeline.onSite':
    'Het document van vaststelling, ondertekend door de vervoerder en de aannemer, moet altijd op de werf te raadplegen zijn. Laat de markering van de leiding staan.',
  'groundWorks.pipeline.source':
    'Koninklijk besluit van 21 september 1988, art. 5. Vraag het document aan het kantoor. Niet gevalideerd door een specialist.',
  'groundWorks.gas.near': 'Werken bij een distributieleiding voor aardgas in Vlaanderen',
  'groundWorks.gas.title': 'Bij een gasleiding (Vlaanderen)',
  'groundWorks.gas.plans':
    'Start niet voor de KLIP-plannen er zijn, en houd ze op de werf zolang het werk duurt (art. 42 en 46).',
  'groundWorks.gas.brief': 'Wie graaft, kent deze stappen vóór de eerste sleuf (art. 47).',
  'groundWorks.gas.trench':
    'Bepaal de juiste ligging met proefsleuven, alleen met handwerktuigen gegraven (art. 42).',
  'groundWorks.gas.machines':
    'Graaf niet machinaal vlak naast de leiding als ze daardoor beschadigd kan raken, tenzij er een aangepaste bescherming is (art. 48, § 5).',
  'groundWorks.gas.mismatch':
    'De plannen kloppen niet met wat je ziet: verwittig meteen de distributienetbeheerder (art. 43).',
  'groundWorks.gas.unknown':
    'Je vindt een leiding die niet op de plannen staat: de beheerders in de zone worden gecontacteerd om ze te herkennen (art. 44).',
  'groundWorks.gas.damage':
    'Elke schade, ook aan de bekleding: verwittig meteen de distributienetbeheerder (art. 50 en 53).',
  'groundWorks.gas.source':
    'Besluit van de Vlaamse Regering van 29 mei 2026 over aardgasdistributie, hoofdstuk 8, van kracht sinds 26 juli 2026. Een selectie, niet de volledige tekst. Niet gevalideerd door een specialist.',
  'groundWorks.walloon':
    'Wallonië: wie de werken uitvoert, verwittigt uiterlijk binnen 24 uur de bouwheer (maître de l’ouvrage), de coördinator-piloot en de houder van de vergunning voor de uitvoering van de werf, wanneer een installatie gevonden wordt die niet op de documenten staat of niet op de aangegeven plaats ligt (decreet van 30 april 2009, art. 34, § 1, van kracht sinds 1 april 2018). Geldt voor werven onder, op of boven wegen en waterlopen. Niet gevalideerd door een specialist.',
  'groundWorks.receivedAt':
    'Flie ontving deze vaststelling op {date}. De 24 uur lopen vanaf de ontdekking, die Flie niet kent.',
  'groundWorks.early':
    'Meer dan 40 werkdagen vóór de geplande dag aangevraagd; het KLIP-decreet vraagt de planaanvraag ten vroegste 40 werkdagen op voorhand (art. 8). Niet gevalideerd door een specialist.',
  'groundWorks.registration':
    'Geen plannen aanvragen, of te laat, kan ook leiden tot de schorsing of opheffing van de KLIP-registratie van een professionele planaanvrager (besluit van de Vlaamse Regering van 20 maart 2009, art. 4, § 2). Een AI-lezing; geen jurist keek ze na.',
  'snags.title': 'Opleverpunten',
  'snags.titleFor': 'Opleverpunten op {site}',
  'snags.cardTitle': 'Opleverpunten',
  'snags.cardHint':
    'Gebreken die voor de oplevering hersteld moeten zijn, per werf waar je vandaag bent.',
  'snags.show': 'Opleverpunten openen',
  'snags.hide': 'Opleverpunten sluiten',
  'snags.openCount': '{count} open',
  'snags.fixedCount': '{count} hersteld, te aanvaarden',
  'snags.acceptedCount': '{count} aanvaard',
  'snags.projectOpen': '{count} open op het hele project',
  'snags.offline':
    'Geen verbinding: dit is de lijst van je vorige bezoek. Nieuwe punten en wijzigingen worden verstuurd zodra je weer online bent.',
  'snags.rejected': 'Een wijziging werd niet aanvaard: {reason}',
  'snags.waiting': 'wacht om te versturen',
  'snags.recorded': 'Genoteerd door {name} op {date}',
  'snags.workOrder': 'werkbon {title}',
  'snags.photoAlt': 'Foto {n} van het punt bij {location}',
  'snags.responsible': 'Te herstellen door',
  'snags.responsibleIs': 'Hersteld door {name}',
  'snags.nobody': 'nog niemand aangeduid',
  'snags.ownCompany': '{name} (ons bedrijf)',
  'snags.none': 'Nog geen opleverpunten genoteerd.',
  'snags.new': 'Een opleverpunt noteren',
  'snags.location': 'Waar',
  'snags.description': 'Wat is er mis',
  'snags.linkWorkOrder': 'Werkbon',
  'snags.withPhoto': 'Foto toevoegen',
  'snags.photoChosen': 'Foto toegevoegd, wijzigen',
  'snags.record': 'Punt noteren',
  'snags.recordedNotice': 'Punt genoteerd. Het wordt verstuurd zodra er verbinding is.',
  'snags.printSite': 'Opleverlijst afdrukken',
  'snags.printProject': 'Lijst van het project afdrukken',
  'snags.handoverTitle': 'Opleverpunten bij de oplevering',
  'snags.printedOn': 'Afgedrukt op {date}.',
  'snags.state': 'Stand',
  'snags.photos': "Foto's",
  'snags.since': 'sinds {date}',
  'snags.summary': '{open} open, {fixed} hersteld en te aanvaarden, {accepted} aanvaard.',
  'snags.knownDefects':
    'De verplichte tienjarige verzekering sluit gebreken uit die zichtbaar zijn of die de verzekerde kent bij de voorlopige oplevering (wet van 31 mei 2017, art. 3, 5°). Bewaar de lijst die je die dag afdrukt. Flie trekt er geen juridisch besluit uit. Niet gevalideerd door een specialist.',
  'snags.noLegal':
    'Een lijst die in Flie wordt bijgehouden voor de oplevering. Het is geen formele aanvaarding van de werken.',
  'snags.state.open': 'Open',
  'snags.state.fixed': 'Hersteld',
  'snags.state.accepted': 'Aanvaard',
  'snags.action.assign': 'Aanduiden wie herstelt',
  'snags.action.fix': 'Hersteld',
  'snags.action.accept': 'Aanvaarden',
  'snags.action.reopen': 'Heropenen',
  'snags.error.site-archived': 'Deze werf is gearchiveerd.',
  'snags.error.too-many-snags': 'Deze werf heeft al 500 opleverpunten.',
  'snags.error.snag-accepted': 'Dit punt is al aanvaard.',
  'snags.error.too-many-photos': "Dit punt heeft al 6 foto's.",
  'snags.error.stale-version': 'Iemand heeft dit punt intussen gewijzigd. Bekijk het opnieuw.',
  'snags.error.invalid-transition': 'Dit punt staat niet meer in die stand.',
  'snags.printFor': 'Afdrukken voor',
  'snags.printAll': 'Alle bedrijven',
  'snagLinks.title': 'Links voor onderaannemers',
  'snagLinks.intro':
    'Stuur een onderaannemer een link naar de opleverpunten die hij op deze werf moet herstellen. Hij toont waar elk punt is, wat er mis is, de stand, datums en foto’s, niets over andere bedrijven of personen, en laat geen wijzigingen toe.',
  'snagLinks.employer': 'Bedrijf',
  'snagLinks.choose': 'Kies een bedrijf',
  'snagLinks.employerOption': '{name} ({count} punten)',
  'snagLinks.noEmployers':
    'Op deze werf is nog geen ander bedrijf aangeduid om een punt te herstellen. Duid eerst aan wie een punt herstelt.',
  'snagLinks.labelHint': 'Bijvoorbeeld naar wie je hem stuurt. De onderaannemer ziet dit niet.',
  'snagLinks.ready':
    'Iedereen met deze link ziet de opleverpunten van dit bedrijf op deze werf en hun foto’s, deel hem dus alleen met dat bedrijf. Flie stuurt geen e-mail. De link wordt alleen nu getoond.',
  'snagLinks.url': 'Link naar opleverpunten “{label}”',
  'snagLinks.for': 'voor {company}',
  'snagLinks.error.no-snags': 'Dit bedrijf heeft geen opleverpunten op deze werf.',
  'snagLink.title': 'Opleverpunten op {site}',
  'snagLink.intro': '{company} deelt de opleverpunten die {employer} op deze werf moet herstellen.',
  'snagLink.recorded': 'genoteerd op {date}',
  'snagLink.none': 'Op deze werf staan op dit moment geen punten op naam van je bedrijf.',
  'snagLink.readOnly':
    'Deze pagina toont alleen de opleverpunten. Om een punt als hersteld te melden of er een vraag over te stellen, neem contact op met {company}.',
  'crewMessages.error.too-many-messages': 'Deze werf heeft die dag al 20 berichten.',
  'sharedPhotos.title': 'Foto’s',
  'sharedPhotos.none': 'Er zijn nog geen foto’s gedeeld.',
  'sharedPhotos.alt': 'Foto {n} op {site}',
  'sharedPhotos.unavailable': 'Deze foto kon niet worden geladen.',
  'dossier.title': 'Dossier',
  'dossier.hint':
    'Documenten die aantonen wie voor wie werkt op je werven. Flie bewaart referenties en datums, geen kopieën, en beslist niet welke documenten verplicht zijn.',
  'dossier.reminder':
    'Documenten die binnen 30 dagen aflopen (arbeidsvergunningen: 120 dagen): {ending}. Afgelopen: {ended}.',
  'dossier.renewPermitBy':
    'Vraag de hernieuwing aan uiterlijk op {day}: twee maanden voor het einde, de laatste dag in Vlaanderen en Wallonië. Voor sommige vergunningen is dat één maand; de termijn voor Brussel is niet gevonden.',
  'dossier.own': 'ons bedrijf',
  'dossier.onward':
    'Geeft verder werk in onderaanneming op: {projects}. In de bouw mag een onderaannemer niet het geheel van zijn overeenkomst doorgeven, en ook niet alleen de coördinatie behouden (wet van 15 mei 2024, art. 147). Ga na of dit bedrijf zelf een deel uitvoert; het contract kan meer beperken.',
  'dossier.companyDocuments': 'Documenten van het bedrijf',
  'dossier.postingOf': 'Hoe {name} tewerkgesteld is',
  'dossier.posting': 'Tewerkgesteld als',
  'dossier.posting.unknown': 'Niet ingevuld',
  'dossier.posting.domestic': 'In België tewerkgesteld',
  'dossier.posting.posted': 'Gedetacheerd naar België',
  'dossier.posting.exempt': 'Vrijgesteld, volgens de adviseur',
  'dossier.postingNote': 'Waarom vrijgesteld (optioneel)',
  'dossier.save': 'Opslaan',
  'dossier.cancel': 'Annuleren',
  'dossier.askAdviser':
    'Gedetacheerd naar België, zonder geldige {kinds} ingevuld. Een Limosa-melding moet gebeuren vóór een gedetacheerde werknemer start, tenzij een vrijstelling geldt, en je bedrijf moet melden wie het ontvangstbewijs (het formulier L-1) niet kan tonen. Vraag voor een A1 je adviseur.',
  'dossier.longPosting':
    'Vanaf {from}, als deze detachering langer dan twaalf maanden duurt, gelden meer Belgische loon- en arbeidsvoorwaarden. Stuurt de detacherende werkgever uiterlijk op {notice} een gemotiveerde kennisgeving, dan wordt dat {later}. Vraag wat die van plan is.',
  'dossier.longPostingPassed':
    'Deze detachering duurt langer dan twaalf maanden: sinds {from} gelden meer Belgische loon- en arbeidsvoorwaarden, of vanaf {later} als de detacherende werkgever uiterlijk op {notice} een gemotiveerde kennisgeving stuurde. Vraag welke van de twee het is.',
  'dossier.longPostingLimit':
    'Geteld vanaf de start die hier geregistreerd is. Een eerdere detachering telt ook mee, net als de maanden van een gedetacheerde collega die deze persoon vervangt voor dezelfde taak op dezelfde plaats (wet van 5 maart 2002, art. 5, § 2).',
  'dossier.limosaSeen': 'Limosa-ontvangstbewijs gezien op',
  'dossier.limosaToday': 'Vandaag gezien',
  'dossier.limosaOf': 'Limosa-ontvangstbewijs van {name}',
  'dossier.limosaHint':
    'Alleen de dag wordt bewaard, niet het ontvangstbewijs. Loopt de melding af en gaat het werk door, vraag dan het nieuwe ontvangstbewijs.',
  'dossier.noWorkers':
    'Vandaag werkt niemand voor dit bedrijf en binnen 30 dagen begint er niemand.',
  'dossier.noRule':
    'Met de hand ingevuld. Flie verstuurt niets en controleert geen referentie bij een overheidsdienst.',
  'dossier.limosaService': 'Limosa openen',
  'dossier.kboService': 'De Kruispuntbank van Ondernemingen openen',
  'dossier.reference': 'Referentie (optioneel)',
  'dossier.validFrom': 'Geldig vanaf',
  'dossier.validUntil': 'Geldig tot (optioneel)',
  'dossier.checkedToday': 'Ik heb het origineel vandaag gezien',
  'dossier.change': 'Wijzigen',
  'dossier.changeOf': '{document} wijzigen',
  'dossier.withdraw': 'Intrekken',
  'dossier.withdrawOf': '{document} intrekken',
  'dossier.none': 'Geen documenten ingevuld.',
  'dossier.add': 'Een document toevoegen',
  'dossier.addButton': 'Toevoegen',
  'dossier.kind': 'Document',
  'dossier.kind.limosa': 'Limosa-melding',
  'dossier.kind.a1': 'A1-attest',
  'dossier.kind.work-permit': 'Arbeidskaart',
  'dossier.kind.qualification': 'Kwalificatie',
  'dossier.kind.liability-insurance': 'Aansprakelijkheidsverzekering',
  'dossier.kind.accident-insurance': 'Arbeidsongevallenverzekering',
  'dossier.kind.ten-year-insurance': 'Tienjarige aansprakelijkheidsverzekering',
  'dossier.kind.recognition': 'Erkenning als aannemer',
  'dossier.label.ten-year-insurance': 'Verzekeraar en ondernemingsnummer (optioneel)',
  'dossier.label.recognition': 'Categorie en klasse (optioneel)',
  'dossier.reference.ten-year-insurance': 'Polisnummer (optioneel)',
  'dossier.reference.recognition': 'Registratienummer (optioneel)',
  'dossier.hint.ten-year-insurance':
    'Voor werken aan een woning waarvoor een architect nodig is, geeft de aannemer het attest vóór de start aan de bouwheer en de architect (wet van 31 mei 2017, art. 12).',
  'dossier.hint.recognition':
    'Bij werken voor een overheid moet elke onderaannemer voor zijn deel aan de erkenningsregels voldoen (koninklijk besluit van 14 januari 2013, art. 78/1).',
  'dossier.kind.other': 'Ander',
  'dossier.label': 'Naam',
  'dossier.country': 'Uitgereikt door (optioneel)',
  'dossier.countryUnknown': 'Niet ingevuld',
  'dossier.issuedIn': 'uitgereikt in {country}',
  'dossier.fromOpen': 'vanaf {from}',
  'dossier.fromTo': '{from} tot {to}',
  'dossier.notChecked': 'origineel niet gezien',
  'dossier.checkedOn': 'origineel gezien op {date}',
  'dossier.validity.valid': 'Geldig',
  'dossier.validity.ending': 'Loopt binnenkort af',
  'dossier.validity.ended': 'Afgelopen',
  'dossier.validity.future': 'Nog niet geldig',
  'dossier.refused.too-many-documents':
    'Hoogstens 20 documenten per werknemer of bedrijf. Trek er eerst een in.',
  'dossier.refused.stale-version': 'Iemand heeft dit intussen gewijzigd; het is opnieuw ingelezen.',
  'dossier.refused.future': 'Die dag moet nog komen.',
  'dossier.refused.choice-off':
    'De keuze van je bedrijf om dit te registreren staat uit onder Instellingen, Keuzes van het bedrijf.',
  'dossier.refused.withdrawn': 'Dit document is ingetrokken.',
  'dossier.refused.label': 'Geef het document een naam.',
  'dossier.refused.validFrom': 'Vul de eerste geldige dag in.',
  'dossier.refused.validUntil': 'De laatste dag kan niet voor de eerste liggen.',
  'dossier.refused.field': 'Controleer de velden en probeer opnieuw.',
  'safety.title': 'Veiligheidskwalificaties',
  'safety.none': 'Geen veiligheidskwalificaties ingevuld.',
  'safety.add': 'Een veiligheidskwalificatie toevoegen',
  'safety.addFor': 'Een veiligheidskwalificatie toevoegen voor {name}',
  'safety.kind': 'Kwalificatie',
  'safety.kind.basic-safety': 'Basisveiligheidsopleiding (zoals VCA)',
  'safety.kind.work-at-height': 'Werken op hoogte',
  'safety.kind.scaffolding': 'Steigerbouw',
  'safety.kind.forklift': 'Heftruck',
  'safety.kind.crane': 'Kraan',
  'safety.kind.first-aid': 'Eerste hulp',
  'safety.kind.other': 'Andere',
  'safety.label': 'Naam van de opleiding (optioneel)',
  'safety.labelRequired': 'Naam van de opleiding',
  'safety.exemption': 'Dit is een vrijstelling',
  'safety.exemptionReason': 'Waarom vrijgesteld',
  'safety.exempt': 'Vrijgesteld',
  'safety.exemptBecause': 'vrijgesteld: {reason}',
  'safety.issuer': 'Uitgereikt door (optioneel)',
  'safety.reference': 'Nummer van het attest (optioneel)',
  'safety.obtainedOn': 'Behaald op',
  'safety.exemptFrom': 'Vrijgesteld vanaf',
  'safety.validUntil': 'Geldig tot (optioneel)',
  'safety.noFixedValidity':
    'Geen vaste datum in het koninklijk besluit; regelmatig herhalen, tenzij de werkgever kan aantonen dat de kennis actueel blijft door regelmatige of continue opleiding en informatieverstrekking, en door praktijkervaring (art. 50bis § 3). Arbeiders van PC 124: een opfrissing om de 10 jaar. Laat de laatste dag leeg, tenzij het attest er een vermeldt.',
  'safety.exemptionChoice': 'Grond (optioneel)',
  'safety.exemptionChoice.own': 'Eigen woorden',
  'safety.exemptionChoice.other-training':
    'Attest dat de kennis via een andere opleiding werd verworven (art. 50bis § 2), bewijs nodig',
  'safety.exemptionChoice.experience':
    'Minstens vijf jaar ervaring met werkzaamheden op tijdelijke of mobiele bouwplaatsen in de laatste tien jaar (art. 50bis § 2), bewijs nodig',
  'safety.exemptionChoice.established-abroad':
    'Werkgever of zelfstandige gevestigd in een andere EU-lidstaat die kan aantonen dat aan vergelijkbare, in een andere EU-lidstaat vastgestelde voorwaarden voor de basisveiligheidsopleiding is voldaan (art. 50septies), bewijs nodig',
  'safety.law.citation':
    'Koninklijk besluit van 25 januari 2001, art. 50bis tot 50septies, ingevoegd bij het koninklijk besluit van 7 april 2023, in werking op 15 april 2023',
  'safety.lack.none': '{kind}: niet ingevuld',
  'safety.lack.ended': '{kind}: afgelopen op {date}',
  'safety.lack.future': '{kind}: pas geldig vanaf {date}',
  'safety.lack.due':
    '{kind}: opleiding te volgen tegen {date}, binnen een maand na de eerste dag op een bouwplaats die Flie kent; startte de werknemer al eerder op bouwplaatsen, dan is de maand al voorbij',
  'safety.lack.dueFirst':
    '{kind}: werfinformatie nodig vóór de eerste dag; opleiding te volgen binnen een maand na de eerste dag op een bouwplaats die Flie kent, zo mogelijk vóór de start',
  'siteSafety.decreeAsks':
    'Het koninklijk besluit vraagt dit voor werknemers die bouwwerkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats: {kind} ({citation}). AI-lezing van de bewaarde tekst, geen juridisch advies. Een waarschuwing blokkeert nooit.',
  'safety.refresher.source':
    'Bron: cao PC 124 van 12 mei 2022, art. 11/1, ingevoegd bij de cao van 19 maart 2026 en algemeen verbindend verklaard bij koninklijk besluit van 3 september 2026 (Belgisch Staatsblad van 28 september 2026); voor arbeiders van werkgevers van PC 124; de cao treedt in werking op 1 april 2026 (art. 5) en is vanaf die dag bindend (wet van 5 december 1968, art. 32); AI-lezing, geen juridisch advies.',
  'safety.refresher.past': 'Opfrissing PC 124 te volgen sinds {date}.',
  'safety.refresher.soon': 'Opfrissing PC 124 te volgen binnen 30 dagen, tegen {date}.',
  'safety.refresher.later': 'Opfrissing PC 124 te volgen tegen {date}.',
  'safety.refresher.unknown-entry':
    'Eerste opfrissing PC 124 te volgen: onbekend, hangt af van wanneer de werknemer in de sector startte (uiterlijk op 31 december 2035 als dat vóór 1 april 2026 was, anders uiterlijk 10 jaar na de intrede).',
  'safety.refresher.not-known': 'Opfrissing PC 124: niet bekend dat ze geldt.',
  'safety.refresher.not-art6':
    'Opfrissing PC 124: onbekend, de ingevulde vrijstellingsgrond is geen grond van art. 6 van de cao PC 124.',
  'safety.refresher.early.by-2035':
    'Eerste opfrissing PC 124 te volgen: onbekend; uiterlijk op {date} als deze opleiding onder art. 6 valt. De opleiding is van vóór 1 april 2022; ze valt alleen onder art. 6 met een geldig VCA-certificaat of een door Constructiv afgegeven of gevalideerd getuigschrift of opleiding, en dat weet Flie niet. Is dat er, leg dan die grond vast.',
  'safety.refresher.early.after-entry':
    'Eerste opfrissing PC 124 te volgen: onbekend; 10 jaar na de intrede in de sector, uiterlijk op {date}, als deze opleiding onder art. 6 valt. De opleiding is van vóór 1 april 2022; ze valt alleen onder art. 6 met een geldig VCA-certificaat of een door Constructiv afgegeven of gevalideerd getuigschrift of opleiding, en dat weet Flie niet. Is dat er, leg dan die grond vast.',
  'safety.refresher.early.entry-unknown':
    'Eerste opfrissing PC 124 te volgen: onbekend; als deze opleiding onder art. 6 valt, hangt het af van wanneer de werknemer in de sector startte (uiterlijk op 31 december 2035 als dat vóór 1 april 2026 was, anders uiterlijk 10 jaar na de intrede). De opleiding is van vóór 1 april 2022; ze valt alleen onder art. 6 met een geldig VCA-certificaat of een door Constructiv afgegeven of gevalideerd getuigschrift of opleiding, en dat weet Flie niet. Is dat er, leg dan die grond vast.',
  'safety.refresher.newVca':
    'Een nieuw VCA-diploma geldt als opfrissing (art. 11/1 § 4); vul het in als opleiding met zijn datum.',
  'safety.sectorEntry': 'In de bouwsector gestart op (optioneel)',
  'safety.pc124': 'Arbeider onder PC 124',
  'safety.profileHint':
    'Duid een arbeider onder PC 124 aan om te zien wanneer de opfrissing van de sector te volgen is. Een gegeven van uw bedrijf; Flie controleert het niet.',
  'safety.profile': 'Opfrissing PC 124',
  'safety.exemptionChoice.sector-experience':
    'Minstens vijf jaar in de sector in de laatste tien jaar (cao PC 124, art. 6, gewijzigd op 14 september 2023), bewijs nodig',
  'safety.exemptionChoice.constructiv':
    'Attest van Constructiv of gevalideerde opleiding (cao PC 124, art. 6), bewijs nodig',
  'safety.exemptionChoice.vca-certificate':
    'Geldig VCA-certificaat (cao PC 124, art. 6), bewijs nodig',
  'safety.exemptionChoice.agency-safety-pass':
    'Uitzendkracht die voldoet aan de voorwaarden van artikel 3 van de cao van 4 december 2014 over uitzendarbeid in het bouwbedrijf (125614/CO/124), zoals een veiligheidspas van ten minste 16 uur (cao PC 124, art. 6), bewijs nodig',
  'safety.attestationDate': 'Vul de datum van het attest in als dag behaald.',
  'safety.noFixedDate':
    'geen vaste datum in het koninklijk besluit; regelmatig herhalen, tenzij de werkgever kan aantonen dat de kennis actueel blijft door regelmatige of continue opleiding en informatieverstrekking, en praktijkervaring',
  'safety.lack.infoFirst':
    '{kind}: werfinformatie nodig vóór de eerste dag op deze werf; het koninklijk besluit zegt niet of dat één keer of per werf is, dus Flie herinnert eraan per werf',
  'safety.lack.info':
    '{kind}: werfinformatie nodig vóór de eerste dag op deze werf ({date}); het koninklijk besluit zegt niet of dat één keer of per werf is, dus Flie herinnert eraan per werf',
  'safety.refused.too-many':
    'Deze werknemer heeft al 30 geldige veiligheidsgegevens. Trek er eerst een in.',
  'safety.refused.label': 'Geef de opleiding een naam.',
  'safety.refused.obtainedOn': 'Vul de dag in waarop ze behaald werd.',
  'safety.refused.exemptionReason': 'Geef de reden van de vrijstelling.',
  'siteSafety.title': 'Veiligheidskwalificaties op deze werf',
  'siteSafety.hint':
    'Kies welke kwalificaties je bedrijf hier vraagt. Dat is de keuze van je bedrijf: Behalve de basisveiligheidsopleiding hieronder zegt Flie niet welke opleiding de wet voor dit werk vraagt. De planning waarschuwt als een geplande werknemer er een mist; uren kunnen altijd geregistreerd worden.',
  'siteSafety.readHint':
    'Wat je bedrijf op deze werf vraagt, en hoe de ploeg er vandaag voor staat. Vraag het kantoor om in te vullen wat ontbreekt.',
  'siteSafety.required': 'Hier gevraagd door je bedrijf',
  'siteSafety.requiredList': 'Hier gevraagd: {kinds}.',
  'siteSafety.noneRequired': 'Je bedrijf vraagt geen veiligheidskwalificatie op deze werf.',
  'siteSafety.save': 'Opslaan',
  'siteSafety.saved': 'Opgeslagen.',
  'siteSafety.crew': 'Ploeg op {date}',
  'siteSafety.allHeld': 'Heeft wat gevraagd wordt',
  'siteSafety.lacks': 'Ontbreekt',
  'siteSafety.noCrew': 'Niemand is aan deze werf toegewezen.',
  'siteSafety.record': 'Kwalificaties invullen in het dossier',
  'siteSafety.temporaryMobile': 'Tijdelijke of mobiele bouwplaats?',
  'siteSafety.temporaryMobile.yes': 'Ja',
  'siteSafety.temporaryMobile.no': 'Nee',
  'siteSafety.temporaryMobile.unknown': 'Onbekend',
  'siteSafety.temporaryMobileHint': 'Een gegeven over deze werf. Eén tik bewaart het.',
  'siteSafety.lawUnknown':
    'Vul in of dit een tijdelijke of mobiele bouwplaats is, om te zien of het koninklijk besluit de basisveiligheidsopleiding vraagt.',
  'siteSafety.due': 'Te volgen',
  // Voorafgaande kennisgeving en veiligheidscoördinatie per werf (BC23, ADR 0046).
  // Risk assessments and toolbox talks per site (BC37, ADR 0089).
  'safetyRecords.title': 'Risicoanalyses en toolboxmeetings',
  'safetyRecords.hint':
    'Wat op deze werf geanalyseerd of besproken werd, en waar je het bewaart. Flie houdt geen kopie en geen aanwezigheidslijst bij. De codex over het welzijn op het werk vraagt een risicoanalyse voor de organisatie, per groep van werkposten en per persoon (art. I.2-6); Flie zegt niet of deze werf een eigen analyse nodig heeft.',
  'safetyRecords.none': 'Niets ingevuld voor deze werf.',
  'safetyRecords.group.risk-assessment': 'Risicoanalyses',
  'safetyRecords.group.toolbox-talk': 'Toolboxmeetings',
  'safetyRecords.kind': 'Soort',
  'safetyRecords.kind.risk-assessment': 'Risicoanalyse',
  'safetyRecords.kind.toolbox-talk': 'Toolboxmeeting',
  'safetyRecords.add': 'Risicoanalyse of toolboxmeeting invullen',
  'safetyRecords.addTalk': 'Toolboxmeeting invullen',
  'safetyRecords.subject': 'Onderwerp',
  'safetyRecords.subjectHint':
    'Het werk of het risico, zoals werken op het platte dak. Geen namen en niets over iemands gezondheid.',
  'safetyRecords.heldOn': 'Gehouden op',
  'safetyRecords.madeOn': 'Opgemaakt op',
  'safetyRecords.reviewOn': 'Opnieuw bekijken op (optioneel)',
  'safetyRecords.reference': 'Referentie, waar je het bewaart (optioneel)',
  'safetyRecords.save': 'Invullen',
  'safetyRecords.saved': 'Ingevuld.',
  'safetyRecords.heldShown': 'gehouden op {date}',
  'safetyRecords.madeShown': 'opgemaakt op {date}',
  'safetyRecords.reviewShown': 'opnieuw bekijken op {date}',
  'safetyRecords.referenceShown': 'referentie {reference}',
  'safetyRecords.recordedShown': 'ingevuld op {date}',
  'safetyRecords.reviewDue': 'Opnieuw te bekijken',
  'safetyRecords.remove': 'Verwijderen',
  'safetyRecords.removeOne': '“{subject}” verwijderen',
  'safetyRecords.confirmRemove':
    '“{subject}” verwijderen? Verwijder alleen een lijn die per vergissing werd ingevuld.',
  'safetyRecords.removed': 'Verwijderd.',
  'safetyRecords.siteArchived':
    'Deze werf is gearchiveerd, dus er kan niets meer voor ingevuld worden.',
  'safetyRecords.tooMany': 'Voor deze werf zijn al 300 lijnen ingevuld.',
  'safetyRecords.future': 'De dag kan niet na vandaag liggen.',
  'safetyRecords.window':
    'Je kunt een toolboxmeeting van vandaag of de zes dagen ervoor invullen. Vraag het kantoor om een vroegere in te vullen.',
  'safetyRecords.notSupervised':
    'Je was die dag geen werfleider van deze werf. Vraag het kantoor om ze in te vullen.',
  'safetyRecords.reviewOrder':
    'De dag om ze opnieuw te bekijken kan niet voor de dag van opmaak liggen.',
  'coordination.title': 'Voorafgaande kennisgeving en veiligheidscoördinatie',
  'coordination.hint':
    'Advies uit het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, berekend uit de feiten die hier zijn ingevuld. Dagen zijn kalenderdagen. Flie dient niets in, beslist niets en blokkeert niets, en geen specialist heeft deze lezing nagekeken.',
  'coordination.notice.title': 'Voorafgaande kennisgeving aan de arbeidsinspectie',
  'coordination.notice.likelyRisk':
    'Een voorafgaande kennisgeving lijkt nodig: een risicovolle werkzaamheid op een werf van meer dan vijf werkdagen (art. 45, 1°). Verstuur ze uiterlijk op {sendBy} en hang een kopie uit op de werf uiterlijk op {postBy} (art. 46). De bouwdirectie belast met de uitvoering, zoals de aannemer, verstuurt ze; zijn er meerdere, dan elke die als eerste begint (art. 45).',
  'coordination.notice.likelyRiskDays':
    'Een voorafgaande kennisgeving lijkt nodig: de risicovolle werkzaamheden duren samen {days} werkdagen, meer dan vijf (art. 45, 1°). Verstuur ze uiterlijk op {sendBy} en hang een kopie uit op de werf uiterlijk op {postBy} (art. 46). De bouwdirectie belast met de uitvoering, zoals de aannemer, verstuurt ze; zijn er meerdere, dan elke die als eerste begint (art. 45).',
  'coordination.notice.readings':
    'De genoteerde risicovolle werkzaamheden duren samen {days} werkdagen, niet meer dan vijf, maar de werf duurt langer. Art. 45, 1° kan over beide duren gaan. Vraag het na bij je preventieadviseur of de arbeidsinspectie.',
  'coordination.notice.likelySize':
    'Een voorafgaande kennisgeving lijkt nodig: de vermoedelijke omvang van art. 26, § 2 (art. 45, 2°). Verstuur ze uiterlijk op {sendBy} en hang een kopie uit op de werf uiterlijk op {postBy} (art. 46). De bouwdirectie belast met de uitvoering, zoals de aannemer, verstuurt ze; zijn er meerdere, dan elke die als eerste begint (art. 45).',
  'coordination.notice.notIndicated':
    'Volgens de ingevulde feiten voldoet de werf aan geen van beide gronden van art. 45 voor een voorafgaande kennisgeving.',
  'coordination.notice.unknown':
    'Onbekend of een voorafgaande kennisgeving nodig is (art. 45): een feit dat het beslist, is niet ingevuld.',
  'coordination.notice.recorded': 'Voorafgaande kennisgeving genoteerd als verstuurd op {date}.',
  'coordination.notice.recordedWithReference':
    'Voorafgaande kennisgeving genoteerd als verstuurd op {date}, referentie {reference}.',
  'coordination.notice.late':
    'Genoteerd als verstuurd minder dan 15 dagen voor de verwachte start. Art. 47 laat een mededeling met dezelfde gegevens, uiterlijk op de eerste dag, alleen toe voor onvoorziene en dringende werken of als de tijd tussen de opdracht en de start geen 15 dagen toelaat.',
  'coordination.notice.urgent':
    'Voor onvoorziene en dringende werken, of als de opdracht minder dan 15 dagen laat, vervangt een mededeling met dezelfde gegevens uiterlijk op de eerste dag ze, dezelfde dag op de werf uitgehangen (art. 47).',
  'coordination.coordinator.title': 'Coördinator-verwezenlijking',
  'coordination.coordinator.needed':
    'Een coördinator lijkt nodig: twee of meer aannemers (art. 4 en 4septiesdecies). De werken mogen pas starten na de aanstelling, dus vóór {date} (art. 4undecies en 16). {appointer}',
  'coordination.coordinator.neededNoDate':
    'Een coördinator lijkt nodig: twee of meer aannemers (art. 4 en 4septiesdecies). De werken mogen pas starten na de aanstelling (art. 4undecies en 16). {appointer}',
  'coordination.coordinator.notIndicated':
    'Met één aannemer ingevuld vraagt het besluit geen coördinator.',
  'coordination.coordinator.oneMore':
    'Zodra een bijkomende aannemer wordt ingeschakeld, moet een coördinator worden aangesteld (art. 4nonies en 14).',
  'coordination.chainNote.one':
    'In de keten van het project staan {count} aannemers, maar hier is er maar één genoteerd. Werkt er nog een op deze werf, verbeter dan het aantal: zodra door onvoorziene omstandigheden een bijkomende aannemer wordt ingeschakeld, moet een coördinator worden aangesteld, behalve bij overmacht (art. 4nonies en 14).',
  'coordination.chainNote.unrecorded':
    'In de keten van het project staan {count} aannemers, maar hier is geen aantal genoteerd. Noteer hoeveel er op deze werf werken: vanaf twee moet een coördinator worden aangesteld (art. 4decies en 15).',
  'coordination.coordinator.unknown':
    'Onbekend of een coördinator nodig is: het aantal aannemers is niet ingevuld (art. 4 en 4septiesdecies). {appointer}',
  'coordination.coordinator.recorded': 'Coördinator genoteerd als aangesteld op {date}.',
  'coordination.coordinator.recordedWithCompany':
    'Coördinator genoteerd als aangesteld op {date} ({company}).',
  'coordination.coordinator.late':
    'Genoteerd als aangesteld na de verwachte start: de werken mogen pas starten na de aanstelling, behalve bij overmacht (art. 4undecies en 16, § 2).',
  'coordination.appointer.principal':
    'De opdrachtgever stelt aan, vanaf 500 m² of voor werken van bijlage V (art. 15).',
  'coordination.appointer.execution-management':
    'Onder 500 m² stelt de bouwdirectie belast met de controle op de uitvoering aan, zoals een architect die de uitvoering controleert, of bij ontstentenis de bouwdirectie belast met de uitvoering, zoals de aannemer (art. 4decies).',
  'coordination.appointer.unknown':
    'Wie aanstelt, is onbekend tot de oppervlakte en bijlage V zijn ingevuld (art. 4decies en 15).',
  'coordination.records':
    'Met een coördinator zijn het veiligheids- en gezondheidsplan of, op kleinere werven, een schriftelijke overeenkomst (art. 26 tot 29), het coördinatiedagboek (art. 31 tot 33) en het postinterventiedossier (art. 34 en 43) documenten die het bedrijf bijhoudt of waaraan het bijdraagt.',
  'coordination.missing': 'Niet ingevuld, dus getoond als onbekend: {facts}.',
  'coordination.unknownDay': 'een onbekende dag',
  'coordination.unknown': 'Onbekend',
  'coordination.yes': 'Ja',
  'coordination.no': 'Nee',
  'coordination.fact.startsOn': 'Verwachte eerste werkdag',
  'coordination.fact.surface': 'Oppervlakte van het bouwwerk',
  'coordination.fact.annexV': 'Werken van bijlage V',
  'coordination.fact.riskActivities': 'Risicovolle werkzaamheden (art. 26, § 1)',
  'coordination.fact.workingDays': 'Verwachte werkdagen',
  'coordination.fact.peakWorkers': 'Meeste werknemers tegelijk',
  'coordination.fact.manDays': 'Verwachte mandagen',
  'coordination.fact.contractors': 'Aannemers op de werf, uw bedrijf inbegrepen',
  'coordination.fact.noticeSentOn': 'Voorafgaande kennisgeving verstuurd op',
  'coordination.fact.noticeReference': 'Referentie van de kennisgeving',
  'coordination.fact.coordinatorAppointedOn': 'Coördinator aangesteld op',
  'coordination.fact.coordinatorCompany': 'Bedrijf van de coördinator',
  'coordination.surface.under-500': 'Kleiner dan 500 m²',
  'coordination.surface.500-or-more': '500 m² of meer',
  'coordination.annexVHint':
    'Bijlage V: het bouwen of afbreken van bruggen, tunnels, viaducten, aquaducten, watertorens, torens, pylonen of fabrieksschouwen.',
  'coordination.risk.none': 'Geen ervan',
  'coordination.risk.some': 'Eén of meer',
  'coordination.risk.which': 'Welke werkzaamheden',
  'coordination.risk.days': 'Geplande werkdagen: {activity}',
  'coordination.risk.burial-sinking-falling':
    'Gevaar van bedelving, wegzinken of vallen, zoals sleuven dieper dan 1,20 m, werken bij drijfzand of slib, of een valhoogte van 5 m of meer',
  'coordination.risk.chemical-biological':
    'Chemische of biologische agentia met een bijzonder risico',
  'coordination.risk.ionising-radiation':
    'Ioniserende stralingen met gecontroleerde of bewaakte zones',
  'coordination.risk.high-voltage-or-pressure':
    'Bij hoogspanningslijnen of -kabels, of leidingen van 15 bar of meer',
  'coordination.risk.drowning': 'Risico op verdrinking',
  'coordination.risk.underground-tunnel': 'Ondergrondse werken en tunnelwerken',
  'coordination.risk.diving': 'Werken met duikuitrusting',
  'coordination.risk.overpressure': 'Werken onder overdruk',
  'coordination.risk.explosives': 'Gebruik van springstoffen',
  'coordination.risk.heavy-prefabricated':
    'Montage of demontage van zware geprefabriceerde elementen',
  'coordination.count.button': 'Tellen uit de planning en de keten',
  'coordination.count.plan':
    'Hier gepland van {from} tot en met {to}: {days} werkdagen, hoogstens {peak} mensen tegelijk, {manDays} mandagen.',
  'coordination.count.noPlan': 'Hier is niets gepland in de 36 weken vanaf {date}.',
  'coordination.count.chain': 'Aannemers in de keten van het project: {count}.',
  'coordination.count.noChain': 'In de keten van het project staan geen aannemers.',
  'coordination.count.hint':
    'Dit telt alleen wat nu in Flie staat. Verhoog de cijfers voor werk en ploegen die nog niet gepland zijn.',
  'coordination.count.take': 'Deze cijfers invullen',
  'coordination.annex.button': 'Toon de gegevens voor de voorafgaande kennisgeving',
  'coordination.annex.title': 'Gegevens voor de voorafgaande kennisgeving (bijlage II)',
  'coordination.annex.hint':
    'De twaalf gegevens die bijlage II van het koninklijk besluit van 25 januari 2001 vraagt, met wat Flie weet uit deze kaart, de werf en de ketting van het project. Kijk elke regel na. Flie verstuurt geen kennisgeving en weet niet via welke dienst ze vandaag gebeurt; dit is niet door een specialist nagekeken.',
  'coordination.annex.sentOn': 'Datum van de mededeling',
  'coordination.annex.address': 'Volledig adres van de bouwplaats',
  'coordination.annex.principal': 'Opdrachtgever(s): naam, adres, telefoon en fax',
  'coordination.annex.nature': 'Aard van het bouwwerk',
  'coordination.annex.management': 'Bouwdirectie(s): naam, adres, telefoon en fax',
  'coordination.annex.designCoordinator':
    'Coördinator(en) inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp: naam, adres, telefoon en fax',
  'coordination.annex.coordinator':
    'Coördinator(en) inzake veiligheid en gezondheid tijdens de verwezenlijkingsfase: naam, adres, telefoon en fax',
  'coordination.annex.startsOn':
    'Vermoedelijke datum van aanvang der werkzaamheden op de bouwplaats',
  'coordination.annex.duration': 'Vermoedelijke duur van de werkzaamheden op de bouwplaats',
  'coordination.annex.peakWorkers': 'Vermoedelijk maximumaantal werknemers op de bouwplaats',
  'coordination.annex.companies': 'Gepland aantal ondernemingen en zelfstandigen op de bouwplaats',
  'coordination.annex.selected': 'Identificatie van de reeds geselecteerde ondernemingen',
  'coordination.annex.days': '{count} werkdagen',
  'coordination.annex.missing': 'Niet bekend in Flie; vul dit zelf in.',
  'coordination.annex.addContact': 'Vul de andere gegevens aan; Flie heeft alleen de naam.',
  'coordination.annex.checkManagement':
    'De hoofdaannemer in de ketting. Kijk na of dat de bedoelde bouwdirectie is, en vul de andere en de contactgegevens aan.',
  'coordination.annex.copy': 'Kopieer als tekst',
  'coordination.annex.copied': 'Gekopieerd.',
  'coordination.annex.copyFailed': 'Kopiëren is geweigerd. Selecteer de lijst en kopieer ze zelf.',
  'coordination.count.taken': 'Hieronder ingevuld. Verbeter ze en sla op.',
  'coordination.save': 'Opslaan',
  'coordination.saved': 'Opgeslagen.',
  'coordination.person': 'Coördinator in Flie (optioneel)',
  'coordination.person.none': 'Niemand gekoppeld',
  'coordination.person.workers': 'Werknemers',
  'coordination.person.members': 'Gebruikers',
  'coordination.person.hint':
    'Alleen als de coördinator al een werknemer of gebruiker in Flie is. De werfleider ziet de naam, om te weten wie te contacteren. Wie de persoon wist, verwijdert de koppeling; het bedrijf blijft.',
  'coordination.person.contact': 'Te contacteren coördinator op de werf: {name}.',
  'siteDust.title': 'Stof op de werf (Vlaanderen)',
  'siteDust.scope':
    'Voor bouw-, sloop- en infrastructuurwerken in openlucht die een aannemer uitvoert.',
  'siteDust.oneOf':
    'Neem bij breken, zandstralen, polijsten, slijpen, boren, frezen, zagen of slopen minstens een van deze maatregelen, voor zover de veiligheid het toelaat. Dit geldt niet als de werken op de werf in totaal minder dan een dag duren (art. 6.12.3).',
  'siteDust.screen': 'Scherm de plaats van het werk af met doeken of zeilen',
  'siteDust.mist': 'Benevel de plaats waar gewerkt wordt',
  'siteDust.wet': 'Bevochtig ter hoogte van het toestel dat stof maakt',
  'siteDust.extract':
    'Gebruik rechtstreekse stofafzuiging op breekhamers, polijstmachines, slijpschijven, boormachines, freesmachines en schuurmachines',
  'siteDust.more': 'Andere stofregels',
  'siteDust.low': 'Houd het stof van de werken zo laag mogelijk.',
  'siteDust.demolition':
    'Slopen bij droog weer, of bij wind die zichtbaar stof verspreidt: vernevel of bevochtig voor zover de veiligheid het toelaat, behalve bij sloopwerk dat minder dan een dag duurt.',
  'siteDust.speed':
    'Voertuigen rijden op een bouwwerf hoogstens 20 km/u. Bij wegwerkzaamheden: hoogstens 30 km/u vanaf 3.500 kg brutogewicht en hoogstens 40 km/u daaronder.',
  'siteDust.equipment':
    'Onderhoud en controleer installaties die stof veroorzaken of beperken, en vervang stoffilters op tijd.',
  'siteDust.instructions':
    'Geef het eigen personeel en dat van derden procedures en instructies voor stoffig werk en voor het vervoeren, laden en lossen van stuivende stoffen, met de relevante punten uit bijlage 6.12.',
  'siteDust.article': '(art. {articles})',
  'siteDust.source':
    'VLAREM II, hoofdstuk 6.12, verplicht voor aannemers sinds 1 januari 2017, zoals gelezen op 23 december 2026. Niet gevalideerd door een specialist. Flie legt hier niets vast en blokkeert niets.',
  'siteWater.title': 'Grondwater verlagen (Vlaanderen)',
  'siteWater.scope':
    'Voor een bemaling die technisch nodig is om werken uit te voeren of nutsvoorzieningen aan te leggen.',
  'siteWater.free':
    'Geen melding of vergunning volgens rubriek 53 als aan alle vier de grenzen is voldaan:',
  'siteWater.day': 'minder dan 1.000 m³ opgepompt per dag',
  'siteWater.year': 'minder dan 10.000 m³ opgepompt per jaar',
  'siteWater.depth': 'grondwater verlaagd tot hoogstens 4 m onder het maaiveld',
  'siteWater.duration': 'hoogstens 14 dagen na de opstart van de bemaling',
  'siteWater.zone':
    'Dit geldt niet binnen een beschermingszone type III rond een drinkwaterwinning.',
  'siteWater.classes': 'Anders beslist het netto opgepompte volume:',
  'siteWater.class.small': 'tot 30.000 m³: klasse 3, een melding',
  'siteWater.class.middle':
    'meer dan 30.000 en tot 180.000 m³: klasse 3 als het grondwater binnen 4 m onder het maaiveld blijft en er hoogstens 1.000 m³ per dag wordt opgepompt, anders klasse 2, een vergunning',
  'siteWater.class.large': 'meer dan 180.000 m³: klasse 1, een vergunning',
  'siteWater.more': 'Voorwaarden voor een bemaling in klasse 1, 2 of 3',
  'siteWater.pump':
    'Een erkend boorbedrijf plaatst de pomp en meldt elke debietmeter uiterlijk de derde werkdag na de plaatsing, en opnieuw na de ontmanteling.',
  'siteWater.meter':
    'Noteer de stand van elke debietmeter op de eerste vijf werkdagen en daarna elke week.',
  'siteWater.well':
    'Plaats minstens één peilput: één extra per bijkomende 150 m omtrek van een bouwput, en één per 400 m bij een lijnbemaling. Niet nodig als het water gravitair naar een verzamelput loopt.',
  'siteWater.control':
    'De pompen worden automatisch gestuurd, zodat het grondwater niet verder daalt dan elke bouwfase vraagt.',
  'siteWater.cascade':
    'In deze volgorde: minder oppompen of het water weer in de grond brengen, het nuttig gebruiken, lozen in oppervlaktewater of een regenwaterafvoer, en pas dan in de riolering.',
  'siteWater.return':
    'Wordt er langer dan 30 dagen water uit een bouwput gepompt en is het zuiver genoeg? Dan gaat minstens een deel terug in de grond als dat kan binnen 200 m leiding (500 m voor klasse 1 van meer dan zes maanden). Wordt het grondwater ook meer dan 6 m onder het maaiveld verlaagd: minstens 75%. De vergunning kan anders bepalen. Niet voor werken die vóór 1 juli 2025 zijn vergund of gemeld en uiterlijk op 31 december 2026 zijn gestart.',
  'siteWater.sewer':
    'Niet lozen in de openbare riolering als er binnen 200 m oppervlaktewater of een regenwaterafvoer ligt. Meer dan 10 m³ per uur in de openbare riolering vraagt de uitdrukkelijke toelating van de exploitant van de zuiveringsinstallatie waarop die is aangesloten.',
  'siteWater.stop':
    'Verlaag het grondwater niet langer dan de fase vraagt. Ligt het project langer dan vier weken stil, pas de bemaling dan aan volgens een plan dat een deskundige goedkeurt.',
  'siteWater.sample':
    'Binnen 20 m van een perceel met een bekend of mogelijk risico op bodemverontreiniging neemt en analyseert een erkend laboratorium een staal van het water.',
  'siteWater.permit':
    'De vergunning kan andere voorwaarden opleggen, en voor een bemaling die vóór 1 juli 2025 is vergund of gemeld, gelden soms andere data.',
  'siteWater.source':
    'VLAREM II, bijlage 1, rubriek 53 (versie vanaf 3 november 2026) en art. 5.53.6.1.1 tot 5.53.6.1.6 (vanaf 8 april 2025), zoals gelezen op 23 december 2026. Niet gevalideerd door een specialist. Flie deelt niets in, legt niets vast en dient niets in.',
  'siteCrusher.jump': 'Puinbreker',
  'siteWaste.jump': 'Bouwafval',
  'siteWaste.title': 'Bouwafval (Brussel)',
  'siteWaste.hazardous':
    'Hou gevaarlijk afval altijd apart, ook op een werf zonder vergunning of melding.',
  'siteWaste.sort':
    'Sorteer het andere bouwafval, of laat het naar een toegelaten inrichting brengen die het sorteert.',
  'siteWaste.document':
    'Afval vertrekt met een traceerbaarheidsdocument, ingevuld en ondertekend voor u vertrekt. Het zit in het voertuig, of u kunt het onmiddellijk tonen.',
  'siteWaste.own':
    'Uw eigen afval, tot 500 kg, naar een inzamel- of verwerkingsinrichting: geen document in het voertuig en geen registratie als vervoerder. Boven 500 kg is allebei nodig.',
  'siteWaste.depot':
    'Naar het inzamelpunt van uw eigen bedrijf in Brussel, met hetzelfde ondernemingsnummer: geen document en geen registratie als vervoerder. Hou een lijst bij van de plaatsen waar het afval vandaan komt.',
  'siteWaste.office': 'Wat het kantoor regelt en bewaart',
  'siteWaste.fields':
    'Het document vermeldt de datum, u als houder en de plaats van ophaling, de inzamelaar en vervoerder met hun nummers, de inrichting, de verwerkingscode (D of R), de hoeveelheid, de omschrijving en de afvalcode. Voor gevaarlijk afval is meer nodig. Een factuur met dit alles kan het vervangen.',
  'siteWaste.handover':
    'Wie het afval aanvaardt, ondertekent het document. Voor niet-gevaarlijk afval dat bij u wordt opgehaald, volstaat minstens één document per jaar.',
  'siteWaste.customer':
    'Neemt u bij werken bij een klant de verwijdering van het afval op u, geef de eigenaar of beheerder daar dan een traceerbaarheidsdocument.',
  'siteWaste.register':
    'Bewaar de documenten in uw afvalstoffenregister op uw uitbatingszetel, minstens vijf jaar (ordonnantie, art. 45, § 3).',
  'siteWaste.source':
    'Besluit van de Brusselse regering van 1 december 2016 (Brudalex) en afvalstoffenordonnantie van 14 juni 2012, gelezen in de tekst die voor Flie is bewaard. Een selectie: uitgegraven grond en gerecycleerde granulaten hebben eigen regels, en de regels over asbestafval staan er niet in. Niet gevalideerd door een specialist.',
  'siteWaste.flanders.title': 'Bouwafval (Vlaanderen)',
  'siteWaste.flanders.sort':
    'Hou elke soort afval apart, onder meer puin, hout, metaal, glas, cellenbeton, gipskarton, harde kunststoffen en folies, en altijd gevaarlijk afval en alles waarin asbest zit of vermoed wordt. Vanaf 1 januari 2027 ook glaswol, rotswol en bitumineuze dakbedekking.',
  'siteWaste.flanders.mixed':
    'Eén container voor gemengd bouwafval mag alleen voor droog, niet-gevaarlijk afval rechtstreeks van de werf, nooit met asbest, en alleen als een van deze voorwaarden klopt: de aaneengesloten ruimte voor containers is hoogstens 40 m², de hele werf geeft minder dan 40 m³ gemengd bouw- en sloopafval, of de veiligheidscoördinator verklaarde met redenen waarom het niet gescheiden kan vrijkomen.',
  'siteWaste.flanders.refused':
    'De inzamelaar kijkt in de gemengde container voor hij laadt. Zit er gevaarlijk afval, een elektrisch toestel of asbest in, dan wordt de container geweigerd en haalt u dat eruit.',
  'siteWaste.flanders.form':
    'Afval rijdt met een identificatieformulier, digitaal sinds 2023, ook als u uw eigen afval vervoert.',
  'siteWaste.flanders.own':
    'Geen formulier is nodig als een kleine aannemer met minder dan tien werknemers zijn eigen afval naar een inzamelpunt brengt, of voor afval van onderhoud bij een klant. Vraag toch het afgiftebewijs.',
  'siteWaste.flanders.responsible':
    'De aannemer van de werken is verantwoordelijk voor de gescheiden inzameling en de correcte afvoer van het afval.',
  'siteWaste.flanders.plan':
    'Zorg voor een afvalbeheer- en sloopplan voor de start van werken met een omgevingsvergunning, boven 1.000 m³ voor niet-residentiële gebouwen of 5.000 m³ voor hoofdzakelijk residentiële, behalve eengezinswoningen. Voor sloop, renovatie of ontmanteling bij infrastructuurwerken en voor onderhoud van infrastructuur is de grens 250 m³.',
  'siteWaste.flanders.demolition':
    'Bij sloop, renovatie of ontmanteling boven die grenzen: bezorg vóór de oplevering de afgiftebewijzen van gevaarlijk en mogelijk verontreinigd afval aan de sloopbeheerorganisatie, en het sloopattest aan de vergunninghouder.',
  'siteWaste.flanders.receipt':
    'Vraag bij elke afgifte van afval een afgiftebewijs en zorg dat u het minstens vijf jaar kunt voorleggen.',
  'siteWaste.flanders.register':
    'Hou een register bij van het afval dat u produceert en vul het minstens elke maand aan. Een verzameling identificatieformulieren kan volstaan, aangevuld met de afvoer waarvoor er geen nodig was.',
  'siteWaste.flanders.source':
    'VLAREMA (besluit van de Vlaamse Regering van 17 februari 2012) en Materialendecreet van 23 december 2011, gelezen in de tekst die voor Flie is bewaard. Een selectie: uitgegraven bodem en de asbestinventaris hebben eigen regels. Niet gevalideerd door een specialist.',
  'siteWaste.wallonia.title': 'Bouwafval (Wallonië)',
  'siteWaste.wallonia.sort':
    'Sorteer het afval zoals de geldende regels het vragen. Flie las de gedetailleerde lijst van wat apart moet niet: vraag het aan kantoor of aan de inzamelaar.',
  'siteWaste.wallonia.hazardous':
    'Meng gevaarlijk afval nooit met iets anders, ook niet met ander gevaarlijk afval, tenzij een vergunning het toelaat. Het vertrekt met een traceerbaarheidsdocument.',
  'siteWaste.wallonia.abandon':
    'Laat geen afval achter en breng het alleen naar plaatsen die ervoor bedoeld of vergund zijn.',
  'siteWaste.wallonia.storage':
    'Is de opslag van ongesorteerd afval op de werf een ingedeelde activiteit (rubriek 45.92.01), dan geldt: afgebakende zones, niets verbranden, ander dan inert afval in een container of zo dat bodem en water niet vervuilen, een volle container binnen twee werkdagen laten afvoeren, en inert afval netjes opslaan.',
  'siteWaste.wallonia.handover':
    'Geef het afval aan een inzamelaar, handelaar of inrichting met de erkenning, registratie of vergunning daarvoor, tenzij u het zelf behandelt.',
  'siteWaste.wallonia.own':
    'Uw eigen gevaarlijk afval mag u zonder erkenning als vervoerder vervoeren tot 250 kg per maand, naar een inzamelaar of inrichting die ervoor erkend of vergund is.',
  'siteWaste.wallonia.register': 'Wie gevaarlijk afval produceert, houdt een afvalregister bij.',
  'siteWaste.wallonia.classified':
    'Voor die ingedeelde opslag: een leesbaar bord aan de ingang, een aangewezen verantwoordelijke, een werkplan, en een register of de verzamelde bonnen, bewaard tot minstens drie jaar na het einde van de werf.',
  'siteWaste.wallonia.source':
    'Waals decreet van 9 maart 2023 over afval en besluit van de Waalse regering van 27 mei 2004 over opslag op de werf (officieuze coördinatie), gelezen in de tekst die voor Flie is bewaard. Een selectie: vanaf welke hoeveelheid opslag ingedeeld is en de gedetailleerde sorteerregels zijn niet gelezen. Niet gevalideerd door een specialist.',
  'siteRules.office': 'Wat het kantoor regelt',
  'siteAsbestosFlanders.title': 'Asbest verwijderen (Vlaanderen)',
  'siteAsbestosFlanders.release':
    'Er mogen geen asbestvezels of asbeststof vrijkomen terwijl u het afval vervoert, laadt of lost. Verpak het of dek het af.',
  'siteAsbestosFlanders.method':
    'Maak het materiaal eerst nat of fixeer het. Neem de stukken één voor één weg, liefst met de hand en met handgereedschap, en alleen als het niet anders kan met traagdraaiend gereedschap. Gooi of breek ze niet, en bewaar ze in een gesloten verpakking. Draag een stofmasker P3 of een gelijkwaardig masker. Er mogen geen minderjarigen bij zijn.',
  'siteAsbestosFlanders.tools':
    'Gebruik op asbest nooit snel gereedschap zoals schuurschijven, slijpmachines of boormachines, en ook geen hogedrukreiniger of luchtcompressor.',
  'siteAsbestosFlanders.apart': 'Bewaar asbest apart en meng het nooit met ander sloopafval.',
  'siteAsbestosFlanders.who':
    'Zonder gespecialiseerd bedrijf mag u alleen verwijderen wat met eenvoudige handelingen loskomt, zoals losschroeven: hechtgebonden asbest dat niet beschadigd is of geen losse vezels toont; beschadigd hechtgebonden asbest in een buitentoepassing, zonder derden in de buurt; en koorden, dichtingen, pakkingen en remvoeringen. De toestand van hechtgebonden asbest mag bij het verwijderen niet veranderen. Al de rest doet een gespecialiseerd bedrijf.',
  'siteAsbestosFlanders.federal':
    'De federale regels over de veiligheid van werknemers, zoals de inventaris, de melding en de opleiding, gelden ook. Ze kunnen strenger zijn.',
  'siteAsbestosFlanders.source':
    'VLAREM II, art. 6.4.0.1, zoals gelezen op 24 december 2026. De regels voor asbestafval en de asbestinventaris staan hier niet. Niet gevalideerd door een specialist. Flie meldt niets en legt geen werk stil.',
  'siteDischarge.title': 'Opgepompt grondwater lozen (Vlaanderen)',
  'siteDischarge.order':
    'Loos alleen wat u niet minder kunt oppompen, niet weer in de grond kunt brengen en niet kunt gebruiken. Gebruik geen water van op of bij een mogelijk vervuild perceel. Niet in de riolering als oppervlaktewater of een regenwaterafvoer via openbaar domein bereikbaar is met een leiding van hoogstens 200 m, tenzij de vergunning anders bepaalt.',
  'siteDischarge.surface':
    'Elke niet-ingedeelde lozing, ook in een riolering, en elke ingedeelde lozing behalve in een riolering met een zuiveringsinstallatie: een pH van 6,5 tot 9, of de natuurlijke pH van het grondwater, hoogstens 60 mg/l zwevende stoffen en een BZV van hoogstens 25 mg/l. Zo’n ingedeelde lozing bevat ook hoogstens 0,5 ml/l bezinkbare stoffen, 5 mg/l oliën en gelijkaardige stoffen en 3 mg/l detergenten. De vergunning kan andere waarden opleggen.',
  'siteDischarge.sewer':
    'Ingedeeld, in een openbare riolering met een zuiveringsinstallatie: een pH van 6 tot 9,5, hoogstens 1 g/l zwevende stoffen en 0,5 g/l vet en olie, en niets dat rioolpersoneel in gevaar brengt, leidingen verstopt of beschadigt, of pompen en zuivering stoort.',
  'siteDischarge.flow':
    'Wilt u meer dan 10 m³ per uur lozen in een openbare riolering met een zuiveringsinstallatie, dan moet de exploitant daarvan eerst uitdrukkelijk akkoord gaan.',
  'siteDischarge.measure':
    'Bij een ingedeelde lozing worden het volume en de kwaliteit van het water gemeten.',
  'siteDischarge.class':
    'Lozen heeft een eigen klasse naast het oppompen zelf (rubriek 3.8). Of er een melding of vergunning nodig is, hangt onder meer af van gevaarlijke stoffen, het volume per dag en de duur.',
  'siteDischarge.hazardous':
    'Gevaarlijke stoffen (bijlage 2C) mag u alleen lozen binnen de grenzen van de vergunning, of onder de toetsingswaarde in bijlage 2.3.1, artikel 3. Laat het water analyseren in de buurt van een vervuild perceel.',
  'siteDischarge.source':
    'VLAREM II, art. 4.2.9.1 (sinds 8 april 2025), art. 5.53.6.1.3 en 6.2.2.1.2, § 5, en bijlage 1, rubriek 3.8 (versie van 3 november 2026), zoals gelezen op 24 december 2026. Een selectie. Niet gevalideerd door een specialist. Flie meet en meldt niets.',
  'siteHours.title': 'Werkuren van een werf (Brussel)',
  'siteHours.hours':
    'Werk alleen van maandag tot vrijdag tussen 7 en 19 uur, en niet op feestdagen. Dat geldt ook voor leveringen en voor het opstarten van de werf.',
  'siteHours.loud':
    'Palen of damplanken heien, puin breken en drilboren: alleen tussen 7 en 16 uur.',
  'siteHours.posted':
    'Gelden er andere uren, dan hangt de beslissing of de aanvraag uit op de werf.',
  'siteHours.trees':
    'Te behouden bomen en hagen binnen het huizenblok: leg geen materiaal, manoeuvreer niet en plaats geen werfketen boven de wortels, en bescherm wortels, stam en kruin.',
  'siteHours.scope':
    'Deze uren gelden niet voor particulieren die met normale hinder aan hun eigen woning werken, voor spoor-, metro- en tramsporen, en ook niet voor werken die onder de regels voor werven op de openbare weg vallen.',
  'siteHours.other':
    'Andere uren zijn mogelijk voor een werf buiten de bewoonde zones, voor werk zonder geluidshinder, en voor werk dat om technische redenen, voor de veiligheid of voor het verkeer niet onderbroken kan worden. Heeft de werf een milieuvergunning, kijk dan daarin.',
  'siteHours.request':
    'De bouwheer vraagt andere uren met een aangetekende brief aan de burgemeester, minstens tien werkdagen vooraf. Komt er binnen zeven werkdagen geen beslissing, dan gelden de gevraagde uren alleen als het werk echt een van die gevallen is.',
  'siteHours.permit':
    'Sommige werven vragen vóór de start ook een milieuaangifte bij de gemeente (klasse 3): onder meer met meer dan 50 kW geïnstalleerd vermogen, of als meer dan 500 m² wordt verbouwd of gesloopt in een gebouw, kunstwerk of leiding met een vergunning van vóór 1 oktober 1998. Zie rubriek 28-1 van de Brusselse lijst.',
  'siteHours.source':
    'Gewestelijke Stedenbouwkundige Verordening van 21 november 2006, titel III, zoals gelezen op 24 december 2026. Het Gewest werkt aan een nieuwe verordening: ga na of die al geldt. De gemeente of de vergunning kan meer vragen. Niet gevalideerd door een specialist. Flie verstuurt niets.',
  'siteWaterBrussels.title': 'Grondwater verlagen (Brussel)',
  'siteWaterBrussels.before':
    'Start geen motorpomp om het grondwater voor werken te verlagen voordat de aangifte of vergunning in orde is. Er is geen minimumvolume.',
  'siteWaterBrussels.follow':
    'Volg de vergunning: het hoogste volume per dag, de meterstanden, waar het water naartoe gaat, de duur en wat er op het einde moet gebeuren. Let op putten, leidingen en gebouwen in de buurt.',
  'siteWaterBrussels.meter':
    'Pomp via een meter die aan de regels voldoet, en houd de standen bij. Een mobiele meter wordt elk jaar gekeurd door een erkende instelling.',
  'siteWaterBrussels.which':
    'Het dossier gaat altijd naar Leefmilieu Brussel, niet naar de gemeente: een aangifte (klasse 1C), of een vergunning (klasse 1D) in een Natura 2000-gebied of een natuur- of bosreservaat. Het volume maakt geen verschil (rubriek 62-1).',
  'siteWaterBrussels.outside':
    'Buiten deze regels vallen: oppompen zonder motor, vervuild grondwater behandelen, en pompen die de kelder droog houden van een gebouw dat er op 1 april 2019 al stond. Voor vervuild grondwater gelden eigen regels: een bodemverontreinigingsdeskundige moet eerst het dossier opstellen.',
  'siteWaterBrussels.file':
    'Het dossier bevat onder meer een plan met de exacte punten, het aantal putten en hun diepte, het grondwaterpeil dat op de werf gemeten is, de verwachte verlaging, het hoogste volume per dag met de berekening, de analyse van de ondergrond door een geoloog, gekende vervuiling in de buurt, waar het water naartoe gaat, de maatregelen voor de omgeving en de planning.',
  'siteWaterBrussels.consent':
    'Staat de pomp op het perceel van iemand anders, voeg dan het schriftelijke akkoord van de eigenaar toe.',
  'siteWaterBrussels.polluted':
    'Staat het perceel in categorie 3 of 4 van de bodeminventaris, schakel dan eerst een bodemverontreinigingsdeskundige in.',
  'siteWaterBrussels.driller':
    'Een erkend boorbedrijf wordt pas verplicht vanaf een datum die de minister nog moet bepalen, volgens de uitleg die gelezen is.',
  'siteWaterBrussels.source':
    'Brussels besluit van 8 november 2018 over grondwaterwinning (van kracht sinds 1 april 2019, de lijst van klassen en uitleg van Leefmilieu Brussel, zoals gelezen op 24 december 2026. Latere wijzigingen zijn niet nagekeken. Niet gevalideerd door een specialist. Flie legt niets vast en dient niets in.',
  'siteFinds.jump': 'Archeologische vondsten',
  'siteFinds.stop':
    'Iets in de grond gevonden dat archeologisch kan zijn, zoals een oude muur, een graf, aardewerk of munten? Stop op die plek en verwittig meteen uw werfleider. Dit advies en deze voorbeelden zijn van Flie; de regels hieronder komen uit de tekst.',
  'siteFinds.office': 'Wat het voor de werken kan betekenen',
  'siteFinds.flanders.title': 'Archeologische vondsten (Vlaanderen)',
  'siteFinds.flanders.leave':
    'Laat de vondst en de grond eromheen onveranderd, bescherm ze tegen beschadiging en hou ze toegankelijk voor het Vlaamse agentschap voor onroerend erfgoed.',
  'siteFinds.flanders.report':
    'Wie iets vindt waarvan hij weet of redelijkerwijs moet vermoeden dat het archeologische waarde heeft, geeft dat binnen drie dagen aan bij het agentschap.',
  'siteFinds.flanders.period':
    'Dit geldt tot de tiende dag na de aangifte. Het agentschap kan de termijn inkorten of verlengen. Daarna vervalt de plicht om de gemelde vondst te bewaren.',
  'siteFinds.flanders.compensation':
    'Verlengt het agentschap de tien dagen, dan kan de zakelijkrechthouder of gebruiker van de grond een vergoeding vragen voor aangetoonde schade vanaf de 31e dag na de aangifte, maar niet als hij deze plichten niet naleefde.',
  'siteFinds.flanders.source':
    'Onroerenderfgoeddecreet van 12 juli 2013 en, voor de vergoeding, het besluit van de Vlaamse Regering van 16 mei 2014, gelezen in de tekst die voor Flie is bewaard. Een selectie: archeologisch onderzoek dat vóór een vergunning nodig is, staat er niet in. Niet gevalideerd door een specialist.',
  'siteFinds.brussels.title': 'Archeologische vondsten (Brussel)',
  'siteFinds.brussels.leave':
    'Laat de vondst en de vindplaats zoals ze zijn, bescherm ze tegen schade en hou ze toegankelijk voor het Gewest.',
  'siteFinds.brussels.report':
    'Wie de vondst doet, meldt ze binnen drie dagen aan de eigenaar van de vindplaats en aan het Gewest, en ook aan de vergunninghouder als de werken onder een stedenbouwkundige vergunning of verkavelingsvergunning gebeuren.',
  'siteFinds.brussels.period':
    'Het Gewest heeft vanaf de melding hoogstens eenentwintig werkdagen om te onderzoeken en op te graven. Die termijn kan worden opgeschort, en de regering kan hem verlengen voor vondsten van uitzonderlijke waarde.',
  'siteFinds.brussels.permit':
    'Een vergunning waarvan de uitvoering de vondst geheel of gedeeltelijk dreigt te vernielen, is tijdens die termijnen opgeschort. Ze vervalt als de vindplaats wordt ingeschreven of beschermd.',
  'siteFinds.brussels.source':
    'Brussels Wetboek van Ruimtelijke Ordening (BWRO), gelezen in de tekst die voor Flie is bewaard. Een selectie. Niet gevalideerd door een specialist.',
  'siteFinds.wallonia.title': 'Archeologische vondsten (Wallonië)',
  'siteFinds.wallonia.leave':
    'Laat de vondst en de omtrek eromheen zoals ze zijn, bescherm ze tegen schade en hou ze toegankelijk voor een bezoek van de erfgoeddienst.',
  'siteFinds.wallonia.report':
    'Wie de vondst doet, meldt ze binnen drie werkdagen aan de gemeente waar ze gebeurde en aan de dienst die de Waalse regering aanwees.',
  'siteFinds.wallonia.period':
    'Dit geldt tot en met de vijftiende dag nadat de dienst de melding ontving. De dienst kan de termijn inkorten of verlengen.',
  'siteFinds.wallonia.permit':
    'Bij een vondst tijdens de uitvoering van een vergunning kan de regering de vergunning hoogstens zestig dagen opschorten, dagen van slecht weer niet meegerekend, of ze intrekken.',
  'siteFinds.wallonia.compensation':
    'Het Gewest vergoedt bepaalde bewezen schade, bijvoorbeeld door een opgeschorte vergunning. Er is geen vergoeding als de eigenaar en de aannemer de vondst niet meldden.',
  'siteFinds.wallonia.source':
    'Waals Erfgoedwetboek van 28 september 2023, gelezen in de tekst die voor Flie is bewaard. Een selectie. Niet gevalideerd door een specialist.',
  'siteAsbestos.title': 'Asbest voor en tijdens de werken',
  'siteAsbestos.jump': 'Asbest',
  'siteAsbestos.scope':
    'Voor onderhoud, herstellingen, het verwijderen van materialen en sloop, bij elke klant, ook een particulier.',
  'siteAsbestos.identify':
    'Neem voor de start alle nodige maatregelen om materialen te herkennen die asbest kunnen bevatten.',
  'siteAsbestos.inventory':
    'Is de klant een werkgever, vraag dan de delen van de asbestinventaris die voor uw werken van belang zijn. Zonder die delen mag u niet beginnen. Voor sloop of werken die mensen aan asbest kunnen blootstellen, vult de klant eerst de moeilijk bereikbare delen aan.',
  'siteAsbestos.doubt': 'Behandel het materiaal bij de geringste twijfel als asbest.',
  'siteAsbestos.found': 'Als u verdacht materiaal vindt dat niet in de inventaris staat',
  'siteAsbestos.stop':
    'Meld het meteen aan de klant. Leg het werk stil overal waar er nog meer kan zitten en in elke zone die besmet kan zijn.',
  'siteAsbestos.close': 'Duid die zones aan, baken ze af en houd onbevoegden buiten.',
  'siteAsbestos.resume':
    'Herneem pas als het materiaal is geanalyseerd, de inventaris en het beheersprogramma zijn bijgewerkt, het werkplan waar nodig is aangepast en uw werknemers beschermd zijn.',
  'siteAsbestos.works': 'Als de werken zelf met asbest te maken hebben',
  'siteAsbestos.who':
    'Alleen erkende ondernemingen mogen asbest slopen of verwijderen. Een onderneming op de lijst van de FOD Werkgelegenheid mag ook de “eenvoudige handelingen” van bijlage VI.3-2 uitvoeren. Die lijst noemt de materialen of toepassingen waarvoor de onderneming is toegelaten: kijk na of de uwe erbij staat.',
  'siteAsbestos.notify':
    'Meld de werken voor de start aan de plaatselijke directie Toezicht op het Welzijn op het Werk (TWW) en aan uw arbeidsarts; bij sloop en verwijdering minstens 15 kalenderdagen vooraf. Bezorg de melding ook aan de werkgever bij wie u werkt. Voor dringende werken is een schriftelijk akkoord van de directie nodig.',
  'siteAsbestos.plan':
    'Maak eerst een werkplan. Asbest gaat eruit voor de sloop, tenzij dat het grotere risico is.',
  'siteAsbestos.training':
    'Werknemers die blootgesteld kunnen worden, krijgen een opleiding voor de eerste keer en daarna elk jaar. Wie asbest sloopt of verwijdert, volgt een aparte basisopleiding en een jaarlijkse bijscholing.',
  'siteAsbestos.health': 'Elke werknemer krijgt een gezondheidsbeoordeling voor de blootstelling.',
  'siteAsbestos.source':
    'Codex over het welzijn op het werk, boek VI, titels 3 en 4, zoals gewijzigd vanaf 22 december 2025 en gelezen op 23 december 2026. De gewesten hebben eigen asbestregels, die hier niet in staan. Niet gevalideerd door een specialist. Flie meldt niets en legt geen werk stil.',
  'asbestos.title': 'Asbest',
  'asbestos.workerLink': 'Verdacht materiaal? (asbest)',
  'asbestos.siteLink': 'Asbest: beantwoord',
  'asbestos.siteLinkOpen': 'Asbest: nog niet bekeken',
  'asbestos.siteLinkDoubt': 'Asbest: twijfel',
  'asbestos.openFinds': '{count} niet gemeld',
  'asbestos.off':
    'De asbestvraag staat uit. Een beheerder kan ze aanzetten bij Instellingen, Keuzes van het bedrijf.',
  'asbestos.before': 'Voor het werk',
  'asbestos.question': 'Wat is er bekend over asbest op de plaats waar u werkt?',
  'asbestos.answer.none': 'Nog niet bekeken',
  'asbestos.answer.inventory': 'De asbestinventaris van de klant is ontvangen',
  'asbestos.answer.identified': 'Een eerdere identificatie of een labresultaat wordt gebruikt',
  'asbestos.answer.none-suspect': 'We raken in dit werk geen verdacht materiaal',
  'asbestos.answer.no-existing': 'Het werk raakt niets dat er al stond',
  'asbestos.answer.doubt': 'Twijfel',
  'asbestos.answeredOn': 'Dag',
  'asbestos.reference': 'Referentie (nummer van verslag of attest)',
  'asbestos.noClaim':
    'Dit legt vast wat uw kantoor weet. Het betekent niet dat er geen asbest is of dat het werk mag starten.',
  'asbestos.request': 'Vraag aan de klant',
  'asbestos.request.subject': 'Asbest: informatie nodig voor {site}',
  'asbestos.request.job': 'Werk: {job}, gepland vanaf {date}.',
  'asbestos.request.ask':
    'Kunt u ons voor die dag de asbestinventaris of het asbestattest bezorgen voor de delen waar we werken, of een labresultaat als u dat hebt? Laat het ons weten als u niets hebt. Dan spreken we af wie verdacht materiaal laat onderzoeken.',
  'asbestos.request.law':
    'We vragen dit omdat een aannemer voor de start de nodige maatregelen moet nemen om verdachte materialen te identificeren (codex over het welzijn op het werk, art. VI.3-10, § 1).',
  'asbestos.copy': 'Tekst kopiëren',
  'asbestos.print': 'Afdrukken',
  'asbestos.copied': 'Gekopieerd.',
  'asbestos.copyFailed': 'Kopiëren lukte niet. Selecteer de tekst en kopieer ze zelf.',
  'asbestos.finds': 'Verdacht materiaal gevonden tijdens het werk',
  'asbestos.noFinds': 'Niets geregistreerd.',
  'asbestos.newFind': 'Verdacht materiaal registreren',
  'asbestos.note': 'Wat en waar?',
  'asbestos.noNote': 'Verdacht materiaal',
  'asbestos.damaged': 'Gebroken of bewerkt',
  'asbestos.damagedField': 'Het is gebroken, geboord of gezaagd',
  'asbestos.record': 'Registreren',
  'asbestos.recorded': 'Geregistreerd. Bel ook uw kantoor: Flie verwittigt niemand.',
  'asbestos.notTold': 'Klant: niet geregistreerd als verwittigd',
  'asbestos.followUp': 'Klant, analyse en herstart',
  'asbestos.toldWhom': 'Wie is verwittigd? (bedrijf of functie, geen naam van een persoon)',
  'asbestos.toldAt': 'Wanneer',
  'asbestos.saveTold': 'Opslaan wie verwittigd is',
  'asbestos.result': 'Analyse',
  'asbestos.result.none': 'Nog geen resultaat',
  'asbestos.result.asbestos': 'Het staal bevat asbest',
  'asbestos.result.not-in-sample': 'Geen asbest gevonden in dit staal',
  'asbestos.resultOn': 'Dag van het resultaat',
  'asbestos.restartOn': 'Werk hervat op',
  'asbestos.restartBy': 'Wie besliste? (functie of bedrijf, geen naam van een persoon)',
  'asbestos.saveOutcome': 'Analyse en herstart opslaan',
  'asbestos.restarted': 'Werk hervat op {date}, beslist door {by}.',
  'asbestos.notice': 'Melding aan de klant',
  'asbestos.notice.subject': 'Verdacht materiaal gevonden op {site}',
  'asbestos.notice.found':
    'Tijdens het werk “{job}” vonden we materiaal dat asbest kan bevatten. Geregistreerd op {date}.',
  'asbestos.notice.stopped':
    'Het werk moet stilliggen overal waar er nog meer kan zitten en in elke zone die besmet kan zijn. Die zones moeten aangeduid en afgebakend zijn, en onbevoegden moeten buiten blijven.',
  'asbestos.notice.ask':
    'Laat ons weten wie het materiaal laat analyseren en wie de inventaris en het beheersprogramma bijwerkt. Het werk daar kan pas herstarten als dat gebeurd is, het werkplan waar nodig is aangepast en de werknemers beschermd zijn.',
  'asbestos.notice.law': 'Codex over het welzijn op het werk, art. VI.3-10, § 2.',
  'asbestos.source':
    'Codex over het welzijn op het werk, art. VI.3-10, zoals van kracht sinds 22 december 2025. Of dit op dezelfde manier geldt voor een zelfstandige zonder personeel, is niet bekend. De gewesten hebben eigen regels, die hier niet in staan. Niet gevalideerd door een specialist. Flie verstuurt niets en legt geen werk stil.',
  'quoteAsbestos.title': 'Asbest op het dak of de gevel?',
  'quoteAsbestos.question':
    'Vraag, voor u werk aan een dak of gevel in Vlaanderen aanbiedt, of de bekleding of een laag eronder asbest bevat.',
  'quoteAsbestos.fix':
    'Iets bevestigen aan of over asbesthoudende bekleding is verboden, zoals zonnepanelen, een overzetdak of een reclamepaneel. Dat geldt ook bij andere bekleding als daardoor asbest eronder beschadigd wordt, en voor het insluiten of bedekken van asbesthoudende dak- en gevelbekleding (Materialendecreet, art. 33/1).',
  'quoteAsbestos.clean':
    'Bekleding van asbestcement reinigen of ontmossen is verboden (art. 33/2).',
  'quoteAsbestos.source':
    'Dit staat hier omdat dit project een werf in Vlaanderen heeft. U kunt de offerte altijd versturen. Niet gevalideerd door een specialist.',
  'siteCrusher.title': 'Puinbreker op de werf (Vlaanderen)',
  'siteCrusher.scope':
    'Het eigen puin van de werf opslaan en breken vraagt enkel een melding (klasse 3) als dit allemaal klopt:',
  'siteCrusher.own':
    'het afval komt van één specifieke bouw- en sloopwerf of één specifiek wegenwerk',
  'siteCrusher.half':
    'minstens de helft van het materiaal wordt na behandeling daar nuttig gebruikt',
  'siteCrusher.near':
    'ze staat op het perceel of een aangrenzend perceel, of op maximaal 1.000 m van het wegenwerk',
  'siteCrusher.year': 'ze is niet langer dan één jaar in gebruik',
  'siteCrusher.other':
    'Klopt één ervan niet, dan geldt een andere klasse. Vraag het na voor de breker komt.',
  'siteCrusher.then': 'Onder die melding geldt:',
  'siteCrusher.hours':
    'Geen aanvoer, verwerking of afvoer op weekdagen tussen 19 uur en 7 uur, en niet op zaterdagen, zondagen en feestdagen.',
  'siteCrusher.days':
    'Verwerk op maximaal zestig werkdagen binnen één jaar. Bewaar puin en granulaten maximaal één jaar na de melding. Geen van beide termijnen kan worden verlengd.',
  'siteCrusher.material':
    'Enkel steenachtig puin en asfalt zonder teer. Niets met teer, asbest of ander gevaarlijk afval, en geen ander afval.',
  'siteCrusher.fence':
    'Een afsluiting houdt voertuigen de hele periode buiten, en de toegangsweg kan worden afgesloten.',
  'siteCrusher.person':
    'Tijdens aanvoer, afvoer en breken is altijd iemand aanwezig met voldoende vakbekwaamheid en kennis van de voorwaarden. De toezichthoudende overheid krijgt die naam schriftelijk.',
  'siteCrusher.dust':
    'Voorkom stof: besproei waar nodig de hopen en het stofgevoelige terrein, bij opslag en bij het breken. Dek ladingen af of maak ze vochtig.',
  'siteCrusher.more': 'Voor de start, uitrusting en het einde',
  'siteCrusher.before':
    'Voor het breken start, bezorgt de exploitant aan de overheid waar de melding is ingediend en aan de toezichthoudende overheid de startdatum en duur, de afstand tot de werken en tot de dichtste woning en stiltebehoevende instelling, en de identificatie, het certificaat en de bronsterkte van de breker.',
  'siteCrusher.board':
    'Een bord dat vanaf de openbare weg leesbaar is, vermeldt de exploitant met adres en telefoonnummer, de aard van de inrichting, de openingsuren, de begin- en einddatum, de toezichthoudende overheid en het nummer van de brandweer, en dat de toegang verboden is voor onbevoegden.',
  'siteCrusher.register':
    'Het afvalstoffenregister bevat ook de geraamde hoeveelheid opgeslagen puin en granulaten, en de dagen en uren waarop wordt gebroken.',
  'siteCrusher.equipment':
    'Een vlakke verharde bodem, veilig stapelen, een geijkte weeginstallatie met automatische registratie, machines die geen trillingen naar de omgeving geven, en een breker met een webgebaseerd gps-systeem dat aanstaat zodra hij werkt.',
  'siteCrusher.noise':
    'Er gelden geluidsnormen. Overdag mag het breken tot 20 dB(A) boven de richtwaarde gaan, maar niet bij stiltebehoevende instellingen.',
  'siteCrusher.end':
    'Voer regelmatig af wat daar niet wordt gebruikt. Maak het terrein volledig schoon binnen dertig dagen na het einde, en binnen datzelfde jaar.',
  'siteCrusher.source':
    'VLAREM II, bijlage 1, rubriek 2.2.2, h), en art. 5.2.2.4bis.1 tot 5.2.2.4bis.10, zoals gelezen op 23 december 2026. Het eenheidsreglement voor gerecycleerde granulaten en plaatselijke geluidsregels zijn niet gelezen. Niet gevalideerd door een specialist. Flie telt geen dagen, en meldt en registreert niets.',
  'siteSoil.jump': 'Uitgegraven grond',
  'siteSoil.others':
    'Er zijn nog andere uitzonderingen, bijvoorbeeld voor wegen, spoorwegen en grond uit een sanering.',
  'siteSoil.flanders.title': 'Uitgegraven bodem (Vlaanderen)',
  'siteSoil.flanders.scope':
    'Voor bodem die op deze werf wordt uitgegraven en opnieuw gebruikt, hier of elders: als bodem, in een bouwwerk of weg, of in een vormvast product.',
  'siteSoil.flanders.free': 'Wanneer er geen technisch verslag nodig is',
  'siteSoil.flanders.small':
    'Er wordt in totaal minder dan 250 m³ uitgegraven, op grond die niet verdacht is.',
  'siteSoil.flanders.zone':
    'Er wordt minder dan 250 m³ uitgegraven op verdachte grond, en die wordt binnen de afgebakende kadastrale werkzone gebruikt volgens de code van goede praktijk.',
  'siteSoil.flanders.back':
    'De bodem gaat terug op dezelfde plaats binnen een afgebakende zone, bijvoorbeeld bij de aanleg van nutsleidingen, volgens de code van goede praktijk.',
  'siteSoil.flanders.cleanup':
    'De bodem wordt uitgegraven en gebruikt binnen een goedgekeurd bodemsaneringsproject.',
  'siteSoil.flanders.report':
    'De bouwheer laat een technisch verslag opmaken voor de bodem wordt gebruikt, onder leiding van een bodemsaneringsdeskundige. De erkende bodembeheerorganisatie spreekt zich er binnen dertig werkdagen over uit.',
  'siteSoil.flanders.contract':
    'De bouwheer zorgt dat het technisch verslag en de conformverklaring deel uitmaken van de aanbestedings- of contractdocumenten.',
  'siteSoil.flanders.registered':
    'De aannemer en de vervoerder zijn allebei aangemeld bij een erkende bodembeheerorganisatie.',
  'siteSoil.flanders.start':
    'Voor de werken starten, meldt de aannemer de startdatum aan de organisatie.',
  'siteSoil.flanders.permit':
    'Voor de bodem wordt verplaatst, vraagt de aannemer een grondverzettoelating aan. De organisatie reikt ze uit binnen vijf werkdagen als de bodem geschikt is voor het beoogde gebruik.',
  'siteSoil.flanders.transport':
    'Bij de bodem hoort tijdens het vervoer een transportdocument. De aannemer bewaart het ingevulde document minstens vijf jaar.',
  'siteSoil.flanders.receipt':
    'De ontvanger bevestigt de geleverde hoeveelheden. De aannemer bezorgt die ontvangstverklaring aan de organisatie, krijgt het bodembeheerrapport en geeft een kopie aan de bouwheer en de eindgebruiker.',
  'siteSoil.flanders.noReport':
    'Geen verslag nodig? De aannemer meldt het vervoer toch aan de organisatie voor het begint en de hoeveelheid achteraf, en heeft de verklaring van de bouwheer dat er geen verslag nodig is. Voertuigen met een maximaal toegelaten massa van minder dan 3,5 ton zijn vrijgesteld van de transportmelding.',
  'siteSoil.flanders.mix':
    'Meng geen partijen van verschillende kwaliteit om ze bruikbaar te maken.',
  'siteSoil.flanders.others':
    'Ook de openbare weg, een oude wegbedding en een wegberm zijn verdachte grond. Worden kleine partijen van verschillende herkomst samengevoegd tot meer dan 250 m³, dan is er toch een verslag nodig.',
  'siteSoil.flanders.source':
    'VLAREBO (besluit van de Vlaamse Regering van 14 december 2007), art. 158 tot 200, zoals gelezen op 23 december 2026. De codes van goede praktijk zijn niet gelezen. Niet gevalideerd door een specialist. Flie weet niet of een grond verdacht is, en meldt en registreert niets.',
  'siteSoil.wallonia.title': 'Uitgegraven grond (Wallonië)',
  'siteSoil.wallonia.scope': 'Voor grond die op deze werf wordt uitgegraven en afgevoerd.',
  'siteSoil.wallonia.free': 'Wanneer deze regels niet gelden',
  'siteSoil.wallonia.small':
    'Er gaat in totaal hoogstens 20 m³ grond van de werf, de site is niet verdacht en de herkomst is altijd aan te tonen.',
  'siteSoil.wallonia.stays':
    'De grond wordt op de site zelf hergebruikt, in een gebied met hetzelfde of een minder gevoelig gebruik, en de site is niet verdacht.',
  'siteSoil.wallonia.check':
    'Laat de kwaliteit van de grond controleren voor hij de werf verlaat, of in de vergunde installatie waar hij naartoe gaat. De bouwheer beslist welke van de twee en draagt de kosten.',
  'siteSoil.wallonia.noCheck':
    'Er is geen controle nodig als in totaal hoogstens 400 m³ een niet-verdachte site verlaat, naar een site met hetzelfde of een minder gevoelig gebruik.',
  'siteSoil.wallonia.notify':
    'Meld het grondverzet elektronisch voor het begint. Wie beslist waar de grond heen gaat en het vervoer regelt, doet dat.',
  'siteSoil.wallonia.answer':
    'Wacht op het vervoersdocument: binnen 24 uur voor een vergunde installatie of stortplaats, anders binnen twee dagen. Komt er ook na een herinnering geen antwoord, dan geldt het als geweigerd.',
  'siteSoil.wallonia.transport':
    'Elk voertuig heeft het vervoersdocument in twee exemplaren bij zich, met het uur van vertrek en aankomst. De vervoerder bewaart een ondertekend exemplaar minstens vijf jaar.',
  'siteSoil.wallonia.end':
    'Meld het einde van het grondverzet naar elke bestemming binnen acht werkdagen.',
  'siteSoil.wallonia.pollution':
    'Vind je verontreiniging, verwittig dan meteen de bouwheer, de exploitant of wie het terrein bewaakt. De site geldt dan als verdacht.',
  'siteSoil.wallonia.cost':
    'De offerte en de factuur vermelden de kosten van het grondbeheer; bij de factuur hoort een afschrift van de documenten.',
  'siteSoil.wallonia.source':
    'Besluit van de Waalse Regering van 5 juli 2018 over het beheer en de traceerbaarheid van grond, tekst bijgewerkt tot 17 juni 2026, zoals gelezen op 23 december 2026. Niet gevalideerd door een specialist. Flie weet niet of een site verdacht is, en meldt en registreert niets.',
  'siteSoil.brussels.title': 'Uitgegraven grond (Brussel)',
  'siteSoil.brussels.scope':
    'Voor grond die in of op de bodem wordt gebruikt: om terreinen op te vullen, te nivelleren, te stabiliseren of op te hogen, niet in een constructie.',
  'siteSoil.brussels.free': 'Wanneer er geen technisch verslag nodig is',
  'siteSoil.brussels.small':
    'Er wordt in totaal minder dan 250 m³ uitgegraven op een perceel dat niet in de inventaris van de bodemtoestand staat, of enkel in categorie 1.',
  'siteSoil.brussels.outside':
    'De grond komt van buiten Brussel, bedraagt in totaal minder dan 250 m³ en vertoont geen aanwijzingen van verontreiniging.',
  'siteSoil.brussels.report':
    'Voor de grond wordt gebruikt, stelt een bodemverontreinigingsdeskundige een technisch verslag op. De geregistreerde grondbeheerorganisatie heeft 30 dagen om het goed te keuren of aanvullingen te vragen.',
  'siteSoil.brussels.who':
    'Het verslag is ten laste van de eerste houder van de grond: de opdrachtgever van de grondwerken of, bij gebrek daaraan, de aannemer die ervoor verantwoordelijk is.',
  'siteSoil.brussels.registered':
    'De opdrachtgever van het vervoer en de vervoerder zijn allebei ingeschreven bij een grondbeheerorganisatie.',
  'siteSoil.brussels.declare':
    'Geef het vervoer aan voor het begint, en ook hergebruik op hetzelfde perceel. De organisatie antwoordt binnen vijf dagen; wacht op haar toelating.',
  'siteSoil.brussels.mix':
    'Meng geen partijen van verschillende kwaliteit om ze bruikbaar te maken, en hou ze gescheiden in de vrachtwagen.',
  'siteSoil.brussels.documents':
    'De opdrachtgever van het vervoer bezorgt de traceerbaarheidsdocumenten binnen vijf dagen na elk transport aan de organisatie.',
  'siteSoil.brussels.receipt':
    'Waar de grond wordt gebruikt, bevestigt de eindgebruiker of diens aannemer binnen vijftien dagen de ontvangen hoeveelheden en het gebruik.',
  'siteSoil.brussels.contract':
    'De aanbestedings- of contractdocumenten bevatten clausules die deze regels waarborgen.',
  'siteSoil.brussels.source':
    'Brudalex (besluit van 1 december 2016), art. 4.9.1 tot 4.9.14, van kracht sinds 1 augustus 2025, zoals gelezen op 23 december 2026. Documenten elektronisch uitwisselen wordt verplicht op 13 augustus 2027. Niet gevalideerd door een specialist. Flie raadpleegt de inventaris van de bodemtoestand niet, en geeft niets aan en registreert niets.',
  'siteDossier.title': 'Papieren in het dossier',
  'siteDossier.hint':
    'Het kantoor houdt het dossier bij. Referenties en kopieën worden hier niet getoond. Vraag het kantoor om een document in te vullen of te verbeteren.',
  'siteDossier.asOf': 'Geldigheid op {date}.',
  'siteDossier.crew': 'Ploeg',
  'siteDossier.employers': 'Werkgevers',
  'siteDossier.noCrew': 'Niemand is aan deze werf toegewezen.',
  'siteDossier.engagement': 'Werkgever: {employer}. Tewerkgesteld als: {posting}.',
  'siteDossier.noEngagement': 'Geen tewerkstelling ingevuld.',
  'siteDossier.papersOf': 'Papieren van {name}',
  'siteDossier.notRecorded': 'Niet ingevuld: {kinds}.',
  'siteDossier.askOffice':
    'Gedetacheerd naar België, maar geen geldige {kinds} ingevuld. Vraag het aan het kantoor vóór het werk begint.',
  'siteDossier.noPapers': 'Geen papieren ingevuld.',
  'planSafety.title': 'Veiligheidskwalificaties',
  'planSafety.hint':
    'Geplande werknemers die een kwalificatie missen die je bedrijf die dag op die werf vraagt. Een waarschuwing houdt de planning of de gewerkte uren nooit tegen.',
  'planSafety.allClear':
    'Iedereen die deze week gepland is, heeft wat je bedrijf op hun werven vraagt.',
  'planSafety.item': '{name} op {site} op {date}',
  'planSafety.itemDays': '{name} op {site}: {days} geplande dagen, van {from} tot {to}',
  'planSafety.open': 'Vul het in voor {name} in het dossier',
  'planLending.title': 'Eigen werknemers op het project van een ander bedrijf',
  'planLending.question': 'Wordt {name} ter beschikking gesteld van een ander bedrijf?',
  'planLending.item':
    'Gepland op {site} op {date}; de keten van bedrijven die voor het project is ingevuld, bevat uw bedrijf niet.',
  'planLending.itemDays':
    'Gepland op {site}: {days} dagen, van {from} tot {to}; de keten van bedrijven die voor het project is ingevuld, bevat uw bedrijf niet.',
  'planLending.hint':
    'Eigen werknemers ter beschikking stellen van een ander bedrijf vraagt vooraf de toestemming van de door de Koning aangewezen ambtenaar of, in twee beperkte gevallen, een verwittiging door de gebruiker minstens 24 uur vooraf, en een geschrift dat vóór de terbeschikkingstelling is ondertekend (wet van 24 juli 1987, art. 32). Werkt uw bedrijf op dit project, voeg het dan toe aan de keten; wordt de werknemer ter beschikking gesteld, noteer dat dan. Flie beslist niets, meldt niets en blokkeert de planning nooit; dit is niet door een specialist nagekeken.',
  'planLending.sector':
    'In de bouw (PC 124) voegt de bindende sectorcao van 12 juni 2014 voorwaarden toe. Het kan alleen tussen bedrijven van PC 124 waarvoor geen inhoudingsplicht geldt, alleen bij een tijdelijke toename van werk of voor technische bijstand, en hoogstens drie maanden. De aanvraag loopt via de plaatselijke werkgeversorganisatie, met het model van de cao, dat ook de werknemer en de vakbondsafvaardiging van de gebruiker ondertekenen (is er geen: de lokale vakbonden). Beginnen kan pas na de toestemming van de arbeidsinspectie (art. 4 tot 6 en 10 tot 13). Vraag de inspectie of de verwittiging 24 uur vooraf in de bouw nog volstaat. De werknemer mag niet minder krijgen dan wie bij de gebruiker hetzelfde werk doet, en ook de gebruiker staat in voor het loon (wet, art. 32, § 4). Worden de regels niet gevolgd, dan kan de werknemer gelden als vast in dienst bij de gebruiker en staan beide bedrijven in voor het loon (wet, art. 31, § 3 en § 4).',
  'planLending.long':
    'Dit is langer dan drie maanden, het maximum van de bouwcao van 12 juni 2014 (art. 6). Vraag het uw adviseur voor u doorgaat.',
  'planLending.answered':
    'Beantwoord: een notitie over terbeschikkingstelling dekt elke geplande dag.',
  'planLending.partly':
    '{open} van de {days} geplande dagen zijn niet gedekt door een notitie over terbeschikkingstelling.',
  'planLending.record': 'Terbeschikkingstelling noteren',
  'planLending.recordFor': 'Terbeschikkingstelling noteren voor {name}',
  'planLending.change': 'Verbeteren',
  'planLending.changeFor': 'De notitie over terbeschikkingstelling van {name} verbeteren',
  'planLending.remove': 'Verwijderen',
  'planLending.removeFor': 'De notitie over terbeschikkingstelling van {name} verwijderen',
  'planLending.confirmRemove':
    'Deze notitie verwijderen? Het auditlogboek houdt bij dat ze bestond.',
  'planLending.borrower': 'Gebruiker (ontlenend bedrijf)',
  'planLending.byNumber': 'Een ander bedrijf, op ondernemingsnummer',
  'planLending.companyNumber': 'Ondernemingsnummer',
  'planLending.startsOn': 'Eerste dag',
  'planLending.endsOn': 'Laatste dag',
  'planLending.referenceKind': 'Referentie',
  'planLending.kind.none': 'Nog geen referentie',
  'planLending.kind.permission': 'Voorafgaande toestemming',
  'planLending.kind.notice': 'Verwittiging door de gebruiker',
  'planLending.reference': 'Referentienummer',
  'planLending.save': 'Notitie opslaan',
  'planLending.saved': 'Notitie over terbeschikkingstelling opgeslagen.',
  'planLending.removed': 'Notitie over terbeschikkingstelling verwijderd.',
  'planLending.note': 'Ter beschikking gesteld van {company} van {from} tot {to}.',
  'planLending.noteKind': '{kind}, zonder referentie.',
  'planLending.noteReference': '{kind}: {reference}.',
  'planLending.numbered': 'ondernemingsnummer {number}',
  'planLending.notOwnEmployee':
    'Deze werknemer heeft op de eerste dag geen tewerkstelling bij uw bedrijf; het bedrijf kan hem dus niet ter beschikking stellen.',
  'planLending.ownCompany': 'Kies een ander bedrijf dan uw eigen bedrijf.',
  'planLending.tooMany': 'Deze werknemer heeft al 100 notities. Verwijder eerst oude.',
  'planLending.noteHint':
    'Een notitie over terbeschikkingstelling bewaart de gebruiker, de eerste en laatste dag en, als u ze hebt, de referentie van de voorafgaande toestemming van de ambtenaar of van de verwittiging door de gebruiker (art. 32, § 1). Ze beantwoordt deze vraag voor de dagen die ze dekt. Flie controleert geen toestemming en bewaart geen kopie van het geschrift dat art. 32, § 2 vraagt. Alleen beheerders zien deze notities; de werknemer vindt ze in de export van zijn persoonsgegevens.',
  'planLending.openChain': 'Open de ketens van de projecten bij Werven',
  'planInstructions.title': 'Werknemers van een andere onderneming in deze planning',
  'planInstructions.item': '{site}: {employer}, geplande werknemers: {count}, van {from} tot {to}.',
  'planInstructions.rule':
    'Geen overeenkomst in de projectkettingen van deze werven waarbij uw onderneming partij is, vermeldt dat ze de instructies bepaalt die u deze werknemers mag geven. Een planning kan zo’n instructie zijn. Instructies aan werknemers van een andere werkgever mogen alleen als een schriftelijke overeenkomst tussen beide ondernemingen ze uitdrukkelijk en gedetailleerd bepaalt; de verplichtingen inzake welzijn op het werk, zoals veiligheidsinstructies, vallen erbuiten (wet van 24 juli 1987, art. 31). U kunt de clausule vastleggen in de ketting van het project. U kunt de planning toch publiceren; Flie beslist niets, en dit is niet door een specialist nagekeken.',
  'mySafety.title': 'Mijn veiligheidskwalificaties',
  'mySafety.hint':
    'Zoals je bedrijf ze invulde. Vraag het kantoor als er iets niet klopt of ontbreekt.',
  'overview.dossier':
    'Dossier: {ending} documenten lopen binnen 30 dagen (arbeidsvergunningen: 120) af en {ended} zijn afgelopen.',
  'overview.dossierLink': 'Het dossier openen',
  'ready.title': 'Klaar om te starten',
  'ready.hint':
    'Wie en wat er gepland is, en wat nog niet klaar is: hiaten in wat in Flie is ingevuld, en vragen die Flie niet kan beslissen omdat de wet erachter niet is vastgelegd.',
  'ready.day': 'Te controleren dag',
  'ready.today': 'Vandaag',
  'ready.tomorrow': 'Morgen',
  'ready.summary': '{date}: {gaps} hiaten en {unknowns} open vragen.',
  'ready.unpublished':
    'De planning heeft wijzigingen die nog niet gepubliceerd zijn; deze controle leest het ontwerp.',
  'ready.nothingPlanned': 'Niemand is op deze dag gepland.',
  'ready.gap': 'Hiaat',
  'ready.unknown': 'Niet beslist',
  'ready.next': 'Volgende stap: {action}.',
  'ready.readyWorkers': 'Klaar: {names}.',
  'ready.readySites': 'Werven klaar: {names}.',
  'startNotices.title': 'Meldingen voor een werf start',
  'startNotices.hint':
    'Voor werven waarvan de eerste geplande dag binnen 60 dagen valt. De laatste dag is geteld in kalenderdagen terug vanaf die eerste dag in de planning, en schuift dus mee met de planning. Hier niet meegeteld: in Brussel meldt de houder van een uitvoeringsvergunning voor een bouwplaats op de weg de start, of dat de werken niet doorgaan, minstens vijf werkdagen vooraf (ordonnantie van 3 mei 2018, art. 56). Flie verstuurt niets en beslist niet of de melding voor uw werken geldt. Niet gevalideerd door een specialist.',
  'startNotices.due': 'Uiterlijk op {date}',
  'startNotices.late': 'Moest uiterlijk op {date}',
  'startNotices.doneOn': 'Gedaan op {date}',
  'startNotices.done': 'Vandaag gedaan',
  'startNotices.rule.gipod-entered':
    'voer de werken in GIPOD in, voor “{permit}”. Start gepland op {start}. Vier weken vooraf, voor werken van meer dan een dag die een rijstrook innemen of een straat afsluiten, of die meer dan 3 m² of 10 meter weg openleggen (besluit van 9 december 2016, art. 3/1 en 3/4). De grootste werken: twee maanden vooraf, of zes als andere leidingen misschien verplaatst moeten worden. Kleinere grondwerken: de werkdag ervoor; dringende hebben eigen termijnen. Voor werken groter dan 50 m² ook een projectaanvraag 60 dagen vooraf, tenzij er zes maanden vooraf een coördinatievergadering was (GIPOD-decreet, art. 11/1).',
  'startNotices.rule.brussels-notice':
    'hang het bericht uit op de werf, als “{permit}” een stedenbouwkundige vergunning is. Start gepland op {start}. Minstens acht dagen voor de opening van de werf (besluit van 8 september 2011, art. 4).',
  'startNotices.rule.brussels-letter':
    'verstuur de startbrief aangetekend, als “{permit}” een stedenbouwkundige vergunning is. Start gepland op {start}. Minstens acht dagen vooraf (BWRO, art. 194/2).',
  'startNotices.rule.wallonia-letter':
    'de vergunninghouder meldt de start aan de gemeente en de gemachtigde ambtenaar, als “{permit}” een stedenbouwkundige vergunning is. Start gepland op {start}. Vijftien dagen vooraf (CoDT, art. D.IV.71). Voor een nieuw gebouw of een grotere grondoppervlakte keurt het gemeentecollege ook de op het terrein uitgezette inplanting goed, vóór de startdag (art. D.IV.72); in de Duitstalige Gemeenschap zet de gemeente ze zelf uit.',
  'startNotices.rule.wallonia-notice':
    'hang het bericht uit op de werf, als “{permit}” een stedenbouwkundige vergunning is. Start gepland op {start}. Voor de opening van de werf (CoDT, art. D.IV.70).',
  'ready.noClaim':
    'Flie controleert alleen wat hier is ingevuld. Het controleert niets bij een overheidsdienst en zegt nooit dat een aangifte, Limosa-melding of Dimona bestaat. Of een aangifte van werken nodig is, staat op de pagina Verplichtingen; deze controle toont het nog niet.',
  'ready.openSite': 'De werf openen',
  'ready.openAsbestos': 'De asbestvraag openen',
  'ready.code.asbestos-open':
    'Niemand heeft geregistreerd wat er bekend is over asbest voor dit werk op {site}. Voor onderhoud, herstelling, verwijdering of sloop moet de aannemer de nodige maatregelen nemen om verdachte materialen te identificeren (codex over het welzijn op het werk, art. VI.3-10, § 1). Niet gevalideerd door een specialist.',
  'ready.code.asbestos-doubt':
    'Voor dit werk op {site} staat asbest geregistreerd als twijfel. Bij de geringste twijfel wordt verdacht materiaal behandeld als asbest (codex over het welzijn op het werk, art. VI.3-10, § 1). Niet gevalideerd door een specialist.',
  'ready.openGroundWorks': 'De grondwerken openen',
  'ready.code.ground-plans-missing':
    'Grondwerken gepland op {site}, geen plannen geregistreerd als ontvangen. In Vlaanderen mogen grondwerken pas starten nadat de KLIP-plannen ontvangen zijn (KLIP-decreet, art. 11, § 2, minstens sinds 1 januari 2016 van kracht). Manuele grondwerken en overmacht vragen geen planaanvraag (art. 8); Flie beslist dat niet. Niet gevalideerd door een specialist.',
  'ready.code.ground-region-unknown':
    'Grondwerken gepland op {site}; het gewest van de werf is niet geregistreerd. In Vlaanderen starten grondwerken pas nadat de KLIP-plannen ontvangen zijn (KLIP-decreet, art. 11, § 2). Niet gevalideerd door een specialist.',
  'ready.code.pipeline-steps':
    'Werken bij een vervoerleiding op {site}, gepland op {date}. Niet geregistreerd: {steps}.',
  'ready.pipeline.answers': 'het antwoord van alle vervoerders',
  'ready.pipeline.confirmation': 'de telefonische bevestiging van de start',
  'ready.pipeline.findings': 'het ondertekende document van vaststelling',
  'ready.pipeline.by': 'Bel de vervoerders uiterlijk op {date}.',
  'ready.pipeline.source':
    'Koninklijk besluit van 21 september 1988, art. 4 en 5. Dringende herstellingen en werken voor een vervoerder of netbeheerder volgen andere stappen; Flie beslist niet welke. Niet gevalideerd door een specialist.',
  'ready.code.fire-permission-missing':
    'Werk dat brand kan veroorzaken in het bedrijf van een klant op {site}: de vuurvergunning is niet geregistreerd. Wil de klant er eerst een geven?',
  'ready.code.fire-permission-ended':
    'Werk dat brand kan veroorzaken in het bedrijf van een klant op {site}: de geregistreerde vuurvergunning was geldig tot en met {date}. Is er een nieuwe?',
  'ready.code.fire-permission-early':
    'Werk dat brand kan veroorzaken in het bedrijf van een klant op {site}: de geregistreerde vuurvergunning is op deze dag nog niet geldig. Klopt de dag?',
  'ready.code.fire-employer-unknown':
    'Werk dat brand kan veroorzaken in het bedrijf van een klant op {site}: er is geen vuurvergunning geregistreerd, en ook niet of de klant er werknemers heeft. Vraag het aan de klant.',
  'ready.fire.source':
    'Codex over het welzijn op het werk, art. III.3-28. De klant beslist of het nodig is; Flie houdt de dienst niet tegen. Niet nagekeken door een specialist.',
  'ready.openFire': 'Open de vuurvergunning',
  'ready.openWorkers': 'Medewerkers openen',
  'ready.openDossier': 'Het dossier openen',
  // A supervisor's check and the Overview's count (BC11, ADR 0032 amendment).
  'ready.published':
    'Deze controle leest de gepubliceerde planning, voor de werven waar je die dag ploegleider bent.',
  'ready.askOffice':
    'Het kantoor legt de tewerkstellingen en het dossier vast: vraag hen een hiaat bij een persoon in te vullen.',
  'ready.overview': 'Nog niet klaar om te starten:',
  'ready.overviewToday': 'Vandaag: {gaps} hiaten en {unknowns} open vragen',
  'ready.overviewTomorrow': 'Morgen: {gaps} hiaten en {unknowns} open vragen',
  'ready.code.no-engagement':
    'geen tewerkstelling op deze dag, of gedeactiveerd. Verleng de tewerkstelling of verplaats de shift.',
  'ready.code.posting-unknown':
    'hoe deze persoon tewerkgesteld is, is niet ingevuld. Vul het in het dossier in.',
  'ready.code.posted-without':
    'gedetacheerd naar België, zonder geldige {kinds} ingevuld. Vraag je adviseur of die nodig is, en vul de referentie in het dossier in.',
  // A posted worker without a current Limosa reference (ADR 0032 amendment of 5 December 2026).
  'ready.code.chain-check':
    'voor je rechtstreekse onderaannemer “{name}” is geen dag ingevuld voor {parts}. Vraag dit vóór de start van het werk en vul de dag in de keten van het project in (wet van 30 april 1999, Vlaams art. 12/4, § 1; besluit van de Vlaamse Regering van 7 december 2018, art. 79/1 tot 79/3). Alleen advies, niet gevalideerd door een specialist.',
  'ready.chain.statement': 'de schriftelijke verklaring',
  'ready.chain.documents': 'de documenten over werknemers van buiten de EU',
  'ready.openChain': 'Open de keten bij Werven',
  'ready.code.limosa-missing':
    'gedetacheerd naar België, zonder geldige Limosa-melding ingevuld. Vraag vóór de eerste dag het Limosa-ontvangstbewijs van deze persoon, het L-1-document, en vul de referentie in het dossier in. Wordt er vóór de start van het werk geen voorgelegd, dan meldt je bedrijf zelf de identiteitsgegevens van deze persoon: in het portaal van de sociale zekerheid, onder Limosa, de melding die de RSZ-instructies „ontbreken van formulier L-1” noemen.',
  'ready.code.limosa-own':
    'ingevuld als gedetacheerd naar België met je bedrijf als werkgever, zonder geldige Limosa-melding. Volgens de RSZ gaat Limosa in principe over werknemers die niet aan de Belgische sociale zekerheid zijn onderworpen; de wet dekt wie gewoonlijk in een ander land werkt of er werd aangeworven. Controleer eerst of deze persoon echt naar België gedetacheerd is; is dat zo, doe dan de Limosa-melding vóór het werk begint, en vul de referentie in het dossier in.',
  'ready.limosa.today':
    'De melding moest gebeuren vóór het werk begon. Is het werk al begonnen zonder ontvangstbewijs, doe ze dan meteen.',
  'ready.limosa.notes': 'Over Limosa:',
  'ready.limosa.employee':
    'Voor een werknemer geldt dit ook voor werknemers van onderaannemers verder in de keten. Jouw melding vervangt de melding van de werkgever niet.',
  'ready.limosa.selfEmployed':
    'Een zelfstandige, of zijn lasthebber, doet de melding. Bouw- en schoonmaakwerk zijn risicosectoren, dus hetzelfde geldt, met het RSVZ in plaats van de RSZ. Voor ander werk is Limosa misschien niet van toepassing: controleer het voor je erop rekent.',
  'ready.limosa.exemptions':
    'De vrijstelling van 8 dagen voor het installeren van geleverde goederen geldt niet voor bouwwerk. Andere vrijstellingen zijn beperkt, bijvoorbeeld een technicus van een buitenlandse leverancier die een dringende herstelling doet aan een machine die die leverancier leverde, met een verblijf van hoogstens 5 dagen per kalendermaand: controleer de voorwaarden, en zet de tewerkstelling dan op vrijgesteld in het dossier.',
  'ready.code.qualification-ended':
    'de kwalificatie {label} liep af op {date}. Vul de nieuwe in, of vraag het na bij de werknemer.',
  'ready.code.safety-missing':
    'mist wat je bedrijf vraagt op {site}: {lacks}. Vul het in in het dossier, of plan iemand anders.',
  'ready.code.site-closed':
    'deze werf is niet open voor werk. Verplaats de shift of heropen de werf.',
  'ready.code.no-declaration':
    'geen aangifte van werken ingevuld voor deze dag, dus de verplichtingen kunnen niet beslist worden. Vul de aangifte in op de werfpagina.',
  'ready.code.no-ciao-link':
    'CIaO-registratie is hier verplicht en de werf heeft geen officiële registratielink. Voeg de link toe op de werfpagina.',
  // Site permits (BC16, ADR 0036).
  'sitePermits.title': 'Vergunningen',
  'sitePermits.hint':
    'Vergunningen die een gemeente of wegbeheerder voor deze werf afleverde, zoals de inname van de openbare weg met een container, stelling of kraan. Flie bewaart de referentie en de data, en de vergunning als pdf als je die toevoegt. Het vraagt zelf geen vergunning aan.',
  'sitePermits.none': 'Geen vergunning ingevuld voor deze werf.',
  'sitePermits.kind.container': 'Container op de openbare weg',
  'sitePermits.kind.scaffold': 'Stelling op de openbare weg',
  'sitePermits.kind.crane': 'Kraan of lift op de openbare weg',
  'sitePermits.kind.parking-ban': 'Parkeerverbod',
  'sitePermits.kind.road-closure': 'Afsluiting van de weg',
  'sitePermits.kind.signalling': 'Signalisatievergunning',
  'sitePermits.kind.other': 'Andere vergunning',
  'sitePermits.state.not-yet': 'Nog niet geldig',
  'sitePermits.state.valid': 'Geldig',
  'sitePermits.state.ending': 'Loopt binnenkort af',
  'sitePermits.state.ended': 'Afgelopen',
  'sitePermits.issuedBy': 'Afgeleverd door {authority}',
  'sitePermits.referenceShown': 'referentie {reference}',
  'sitePermits.kindField': 'Soort vergunning',
  'sitePermits.label': 'Naam van de vergunning',
  'sitePermits.authority': 'Afgeleverd door (optioneel)',
  'sitePermits.authorityHint': 'De gemeente of wegbeheerder, zoals op de vergunning.',
  'sitePermits.reference': 'Referentie',
  'sitePermits.validFrom': 'Eerste dag',
  'sitePermits.validUntil': 'Laatste dag',
  'sitePermits.conditions': 'Voorwaarden',
  'sitePermits.conditionsHint':
    'Uren, signalisatie of andere voorwaarden van de vergunning, zoals de ploeg ze moet kennen.',
  'sitePermits.add': 'Vergunning invullen',
  'sitePermits.save': 'Vergunning opslaan',
  'sitePermits.saved': 'Vergunning ingevuld.',
  'sitePermits.extend': 'Verlengen',
  'sitePermits.extendOne': '“{name}” verlengen',
  'sitePermits.extendLabel': 'Nieuwe laatste dag van “{name}”',
  'sitePermits.extendSave': 'Nieuwe laatste dag opslaan',
  'sitePermits.extended': 'Laatste dag gewijzigd.',
  'sitePermits.remove': 'Verwijderen',
  'sitePermits.removeOne': '“{name}” verwijderen',
  'sitePermits.confirmRemove':
    '“{name}” verwijderen? Verwijder alleen een vergunning die per vergissing werd ingevuld; verleng een vergunning die vernieuwd werd. De pdf gaat mee weg.',
  'sitePermits.removed': 'Vergunning verwijderd.',
  'sitePermits.siteArchived':
    'Deze werf is gearchiveerd, dus er kan geen vergunning voor ingevuld worden.',
  'sitePermits.tooMany': 'Voor deze werf zijn al 50 vergunningen ingevuld. Verwijder eerst oude.',
  'sitePermits.endBeforeStart': 'De laatste dag kan niet voor de eerste dag liggen.',
  'sitePermits.reminder': 'Vergunningen die binnen {days} dagen aflopen: {count}.',
  'sitePermits.reminderItem': '“{name}” op {site} loopt af op {date}.',
  'sitePermits.gapsTitle': 'Shiften na het einde van een vergunning',
  'sitePermits.gap':
    '{site}: de vergunning “{name}” die voor deze werf is ingevuld, liep af op {date}, en er zijn shiften gepland op {dates} zonder latere vergunning van deze soort. Verleng de vergunning op de werfpagina, of verplaats de shiften.',
  'sitePermits.gapsHint':
    'Berekend uit de vergunningen die in Flie zijn ingevuld, voor de getoonde week. Flie beslist niet of een werf een vergunning nodig heeft.',
  'sitePermits.openSite': 'Werf openen',
  'sitePermits.settingsTitle': 'Herinneringen voor vergunningen',
  'sitePermits.settingsHint':
    'Hoeveel dagen voor de laatste dag van een vergunning of een voertuigdocument het Overzicht het kantoor eraan herinnert.',
  // A vehicle's papers (BC45, ADR 0049).
  'vehiclePapers.summary': 'Documenten: {status}',
  'vehiclePapers.noCertificate': 'geen keuringsbewijs geregistreerd',
  'vehiclePapers.certificateUntil': 'keuringsbewijs tot {date}',
  'vehiclePapers.certificateEnded': 'keuringsbewijs verlopen op {date}',
  'vehiclePapers.hint':
    'Typ de datums die op de documenten staan. Flie bewaart een referentie en datums, nooit een kopie, en berekent geen keuringstermijn of geldigheid: de gewesten hebben de regels gewijzigd en de gelezen teksten mengen hun versies. Het Overzicht herinnert u eraan voor een document verloopt en de Planning meldt een voertuig dat gepland is na het einde van zijn keuringsbewijs; niets houdt een rit tegen. Niet nagekeken door een specialist.',
  'vehiclePapers.kind': 'Document',
  'vehiclePapers.kind.inspection-certificate': 'Keuringsbewijs',
  'vehiclePapers.kind.exceptional-transport': 'Vergunning uitzonderlijk vervoer',
  'vehiclePapers.withCategory': '{kind}, categorie {category}',
  'vehiclePapers.validUntil': 'Geldig tot',
  'vehiclePapers.reference': 'Referentie (optioneel)',
  'vehiclePapers.category': 'Categorie (optioneel)',
  'vehiclePapers.noCategory': 'Niet opgegeven',
  'vehiclePapers.categoryOption': 'Categorie {category}',
  'vehiclePapers.categoryHint':
    'Zoals de vergunning ze vermeldt. Flie leidt uit de categorie geen geldigheid af: typ de einddatum die op de vergunning staat.',
  // The Walloon on-board line (ADR 0049 amendment of 7 December 2026).
  'vehiclePapers.onBoardHint':
    'De vergunning en de eventuele bijlagen moeten aan boord van het uitzonderlijke voertuig zijn, of in het begeleidende voertuig van de verkeerscoördinator als die er is. In Vlaanderen moet het de originele zijn (koninklijk besluit van 2 juni 2010, art. 36); in Wallonië geldt het decreet van 4 april 2019 (art. 8, § 2). Vraag het voor Brussel aan de overheid die de vergunning gaf. Flie controleert dit niet. Niet nagekeken door een specialist.',
  'vehiclePapers.regionalPages': 'Officiële pagina’s van de gewesten over dit document:',
  'vehiclePapers.item': '{name}, tot {date}',
  'vehiclePapers.itemRef': '{name} {reference}, tot {date}',
  'vehiclePapers.state.valid': 'Geldig',
  'vehiclePapers.state.ending': 'Verloopt binnenkort',
  'vehiclePapers.state.ended': 'Verlopen',
  'vehiclePapers.add': 'Document registreren',
  'vehiclePapers.addFor': 'Een document registreren voor {vehicle}',
  'vehiclePapers.save': 'Document opslaan',
  'vehiclePapers.saveFor': 'Het document van {vehicle} opslaan',
  'vehiclePapers.change': 'Wijzigen',
  'vehiclePapers.changeFor': '{name} van {vehicle} wijzigen',
  'vehiclePapers.remove': 'Verwijderen',
  'vehiclePapers.removeFor': '{name} van {vehicle} verwijderen',
  'vehiclePapers.confirmRemove':
    '“{name}” verwijderen? Doe dit alleen voor een document dat per vergissing is geregistreerd.',
  'vehiclePapers.saved': 'Document opgeslagen.',
  'vehiclePapers.removed': 'Document verwijderd.',
  'vehiclePapers.archived': 'Dit voertuig is gearchiveerd; registreer er geen nieuw document voor.',
  'vehiclePapers.tooMany':
    'Voor dit voertuig zijn al 50 documenten geregistreerd. Verwijder eerst oude.',
  'vehiclePapers.reminder': 'Voertuigdocumenten die binnen {days} dagen verlopen: {count}.',
  'vehiclePapers.reminderItem': '{name} van {vehicle} verloopt op {date}.',
  'vehiclePapers.derogation': 'Afwijking of vergunning voor de lage-emissiezone {zone}',
  'vehiclePapers.openVehicles': 'Voertuigen openen',
  'vehiclePapers.notesTitle': 'Voertuigen gepland na het einde van hun keuringsbewijs',
  'vehiclePapers.note':
    '{vehicle}: keuringsbewijs verlopen op {date}, en het voertuig is gepland op {dates} met {names}. Registreer het nieuwe keuringsbewijs bij Voertuigen, of plan een ander voertuig.',
  'vehiclePapers.notesHint':
    'Berekend uit de einddatums die bij Voertuigen zijn ingevuld, voor de getoonde week. Enkel advies: de planning wordt toch gepubliceerd en geen rit wordt tegengehouden.',
  'sitePermits.reminderDays': 'Dagen voor de laatste dag',
  'sitePermits.settingsSaved': 'Herinnering opgeslagen.',
  // Permit reminders by e-mail (BC16, ADR 0052).
  'permitReminders.title': 'Herinneringen per e-mail',
  'permitReminders.linkHint':
    'een e-mail aan het kantoor voordat een vergunning of een voertuigdocument afloopt',
  'permitReminders.back': 'Instellingen',
  'permitReminders.intro':
    'Flie kan elke nacht de eigen mailbox van het bedrijf mailen, het adres waarvan uw installatie e-mail verstuurt, één keer voor elke vergunning of elk voertuigdocument waarvan de laatste dag binnen de herinneringstermijn valt en waarvoor geen later document van dezelfde soort geregistreerd is. Alleen advies: het herhaalt wat het kantoor registreerde.',
  'permitReminders.settingTitle': 'Het kantoor mailen',
  'permitReminders.enable': 'Het kantoor mailen voordat een vergunning afloopt',
  'permitReminders.enableHint':
    'Eén keer per vergunning en laatste dag, ten hoogste {days} dagen vooraf, zoals ingesteld onder Instellingen. Een verlengde vergunning geeft één nieuwe herinnering.',
  'permitReminders.enablePapers': 'Het kantoor mailen voordat een voertuigdocument afloopt',
  'permitReminders.enablePapersHint':
    'Een keuringsbewijs of vergunning voor uitzonderlijk vervoer van een actief voertuig, één keer per document en laatste dag, ten hoogste {days} dagen vooraf. De e-mail noemt het voertuig, het document en de laatste dag; nooit de nummerplaat of wie ermee rijdt.',
  'permitReminders.papersLogTitle': 'Verstuurde herinneringen voor voertuigdocumenten',
  'permitReminders.papersAdvice':
    'Flie herhaalt de datum die van het document werd overgetypt: het berekent geen keuringstermijn of geldigheid en blokkeert geen rit.',
  'permitReminders.mail.configured':
    'Er is een mailprovider ingesteld: herinneringen gaan naar het adres waarvan uw installatie verstuurt.',
  'permitReminders.mail.notConfigured':
    'Voor deze installatie is geen mailprovider ingesteld, dus er wordt niets verstuurd. Het Overzicht toont nog steeds de vergunningen die binnenkort aflopen. Wie de installatie beheert, kan er een instellen (installatiegids, mailprovider).',
  'permitReminders.mail.demo':
    'Dit is een demo: die verstuurt nooit e-mail. De lijst hieronder is verzonnen.',
  'permitReminders.saved': 'Herinneringen per e-mail opgeslagen.',
  'permitReminders.logTitle': 'Verstuurde herinneringen voor vergunningen',
  'permitReminders.none': 'Er is nog geen herinnering gemaild.',
  'permitReminders.sent': 'Gemaild op {when}.',
  'permitReminders.pending': 'Wordt verstuurd.',
  'permitReminders.failed':
    'Niet verstuurd op {when}: {reason} Flie probeert het de volgende nacht opnieuw tot de laatste dag voorbij is.',
  'permitReminders.failure.unauthorized': 'de mailprovider weigerde de sleutel.',
  'permitReminders.failure.rejected': 'de mailprovider weigerde het bericht.',
  'permitReminders.failure.rate-limited': 'de limiet van de mailprovider was bereikt.',
  'permitReminders.failure.unavailable': 'de mailprovider was niet bereikbaar.',
  'permitReminders.advice':
    'Flie weet niet of een vergunning nodig is, en ook niet of ze nog geldig is bij de overheid. Niets hier houdt planning of werk tegen.',
  'permitReminders.linkOn': 'e-mail staat aan',
  'permitReminders.linkOff': 'e-mail staat uit',
  // De opvolgdata van het kantoor en de weergave voor de ploeg op Vandaag (ADR 0036-wijziging, 5 december 2026).
  'sitePermits.officeDates': 'Data voor je eigen opvolging (optioneel)',
  'sitePermits.officeDatesHint':
    'Nuttig voor een omgevings- of stedenbouwkundige vergunning, ingevuld als andere vergunning. De uitleg hieronder is een AI-lezing van de gewestelijke teksten, geen juridisch advies. Flie rekent geen termijn uit deze data, zegt nooit dat een vergunning gebruikt mag worden, en een lege datum geeft geen waarschuwing.',
  'sitePermits.noticePostedOn': 'Aanplakking op',
  'sitePermits.noticePostedHint':
    'Brussel: op de werf minstens acht dagen vóór de opening van de werf en tijdens de hele duur van de werken (regeringsbesluit van 8 september 2011, art. 4). Wallonië: op de werf vóór de opening van de werf en tijdens de hele duur ervan. Vlaanderen: binnen tien dagen na ontvangst van de beslissing, gedurende dertig dagen, en de datum wordt in het omgevingsloket ingevoerd; de vergunning mag normaal pas gebruikt worden als binnen vijfendertig dagen na de eerste dag van de aanplakking geen schorsend beroep is gemeld. Bewaar een gedateerde foto van de affiche.',
  'sitePermits.startLetterSentOn': 'Startbrief verstuurd op',
  'sitePermits.startLetterHint':
    'Brussel: minstens acht dagen vóór de start, per aangetekende brief. Wallonië: vijftien dagen vóór de start. Vlaanderen: niet gevonden in de gelezen teksten.',
  'sitePermits.mustStartBy': 'Starten uiterlijk op',
  'sitePermits.mustStartHint':
    'Vlaanderen: de vergunning vervalt als de werken niet starten binnen twee jaar na de definitieve vergunning, meer dan drie opeenvolgende jaren worden onderbroken, of het gebouw niet winddicht is binnen vijf jaar. Brussel: zonder duidelijke start (de ruwbouw, voor bouwwerken) binnen drie jaar na kennisgeving, of bij onderbreking van de werken gedurende meer dan een jaar. Wallonië: voor wat niet af is binnen vijf jaar na de verzending van de vergunning. Verlengingen bestaan; vul de dag zelf in.',
  'sitePermits.noticePostedShown': 'aanplakking op {date}',
  'sitePermits.startLetterShown': 'startbrief verstuurd op {date}',
  'sitePermits.mustStartShown': 'starten uiterlijk op {date}',
  'sitePermits.gipodReference': 'GIPOD-referentie',
  'sitePermits.gipodReferenceHint':
    'Vlaanderen: het nummer dat GIPOD aan de werken of de inname gaf. Flie vraagt niets op bij GIPOD.',
  'sitePermits.gipodRequestedOn': 'Projectaanvraag in GIPOD ingegeven op',
  'sitePermits.gipodRequestedHint':
    'Vlaanderen, sinds 23 juli 2026: voor werken groter dan 50 m², uiterlijk zestig dagen voor de geplande start, tenzij uiterlijk zes maanden voor de start een coördinatievergadering plaatsvond (GIPOD-decreet van 4 april 2014, art. 11/1).',
  'sitePermits.gipodEnteredOn': 'In GIPOD ingegeven op',
  'sitePermits.gipodEnteredHint':
    'Vlaanderen: werken van meer dan een dag waarvoor een signalisatievergunning nodig is en die een rijstrook innemen, eenrichtingsverkeer wijzigen, een straat afsluiten of een omleiding instellen, uiterlijk vier weken voor de geplande start. Grondwerken op de openbare weg: vier weken vooraf als meer dan 3 m² of 10 meter wordt opengebroken of geboord, de werkdag vooraf voor kleinere, twee of zes maanden vooraf voor de grootste (categorie 1), en uiterlijk de eerste werkdag na de start als ze dringend zijn (besluit van 9 december 2016, art. 3/1, 3/4 en 3/7). Sinds 23 juli 2026 worden ook werken aan fysieke infrastructuur groter dan 50 m² ingegeven (GIPOD-decreet, art. 9, § 1/1). Wie de werken laat uitvoeren, geeft ze in, of iemand die daarvoor is aangewezen.',
  'sitePermits.gipodReferenceShown': 'GIPOD {reference}',
  'sitePermits.gipodRequestedShown': 'projectaanvraag in GIPOD ingegeven op {date}',
  'sitePermits.gipodEnteredShown': 'in GIPOD ingegeven op {date}',
  'sitePermits.editDates': 'Opvolgdata',
  'sitePermits.editDatesOne': 'Opvolgdata van “{name}”',
  'sitePermits.saveDates': 'Data opslaan',
  'sitePermits.datesSaved': 'Data opgeslagen.',
  'sitePermits.signalling.flanders-brussels-until':
    'Vlaanderen en Brussel, tot 31 mei 2027: wie de werken uitvoert, signaleert ze. Voorrangs-, verbods-, gebods- en parkeerborden en tijdelijke markeringen vragen een toelating van de burgemeester of zijn gemachtigde, of voor een autosnelweg van de minister of zijn gemachtigde. Bewaar ze bij de werken en toon ze op elk verzoek van de bevoegde overheid, en haal de borden weg als de werken klaar zijn (Wegcode van 1 december 1975, art. 78; ministerieel besluit van 7 mei 1999, art. 1.2.1).',
  'sitePermits.signalling.flanders-from':
    'Vlaanderen, vanaf 1 juni 2027: wie de werken uitvoert, signaleert ze. Voorrangs-, verbods-, gebods- en parkeerborden en tijdelijke markeringen vragen een toelating van de burgemeester of zijn gemachtigde, of voor een autosnelweg van de Vlaamse minister of zijn gemachtigde. De toelating bepaalt welke verkeerstekens gebruikt worden; haal ze weg zodra de werken beëindigd zijn (Vlaams verkeersreglement van 19 juli 2024, art. 55). De regel van het ministerieel besluit van 1999 om de toelating op het werk te bewaren en op verzoek te tonen, staat in de gelezen versies niet als opgeheven voor Vlaanderen; blijf dat doen.',
  'sitePermits.signalling.brussels-from':
    'Brussel, vanaf 1 juni 2027: regel niet vastgelegd. De Brusselse code die de Wegcode van 1975 vervangt, heeft in de gelezen versie geen artikel over de signalisatie van werken. De regel van het ministerieel besluit van 1999 om de toelating op het werk te bewaren en op verzoek te tonen, staat in de gelezen versies niet als opgeheven voor Brussel; blijf dat doen.',
  'sitePermits.signalling.wallonia':
    'Wallonië: toon de toelating op elk verzoek van de bevoegde overheid, en controleer de signalisatie elke dag en na weer dat ze kan verstoren, zoals storm of sneeuw (besluit van de Waalse regering van 16 december 2020, art. 2 en 4).',
  'sitePermits.signalling.wallonia-from':
    'Wallonië, vanaf 1 juni 2027: het besluit van 2020 staat in de gelezen versies niet als opgeheven; de regels over tonen op verzoek en dagelijkse controle blijven gelden.',
  'sitePermits.signalling.about':
    'Een AI-lezing van de gewestelijke teksten, geen juridisch advies. Dit gegeven is niet de toelating zelf.',
  'crewPermits.title': 'Vergunningen voor deze werf',
  'crewPermits.signs':
    'Signalisatie, tot 31 mei 2027: bewaar de toelating bij de werken en toon ze als een overheid erom vraagt. Het werk start pas als de borden staan, en ze gaan weg zodra het klaar is (ministerieel besluit van 7 mei 1999, art. 1.2.1, 1.2.2 en 1.5.1; wegcode, art. 78). Niet gevalideerd door een specialist.',
  'crewPermits.container':
    'Container op de openbare weg: rode en witte strepen vooraan en achteraan, een bord D1 met een oranjegeel knipperlicht aan de kant waar het verkeer passeert, en de naam en het telefoonnummer van de verantwoordelijke voor de signalisatie (zelfde besluit, art. 8).',
  'crewPermits.notThePermit':
    'Overgenomen door het kantoor zodat je de voorwaarden kent. Dit scherm is niet de vergunning, het dossier of een gewaarmerkt afschrift; vraag de vergunning zelf aan het kantoor.',
  'crewPermits.note':
    'Voor een stedenbouwkundige vergunning: in Brussel en Wallonië moeten de vergunning en het hele dossier, of een gewaarmerkt afschrift, op de plaats van de werken liggen. Een Brusselse vergunning voor werken op de openbare weg wordt op verzoek getoond met haar wijzigingen, bijzondere voorwaarden en bericht van opstarting. Voor Vlaanderen is zo’n plicht niet gevonden in de gelezen teksten; de voorwaarden van de vergunning of andere regels kunnen het toch vragen.',
  'ready.code.permit-ended':
    'de vergunning “{name}” die voor deze werf is ingevuld, liep af op {date} en er is geen latere ingevuld. Verleng de vergunning op de werfpagina, of verplaats de shift.',
  // Sites outside Belgium (BC28, ADR 0048).
  'ready.code.a1-abroad':
    'gepland op een werf in {country}, zonder A1-attest van België dat voor deze dag geldig is ingevuld. Vraag je sociaal secretariaat of adviseur of er een nodig is, en vul het in het dossier in met België als land van afgifte.',
  'ready.code.welcome-missing':
    'nieuwe werknemer: onthaal niet geregistreerd. Vul hieronder in wie hem of haar begeleidt en dat de informatie en instructies gegeven zijn. Planning en tijdregistratie gaan zonder door.',
  'ready.code.sheet-unknown':
    'uitzendkracht: geen werkpostfiche ingevuld, en of gezondheidstoezicht op de werkpost van toepassing is, is niet ingevuld. De gebruiker stelt een werkpostfiche op voor elke uitzendkracht op een werkpost of functie waarvoor gezondheidstoezicht verplicht is (codex art. X.2-3, § 2); welke werkposten dat zijn, volgt uit je risicoanalyse. Vraag het aan het uitzendbureau of je preventieadviseur en vul de fiche dan hieronder in; Flie beslist het niet.',
  'ready.code.sheet-due':
    'uitzendkracht: gezondheidstoezicht geldt voor de werkpost en er is geen nummer van de werkpostfiche geregistreerd. De gebruiker stelt de fiche op voor het werk begint (Codex art. X.2-3, § 2); registreer het nummer hieronder. Zonder fiche mag de uitzendkracht niet werken op die werkpost, en ook niet op een andere met andere risico’s (art. X.2-17 en X.2-18). De gebruiker kijkt ook na of de uitzendkracht medisch geschikt is verklaard voor de werkpost (art. X.2-10). Flie blokkeert de planning niet.',
  'ready.code.health-surveillance-unknown':
    'uitzendkracht: of gezondheidstoezicht van toepassing is, staat op onbekend. Vraag het aan het uitzendbureau of je preventieadviseur; Flie beslist het niet.',
  'welcome.title': 'Onthaal van nieuwe werknemers',
  'welcome.hint':
    'Voor een tewerkstelling die de laatste 30 dagen begon. De codex over het welzijn op het werk vraagt de werkgever een nieuwe werknemer te onthalen, een ervaren collega aan te wijzen die hem of haar begeleidt en de informatie en instructies te geven. Alleen advies: niets wordt tegengehouden.',
  'welcome.for': 'Onthaal van {name}',
  'welcome.recorded':
    'Onthaald op {date}, georganiseerd door {organiser}, begeleid door {colleague}.',
  'welcome.colleagueGone': 'een voormalige werknemer',
  'welcome.print': 'Verklaring afdrukken',
  'welcome.withdraw': 'Intrekken',
  'welcome.confirmWithdraw':
    'Het onthaal van {name} intrekken? Doe dit alleen voor een onthaal dat per vergissing is geregistreerd.',
  'welcome.statementTitle': 'Onthaal van een nieuwe werknemer',
  'welcome.statementBody':
    '{organiser} organiseerde het onthaal van {name} op {date}. {colleague}, een ervaren werknemer, werd aangewezen om hem of haar te begeleiden. De informatie en instructies werden gegeven.',
  'welcome.statementStart': 'Eerste dag van de tewerkstelling: {date}.',
  'welcome.statementSheet':
    'Werkpostfiche nr. {number} van {date}. Gezondheidstoezicht van toepassing: {health}.',
  'welcome.statementRecorded': 'Geregistreerd in Flie op {date}.',
  'welcome.statementSign': 'Handtekening van {organiser}:',
  'welcome.statementModel':
    'Opgemaakt uit wat in Flie is geregistreerd; niet het model van de FOD WASO. Een bedrijf dat het model niet gebruikt, is verantwoordelijk voor de overeenstemming met de inhoud ervan (codex over het welzijn op het werk, art. I.1-5, § 2). Of een elektronische verklaring onder de naam van de organisator volstaat, is niet bevestigd.',
  'welcome.missing': 'Onthaal niet geregistreerd.',
  'welcome.colleague': 'Ervaren collega die begeleidt',
  'welcome.pick': 'Kies een collega',
  'welcome.day': 'Dag van het onthaal',
  'welcome.given': 'De informatie en instructies werden gegeven',
  'welcome.organiserHint':
    'Jij wordt geregistreerd als organisator, en de verklaring draagt jouw naam.',
  'welcome.save': 'Onthaal registreren',
  'welcome.sheetHint':
    'Uitzendkracht: vul het nummer en de datum van de werkpostfiche in, nooit de inhoud. Een fiche is nodig voor een werkpost of functie waarvoor gezondheidstoezicht verplicht is (codex art. X.2-3, § 2); de vorm ervan is vrij (art. X.2-5, § 1). De fiche, of een register met het nummer ervan, kan als onthaaldocument dienen.',
  'welcome.sheetNumber': 'Nummer van de werkpostfiche (als een fiche nodig is)',
  'welcome.sheetDate': 'Datum van de fiche',
  'welcome.health': 'Gezondheidstoezicht van toepassing',
  'welcome.health.unknown': 'Onbekend',
  'welcome.health.yes': 'Ja',
  'welcome.health.no': 'Nee',
  'welcome.saveSheet': 'Fiche bewaren',
  'welcome.exists':
    'Voor deze tewerkstelling is al een onthaal geregistreerd. Laad de pagina opnieuw.',
  'welcome.colleagueInactive': 'Die collega is niet meer actief. Kies een andere.',
  'welcome.erased': 'De gegevens van deze werknemer zijn gewist.',
  'welcome.stale':
    'Iemand heeft dit intussen gewijzigd. Open de controle opnieuw en probeer nog eens.',
  'welcome.notAgency': 'Deze tewerkstelling is niet bij een uitzendbureau.',
  'ready.code.prior-notice-missing':
    'volgens de gegevens van deze werf lijkt een voorafgaande kennisgeving aan de arbeidsinspectie nodig (koninklijk besluit van 25 januari 2001, art. 45), en er is er geen ingevuld. Controleer de gegevens op de werfpagina, verstuur de kennisgeving als ze van toepassing is minstens 15 kalenderdagen voor de start (art. 46) en vul de dag in. Waren 15 dagen niet mogelijk, dan vraagt art. 47 een mededeling met dezelfde gegevens, uiterlijk op de eerste dag.',
  'ready.code.coordinator-missing':
    'voor deze werf zijn twee of meer aannemers ingevuld, dus lijkt een veiligheidscoördinator-verwezenlijking nodig voor de werken beginnen (art. 4undecies en 16), en er is geen aanstelling ingevuld. Vul de aanstelling in op de werfpagina.',
  'ready.abroad':
    'Buiten België: {names}. De verplichtingen in Flie zijn geschreven voor werven in België, dus voor deze werven worden er geen getoond, en Flie controleert geen regel van het land waar het werk gebeurt.',
  'ready.abroad.host':
    'Dat land kan vragen dat je bedrijf de detachering meldt voor het werk begint, daar documenten klaarhoudt en een contactpersoon aanduidt (Richtlijn 2014/67/EU, art. 9). Vraag het aan de overheid van dat land. Een A1 regelt dit niet.',
  'ready.abroad.document':
    'Werkt iemand langer dan vier opeenvolgende weken in het buitenland? Geef die werknemer dan voor het vertrek een document met onder meer het land, de duur, de munt van het loon en de terugkeer (wet van 7 oktober 2022, art. 6). Voor een detachering binnen de EU zijn er meer gegevens nodig.',
  'ready.months.title': 'Maanden op werven in het buitenland',
  'ready.months.line':
    '{name} in {country}: maanden met een geplande of gewerkte dag daar sinds {from}: {count} (nog te komen: {ahead}).',
  'ready.months.limit':
    'Volgens Verordening (EG) nr. 883/2004, art. 12, blijft een gedetacheerde werknemer onder de sociale zekerheid van het zendende land als de te verwachten duur van het werk niet meer dan {months} maanden bedraagt, en niet als hij wordt uitgezonden om een andere gedetacheerde persoon te vervangen.',
  'ready.months.unknown':
    'De grens voor een detachering is hier onbekend: de tekst ervan is niet in Flie bewaard.',
  'ready.months.how':
    'Flie telt kalendermaanden met een geplande dag, of een dag gewerkt in een goedgekeurde week, op een werf in dat land. De 24 maanden zijn de verwachte duur van één detachering, geen lopend totaal, dus deze telling is alleen een richtlijn. Flie weet niet waar een detachering begint of eindigt en beslist niets: vraag het je sociaal secretariaat of adviseur. Dit zijn niet de 24 maanden van een Limosa-melding, die gaat over werk in België.',
  'ready.replace.title': 'Mogelijke vervanging van een gedetacheerde werknemer',
  'ready.replace.line':
    'De eerste geplande of gewerkte dag van {name} op {site} is {first}, na de laatste geplande dag daar van {earlier} ({last}).',
  'ready.replace.rule':
    'Gaat het om een vervanging, vraag het dan aan je sociaal secretariaat of adviseur voor het werk begint: volgens art. 12 van Verordening (EG) nr. 883/2004, zoals het geldt voor detacheringen die voor 2 november 2028 beginnen, blijft een werknemer die een andere gedetacheerde persoon vervangt niet onder de sociale zekerheid van het uitzendende land. De planning zegt niet wie wie vervangt; Flie vergelijkt alleen deze dagen en beslist niets. Niet nagekeken door een specialist.',
  'ready.a1.request':
    'Een werkgever vraagt een A1-attest aan bij de RSZ via de eigen dienst van de RSZ, met een beveiligde aanmelding. Flie vraagt niets aan. Doe het zo mogelijk voor het werk begint (Verordening (EG) nr. 987/2009, art. 15). Kijk ook na of een genoteerd A1 dit land dekt: dat ziet Flie niet.',
  'ready.a1.link': 'RSZ: werken in het buitenland',
  // Expense receipts by photo (BC14, ADR 0037).
  'purchases.title': 'Aankopen',
  'purchases.intro':
    'Vraag materiaal aan, bestel het en zie wat er geleverd is. Flie stuurt niets naar een leverancier.',
  'purchases.askTitle': 'Materiaal aanvragen',
  'purchases.ask': 'Aanvraag versturen',
  'purchases.asked': 'Bewaard op dit toestel. De aanvraag gaat naar kantoor zodra er bereik is.',
  'purchases.noSite': 'Je hebt geen actieve werf om iets voor aan te vragen.',
  'purchases.neededOnLabel': 'Nodig op (optioneel)',
  'purchases.neededOn': 'nodig op {date}',
  'purchases.line': 'Regel {number}',
  'purchases.addLine': 'Regel toevoegen',
  'purchases.removeLine': 'Regel {number} verwijderen',
  'purchases.differences': 'Verschillen per project',
  'purchases.noDifferences': 'Wat geleverd is, klopt met wat besteld is.',
  'purchases.stillExpected':
    '{ordered} besteld, {received} geleverd, nog {difference} te verwachten van {supplier}',
  'purchases.short':
    '{ordered} besteld, {received} geleverd, {difference} te weinig van {supplier}',
  'purchases.extra': '{ordered} besteld, {received} geleverd, {difference} te veel van {supplier}',
  'purchases.requests': 'Te bestellen aanvragen ({count})',
  'purchases.noRequests': 'Geen open aanvragen.',
  'purchases.askedBy': 'gevraagd door {name}, {date}',
  'purchases.requestLine': '{item}: {asked} gevraagd, {ordered} besteld',
  'purchases.order': 'Bestellen',
  'purchases.done': 'Klaar zonder bestelling',
  'purchases.decline': 'Weigeren',
  'purchases.confirm': 'Bevestigen',
  'purchases.supplier': 'Leverancier',
  'purchases.supplierNumber': 'Ondernemingsnummer (optioneel)',
  'purchases.numberInvalid': 'Dit ondernemingsnummer klopt niet. Controleer de cijfers.',
  'purchases.reference': 'Bestelreferentie (optioneel)',
  'purchases.orderedOnLabel': 'Besteld op',
  'purchases.orderedOn': 'besteld op {date}',
  'purchases.expectedOnLabel': 'Verwacht op (optioneel)',
  'purchases.expectedOn': 'verwacht op {date}',
  'purchases.unitPrice': 'Prijs per eenheid zonder btw, in euro (optioneel)',
  'purchases.pricePerUnit': '{amount} per eenheid',
  'purchases.total': '{amount} zonder btw. Alleen beheerders zien prijzen.',
  'purchases.completes': 'Voor deze aanvraag moet niets meer besteld worden',
  'purchases.saveOrder': 'Bestelling bewaren',
  'purchases.orderSaved': 'De bestelling is bewaard. Plaats ze zelf bij de leverancier.',
  'purchases.orderWithoutRequest': 'Bestellen zonder aanvraag',
  'purchases.newOrder': 'Nieuwe bestelling',
  'purchases.orders': 'Bestellingen',
  'purchases.from': 'Van',
  'purchases.to': 'Tot en met',
  'purchases.periodHint':
    'Verwachte bestellingen staan er altijd; andere als ze in deze periode afgesloten of geleverd zijn.',
  'purchases.incomplete': 'Er is meer dan deze pagina toont. Kies een kortere periode.',
  'purchases.noOrders': 'Geen bestellingen in deze periode.',
  'purchases.finished': 'Aanvragen afgehandeld in deze periode',
  'purchases.copy': 'Kopiëren als tekst',
  'purchases.copied': 'De bestelling is gekopieerd, zonder prijzen. Plak ze in je bericht.',
  'purchases.copyFailed': 'Je browser liet het kopiëren niet toe.',
  'purchases.textReference': 'Bestelling {reference}',
  'purchases.textSite': 'Leveren op: {site}',
  'purchases.textExpected': 'Verwacht op {date}',
  'purchases.close': 'Bestelling afsluiten',
  'purchases.reopen': 'Opnieuw openen',
  'purchases.cancelOrder': 'Bestelling annuleren',
  'purchases.showNote': 'Leverbon tonen',
  'purchases.noNotePhoto': 'Geen foto van de leverbon.',
  'purchases.saved': 'Bewaard.',
  'purchases.changedMeanwhile': 'Dit is intussen gewijzigd. Herlaad de pagina en kijk opnieuw.',
  'purchases.hasDeliveries': 'Voor deze bestelling is al iets geleverd. Sluit ze af.',
  'purchases.orderState.ordered': 'Verwacht',
  'purchases.orderState.closed': 'Afgesloten',
  'purchases.orderState.cancelled': 'Geannuleerd',
  'purchases.requestState.open': 'Open',
  'purchases.requestState.done': 'Klaar',
  'purchases.requestState.declined': 'Geweigerd',
  'purchases.requestState.withdrawn': 'Ingetrokken',
  'purchases.reason.decline': 'Waarom geweigerd? Wie het vroeg, ziet dit.',
  'purchases.reason.close': 'Vanwaar het verschil? (optioneel)',
  'purchases.reason.cancel': 'Waarom wordt de bestelling geannuleerd?',
  'purchases.reason.withdraw-delivery': 'Wat is er mis met deze levering?',
  'purchases.refused.delivery-already-recorded':
    'Deze leverbon was al genoteerd voor de bestelling. Er is niets dubbel geteld.',
  'purchases.refused.order-cancelled':
    'Kantoor heeft deze bestelling geannuleerd. Laat weten wat er geleverd is.',
  'purchases.refused.storage-budget': 'De fotoruimte van het bedrijf is vol. Verwittig kantoor.',
  'purchases.refused.demo-disabled':
    'In de demo kun je geen foto’s versturen. Noteer het zonder foto.',
  'purchases.refused.no-photo-storage':
    'Deze installatie bewaart geen foto’s. Noteer het zonder foto.',
  'purchases.refused.site-archived': 'Deze werf is gearchiveerd.',
  'purchases.refused.too-many-requests': 'Je hebt 50 open aanvragen. Trek er eerst enkele in.',
  'purchases.refused.too-many-deliveries': 'Deze bestelling heeft al 50 leveringen.',
  'purchases.refused.mutation-reused':
    'Er werd al iets anders in de plaats verstuurd. Probeer opnieuw.',
  'purchases.refused.http-404': 'Je was die dag niet op deze werf, of ze bestaat niet meer.',
  'purchases.refused.other': 'Het werd geweigerd. Kijk het na en probeer opnieuw.',
  'purchases.invoicesOpen': 'Nog niet goedgekeurde facturen',
  'invoiceOrder.open': 'Bestelling',
  'invoiceOrder.openNamed': '{number} aan een bestelling koppelen',
  'invoiceOrder.title': 'Factuur en bestelling',
  'invoiceOrder.hint':
    'Kies bij welke bestelling dit document hoort en wat het aanrekent. Voeg bij een maandfactuur de andere bestellingen toe. Flie vergelijkt het met wat geleverd is en met de bestelde prijzen. Goedkeuren betaalt en boekt niets.',
  'invoiceOrder.back': 'Terug naar leveranciersfacturen',
  'invoiceOrder.toPurchases': 'Aankopen',
  'invoiceOrder.choose': 'Bestelling',
  'invoiceOrder.chooseNext': 'Bestelling {number}',
  'invoiceOrder.add': 'Nog een bestelling toevoegen',
  'invoiceOrder.remove': 'Bestelling {number} weglaten',
  'invoiceOrder.amountMatches': 'Het bedrag klopt met de bestelde prijzen.',
  'invoiceOrder.none': 'Kies een bestelling',
  'invoiceOrder.sameSupplier': 'Bestellingen bij deze leverancier',
  'invoiceOrder.others': 'Andere bestellingen',
  'invoiceOrder.noOrders':
    'Er is geen bestelling van het voorbije jaar. Leg ze eerst vast onder Aankopen.',
  'invoiceOrder.quantity': '{item}: hoeveelheid op het document, in {unit}',
  'invoiceOrder.lineHint':
    '{ordered} besteld, {received} geleverd. Laat leeg als het niet op het document staat.',
  'invoiceOrder.save': 'Bewaren',
  'invoiceOrder.quantityInvalid': 'Typ een hoeveelheid zoals 8 of 2,5, of laat het veld leeg.',
  'invoiceOrder.empty': 'Typ de hoeveelheid van minstens één lijn.',
  'invoiceOrder.compare': 'Vergelijking',
  'invoiceOrder.state.open': 'Niet goedgekeurd',
  'invoiceOrder.state.approved': 'Goedgekeurd',
  'invoiceOrder.approvedBy': 'Goedgekeurd door {name}, {date}',
  'invoiceOrder.excess': '{item}: in totaal {invoiced} gefactureerd, {received} geleverd',
  'invoiceOrder.amount':
    'Het document vraagt {asked} zonder btw; deze hoeveelheden kosten {expected} tegen de bestelde prijzen.',
  'invoiceOrder.noPrice':
    'Niet elke lijn heeft een prijs op haar bestelling, dus het bedrag is niet vergeleken.',
  'invoiceOrder.matches': 'De hoeveelheden en het bedrag kloppen.',
  'invoiceOrder.quantitiesMatch': 'Er is niet meer gefactureerd dan geleverd.',
  'invoiceOrder.otherDocuments': 'Andere documenten bij deze bestelling',
  'invoiceOrder.reason': 'Waarom keur je het toch goed?',
  'invoiceOrder.reasonNeeded': 'Er is een verschil. Zeg waarom je het toch goedkeurt.',
  'invoiceOrder.approve': 'Goedkeuren',
  'invoiceOrder.reopen': 'Goedkeuring intrekken',
  'invoiceOrder.clear': 'Loskoppelen van de bestellingen',
  'invoiceOrder.saved': 'Bewaard.',
  'deliveries.title': 'Leveringen',
  'deliveries.cardHint':
    'Is er besteld materiaal geleverd? Noteer de hoeveelheden en fotografeer de leverbon.',
  'deliveries.cardWaiting': 'Leveringen op deze telefoon, nog niet verstuurd: {count}',
  'deliveries.open': 'Levering noteren',
  'deliveries.intro':
    'Kies de bestelling, noteer wat er echt geleverd is en fotografeer de leverbon. Het werkt ook zonder bereik.',
  'deliveries.expected': 'Verwacht op je werven',
  'deliveries.none': 'Er worden geen bestellingen verwacht.',
  'deliveries.from': 'Levering van {supplier}',
  'deliveries.progress': '{ordered} besteld, {received} geleverd',
  'deliveries.record': 'Levering noteren',
  'deliveries.recordFor': 'Levering noteren van {supplier}',
  'deliveries.everything': 'Alles is geleverd',
  'deliveries.photo': 'Foto van de leverbon',
  'deliveries.noteNumber': 'Nummer van de leverbon (optioneel)',
  'deliveries.date': 'Geleverd op',
  'deliveries.note': 'Opmerking, bijvoorbeeld schade (optioneel)',
  'deliveries.save': 'Levering bewaren',
  'deliveries.saved':
    'Bewaard op deze telefoon. De levering wordt verstuurd zodra er bereik is en telt één keer.',
  'deliveries.amountInvalid': 'Noteer wat er van elke regel geleverd is; typ 0 als er niets kwam.',
  'deliveries.nothing': 'Volgens deze gegevens is er niets geleverd. Er valt niets te noteren.',
  'deliveries.dateInvalid': 'Kies de dag van de levering, vandaag of vroeger.',
  'deliveries.phoneFull': 'Er wachten tien leveringen op deze telefoon. Verstuur die eerst.',
  'deliveries.on': 'Geleverd op {date}',
  'deliveries.withdraw': 'Intrekken',
  'deliveries.withdrawReason': 'Wat was er mis?',
  'deliveries.withdrawConfirm': 'Deze levering intrekken',
  'deliveries.withdrawn': 'De levering telt niet meer mee.',
  'deliveries.wasWithdrawn': 'ingetrokken: {reason}',
  'expenseReceipts.reviewLink': 'Onkostenbonnen om na te kijken',
  'expenseReceipts.cardTitle': 'Onkosten',
  'expenseReceipts.cardHint':
    'Betaald voor parking, brandstof of een kleine aankoop? Fotografeer het bonnetje.',
  'expenseReceipts.cardWaiting': 'Bonnetjes op deze telefoon, nog niet verstuurd: {count}',
  'expenseReceipts.cardOpen': 'Bonnetje toevoegen',
  'expenseReceipts.title': 'Onkostenbonnen',
  'expenseReceipts.intro':
    'Fotografeer een bonnetje en zeg waarvoor het was. Een werfleider van de werf keurt het goed; goedgekeurde bonnetjes tellen als kosten van het project.',
  'expenseReceipts.back': 'Terug naar Vandaag',
  'expenseReceipts.new': 'Nieuw bonnetje',
  'expenseReceipts.photo': 'Foto van het bonnetje',
  'expenseReceipts.takePhoto': 'Foto nemen',
  'expenseReceipts.retakePhoto': 'Andere foto nemen',
  'expenseReceipts.photoReady': 'Foto klaar ({size} kB).',
  'expenseReceipts.amount': 'Bedrag in euro',
  'expenseReceipts.date': 'Betaald op',
  'expenseReceipts.category': 'Waarvoor',
  'expenseReceipts.site': 'Werf',
  'expenseReceipts.workOrder': 'Werkbon (optioneel)',
  'expenseReceipts.noWorkOrder': 'Geen werkbon',
  'expenseReceipts.supplier': 'Leverancier (optioneel)',
  'expenseReceipts.invoiceNumber': 'Factuurnummer (optioneel)',
  'expenseReceipts.note': 'Opmerking (optioneel)',
  'expenseReceipts.submit': 'Bonnetje indienen',
  'expenseReceipts.noSite':
    'Je stond het voorbije jaar op geen werf, dus je kunt hier geen bonnetje toevoegen. Vraag het je werfleider.',
  'expenseReceipts.waitingTitle': 'Op deze telefoon',
  'expenseReceipts.refused': 'Geweigerd',
  'expenseReceipts.waiting': 'Wacht om te versturen. Het gaat zodra er bereik is.',
  'expenseReceipts.retry': 'Opnieuw proberen',
  'expenseReceipts.discard': 'Weggooien',
  'expenseReceipts.mine': 'Mijn bonnetjes',
  'expenseReceipts.noneYet': 'Nog geen bonnetjes.',
  'expenseReceipts.reasonWas': 'Reden: {reason}',
  'expenseReceipts.photoUnreadable': 'Deze foto kon niet gelezen worden. Neem ze opnieuw.',
  'expenseReceipts.photoMissing': 'Neem eerst een foto van het bonnetje.',
  'expenseReceipts.amountInvalid': 'Geef het bedrag in euro, bijvoorbeeld 12,50.',
  'expenseReceipts.dateInvalid': 'Kies de dag waarop je betaalde, vandaag of vroeger.',
  'expenseReceipts.phoneFull':
    'Deze telefoon heeft al 10 bonnetjes die niet verstuurd zijn. Verstuur die eerst, wanneer er bereik is.',
  'expenseReceipts.saved':
    'Bewaard op deze telefoon. Het wordt verstuurd zodra er bereik is, en één keer geteld.',
  'expenseReceipts.category.parking': 'Parking',
  'expenseReceipts.category.fuel': 'Brandstof',
  'expenseReceipts.category.toll': 'Tol',
  'expenseReceipts.category.public-transport': 'Openbaar vervoer',
  'expenseReceipts.category.small-material': 'Kleine aankoop van materiaal',
  'expenseReceipts.category.tools': 'Gereedschap',
  'expenseReceipts.category.meal': 'Maaltijd',
  'expenseReceipts.category.other': 'Andere',
  'expenseReceipts.state.submitted': 'Wacht op een beslissing',
  'expenseReceipts.state.approved': 'Goedgekeurd',
  'expenseReceipts.state.rejected': 'Afgewezen',
  'expenseReceipts.refused.worker-inactive': 'Je medewerkersfiche is niet meer actief.',
  'expenseReceipts.refused.storage-budget':
    'De fotoruimte van het bedrijf is vol. Laat het een beheerder weten.',
  'expenseReceipts.refused.too-many-receipts':
    'Je hebt 50 bonnetjes die op een beslissing wachten. Vraag je werfleider die eerst te beslissen.',
  'expenseReceipts.refused.demo-disabled':
    'De demo bewaart geen foto’s, dus hier kunnen geen bonnetjes toegevoegd worden.',
  'expenseReceipts.refused.no-photo-storage':
    'Deze installatie heeft geen fotoruimte. Laat het een beheerder weten.',
  'expenseReceipts.refused.mutation-reused':
    'Dit bonnetje werd al met andere gegevens verstuurd. Gooi het weg en voeg het opnieuw toe.',
  'expenseReceipts.refused.http-404':
    'Je stond die dag niet op deze werf, of de werkbon is niet van jou.',
  'expenseReceipts.refused.already-decided':
    'Iemand heeft over dit bonnetje al beslist. De lijst is bijgewerkt.',
  'expenseReceipts.refused.version-mismatch':
    'Dit bonnetje is intussen gewijzigd. De lijst is bijgewerkt.',
  'expenseReceipts.refused.other': 'Het bonnetje werd geweigerd.',
  'expenseReceipts.reviewTitle': 'Bonnetjes van je werven',
  'expenseReceipts.from': 'Betaald vanaf',
  'expenseReceipts.to': 'Betaald tot',
  'expenseReceipts.show': 'Tonen',
  'expenseReceipts.download': 'Downloaden voor de boekhouder (CSV)',
  'expenseReceipts.invoiceExport':
    'Facturen van een periode, voor een controleur (zip met de bestanden)',
  'expenseReceipts.costs': 'Goedgekeurde kosten per project in deze periode',
  'expenseReceipts.noCosts': 'Geen goedgekeurde bonnetjes in deze periode.',
  'expenseReceipts.noProject': 'Geen project',
  'expenseReceipts.approvedCount': '{count} bonnetjes',
  'expenseReceipts.toDecide': 'Te beslissen ({count})',
  'expenseReceipts.imageAlt': 'Bonnetje ingediend door {name}',
  'expenseReceipts.rejectReason': 'Waarom wordt het afgewezen? De medewerker ziet dit.',
  'expenseReceipts.hideImage': 'Foto verbergen',
  'expenseReceipts.showImage': 'Foto tonen',
  'expenseReceipts.confirmReject': 'Afwijzen met deze reden',
  'expenseReceipts.approve': 'Goedkeuren',
  'expenseReceipts.reject': 'Afwijzen',
  'expenseReceipts.nothingToDecide': 'Niets te beslissen.',
  'expenseReceipts.repaidOn': 'Terugbetaald op {date}',
  'expenseReceipts.repay.title': 'Terug te betalen',
  'expenseReceipts.repay.intro':
    'Goedgekeurde bonnetjes uit elke periode waarvoor niets over een terugbetaling is geregistreerd, per persoon. Flie betaalt niets en weet niet hoe een bonnetje is betaald: vink uit waar het niet om gaat, en kies Geen terugbetaling nodig voor wat het bedrijf zelf betaalde, bijvoorbeeld met de bedrijfskaart.',
  'expenseReceipts.repay.day': 'Terugbetaald op',
  'expenseReceipts.repay.record': 'Registreer als terugbetaald',
  'expenseReceipts.repay.recordFor': 'Registreer als terugbetaald aan {name}: {amount}',
  'expenseReceipts.repay.none': 'Niets terug te betalen.',
  'expenseReceipts.repay.done':
    'Terugbetaald of niet nodig, voor uitgaven in deze periode ({count})',
  'expenseReceipts.repay.line': '{name}: {amount} van {spent}, terugbetaald op {date}',
  'expenseReceipts.repay.notNeeded': 'Geen terugbetaling nodig',
  'expenseReceipts.repay.notNeededFor': 'Geen terugbetaling nodig voor {name}: {amount}',
  'expenseReceipts.repay.lineNotNeeded': '{name}: {amount} van {spent}, geen terugbetaling nodig',
  'expenseReceipts.repay.skipped':
    'Geregistreerd dat geen terugbetaling nodig is voor {name}: {amount}.',
  'expenseReceipts.repay.more':
    'Er zijn meer bonnetjes dan deze lijst kan tonen. De oudste staan eerst.',
  'expenseReceipts.repay.undo': 'Ongedaan maken',
  'expenseReceipts.repay.undoFor': 'Ongedaan maken: {receipt}',
  'expenseReceipts.repay.recorded': 'Geregistreerd als terugbetaald aan {name}: {amount}.',
  'expenseReceipts.repay.undone': 'Gewist: het bonnetje is opnieuw terug te betalen.',
  'expenseReceipts.repay.dayMissing': 'Vul de dag van de terugbetaling in.',
  'expenseReceipts.repay.beforeExpense':
    'Die dag valt vóór een van de uitgaven. Kies een latere dag.',
  'expenseReceipts.decided': 'Beslist in deze periode',
  'expenseReceipts.noneDecided': 'Geen.',
  'expenseReceipts.incomplete':
    'Er zijn meer bonnetjes dan deze lijst toont. Kies een kortere periode.',
  'expenseReceipts.reasonMissing': 'Geef een reden voor de afwijzing.',
  'expenseReceipts.approved': 'Het bonnetje van {name} is goedgekeurd.',
  'expenseReceipts.rejected': 'Het bonnetje van {name} is afgewezen. Hij of zij ziet je reden.',
  'expenseReceipts.downloaded': 'Het bestand bevat de goedgekeurde bonnetjes van deze periode.',
  // Correcting a rejected receipt and other days (BC14, ADR 0037 amendment).
  'expenseReceipts.noSiteThatDay': 'Je stond die dag op geen werf. Kies de dag waarop je betaalde.',
  'expenseReceipts.withdraw': 'Intrekken',
  'expenseReceipts.withdrawConfirm':
    'Het bonnetje van {receipt} intrekken? Het wordt met de foto gewist.',
  'expenseReceipts.withdrawn': 'Bonnetje ingetrokken. Het is met de foto gewist.',
  'expenseReceipts.withdrawLate':
    'Dit bonnetje is niet ingetrokken. Kijk hieronder: misschien is er intussen over beslist.',
  'expenseReceipts.correct': 'Verbeteren en opnieuw indienen',
  'expenseReceipts.correctTitle': 'Een afgewezen bonnetje verbeteren',
  'expenseReceipts.correctHint':
    'Het werd afgewezen omdat: {reason}. Pas aan wat fout was. Zonder nieuwe foto blijft de foto die je stuurde bij het bonnetje.',
  'expenseReceipts.resubmit': 'Opnieuw indienen',
  'expenseReceipts.cancel': 'Annuleren',
  'expenseReceipts.correctSaved':
    'Bewaard op deze telefoon. Het wordt opnieuw verstuurd zodra er bereik is; de afwijzing blijft in de geschiedenis.',
  'expenseReceipts.correction': 'Verbetering',
  'expenseReceipts.sentAt': 'Verstuurd {date}',
  'expenseReceipts.history':
    'Eerder afgewezen ({round}): {amount}, {date}, {site}. {name}: {reason}',
  'expenseReceipts.resubmitted': 'Opnieuw ingediend',
  'expenseReceipts.refused.not-rejected':
    'Dit bonnetje is niet meer afgewezen en kan dus niet verbeterd worden. Verwijder de verbetering.',
  'expenseReceipts.refused.too-many-resubmissions':
    'Dit bonnetje werd al vijf keer opnieuw ingediend. Spreek je werfleider aan.',
  // Suggestions from the browser's built-in translator (BC20, ADR 0034 amendment).
  'crewMessages.suggest': 'Vertaling voorstellen',
  'crewMessages.suggesting': 'Vertalen op dit toestel…',
  'crewMessages.suggestedNote':
    'Voorgesteld door de vertaler van deze browser, op dit toestel. Lees en verbeter ze voor je verstuurt; de ploeg ziet dat ze voorgesteld is.',
  'crewMessages.suggestFailed':
    'Deze browser kon geen vertaling voorstellen. Schrijf de versie zelf.',
  'crewMessages.suggestedShown':
    'Vertaling voorgesteld door een vertaler en verstuurd door {name}.',
  // Controles van de inhoudingsplicht (BC3, ADR 0041).
  'wageCategories.back': 'Loonexport',
  'wageCategories.title': 'Looncategorieën',
  'wageCategories.intro':
    'Leg vast in welke categorie elke arbeider van een bouwwerkgever (PC 124) zit, en vanaf wanneer. Het loonbestand herhaalt die op de lijnen van de werknemer. De werkgever bepaalt de categorie; Flie stelt er geen voor en bewaart geen loon.',
  'wageCategories.addTitle': 'Een categorie vastleggen',
  'wageCategories.worker': 'Werknemer',
  'wageCategories.workerChoose': 'Kies een werknemer',
  'wageCategories.category': 'Categorie',
  'wageCategories.named': 'Categorie {category}',
  'wageCategories.foreman': 'Meestergast',
  'wageCategories.none': 'Geen categorie opgegeven',
  'wageCategories.crewLeader':
    'Is ploegbaas: krijgt hulp van verschillende arbeiders en werkt zelf mee',
  'wageCategories.crewLeaderPay':
    'Een ploegbaas heeft recht op minstens 10% meer dan het uurloon van de eigen vakbekwaamheid. Hebben de arbeiders in de ploeg een verschillende vakbekwaamheid, dan ook op minstens het cao-loon van de hoogst geschoolde arbeider plus 10% (art. 14).',
  'wageCategories.from': 'Vanaf',
  'wageCategories.add': 'Vastleggen',
  'wageCategories.listTitle': 'Vastgelegd',
  'wageCategories.noneToday': 'Vandaag geen categorie',
  'wageCategories.leads': '{category}, ploegbaas',
  'wageCategories.since': '{value}, vanaf {from}',
  'wageCategories.remove': 'Verwijderen',
  'wageCategories.removeOne': 'Verwijderen voor {name}: {value}',
  'wageCategories.empty': 'Nog geen categorieën vastgelegd.',
  'wageCategories.unknownWorker': 'Onbekende werknemer',
  'wageCategories.added': 'Vastgelegd voor {name}: {value}.',
  'wageCategories.removed': 'Verwijderd voor {name}: {value}.',
  'wageCategories.dateTaken':
    'Deze werknemer heeft al een categorie vanaf die datum. Verwijder die eerst om ze te verbeteren.',
  'wageCategories.minimum':
    'Flie toont het minimumuurloon niet: het verandert elk kwartaal, en Flie heeft geen cao met de huidige bedragen. Zoek het op bij de FOD Werkgelegenheid:',
  'wageCategories.minimumLink': 'minimumlonen.be',
  'wageCategories.starter.assess':
    'Als deze arbeider een starter is: beoordeel uiterlijk op {by}, 9 maanden na {from} (art. 4).',
  'wageCategories.starter.trained':
    'Als deze arbeider begint met een bouwdiploma of na een individuele beroepsopleiding: minstens categorie II vanaf {second}, en II A uiterlijk op {secondA} (art. 5, geteld vanaf {from}).',
  'wageCategories.starter.secondA':
    'Als deze arbeider begon met een bouwdiploma of na een individuele beroepsopleiding: II A uiterlijk op {secondA} (art. 5, geteld vanaf {from}).',
  'wageCategories.starter.note':
    'De data voor een starter tellen vanaf de eerste categorie die hier is geregistreerd. Flie weet niet wie een starter is of wanneer iemand is aangeworven: bij een vroegere aanwerving vallen de data vroeger. Voor werk met asbest regelt art. 6 eigen evaluaties, die Flie niet toont.',
  'wageCategories.source':
    'Bron: cao van 12 juni 2014 over de arbeiderscategorieën (123570/CO/124), gewijzigd in 2019, 2020 en 2022. De omschrijvingen zijn ingekort en niet door een specialist gevalideerd.',
  'wageCategories.hint.I':
    'Zeer eenvoudig werk, of een starter zonder bouwdiploma van voltijds onderwijs. De werkgever beoordeelt een starter uiterlijk na 9 maanden en betaalt bij een goede beoordeling minstens categorie I A (art. 4).',
  'wageCategories.hint.I-A':
    'Werk van categorie I met meer dan gemiddelde bekwaamheid, of een starter met een bouwdiploma van voltijds onderwijs of na een individuele beroepsopleiding. Die starters verdienen na 6 maanden minstens categorie II en gaan binnen 24 maanden naar II A (art. 5).',
  'wageCategories.hint.II':
    'Niet volledig vertrouwd met een van de beroepen van categorie III en IV, of enige vaardigheid in het gewone werk (art. 6).',
  'wageCategories.hint.II-A':
    'Werk van categorie II met meer dan gemiddelde bekwaamheid; ook chauffeurs van voertuigen met een laadvermogen onder 18 ton (art. 7), tenzij ze als vrachtwagenchauffeur minstens drie jaar ervaring hebben: dan geldt categorie III (art. 8).',
  'wageCategories.hint.III':
    'Grondige kennis van een vak, minstens drie jaar uitgeoefend met normale vaardigheid en normaal rendement; ook chauffeurs van voertuigen vanaf 18 ton laadvermogen, en andere vrachtwagenchauffeurs met minstens drie jaar ervaring (art. 8).',
  'wageCategories.hint.IV':
    'Duidelijk bekwamer dan categorie III; ook bepaalde machinebestuurders met twee jaar praktijk (art. 9).',
  'wageCategories.hint.foreman':
    'Organiseert en leidt verschillende ploegen. Het uurloon ligt minstens 20% boven categorie IV (art. 13).',
  'wageCategories.hint.none':
    'Vanaf deze datum toont het loonbestand geen categorie voor de werknemer, bijvoorbeeld na een overstap naar kantoorwerk.',
  'travelDays.title': 'Dagelijkse verplaatsingen',
  'travelDays.intro':
    'Leg vast hoe elke arbeider van een bouwwerkgever (PC 124) zich verplaatste en hoeveel kilometer die dag, heen en terug. De maand is te downloaden als bestand voor het loonsecretariaat. Flie bewaart geen adres en berekent geen vergoeding.',
  'travelDays.addTitle': 'Een dag vastleggen',
  'travelDays.date': 'Dag',
  'travelDays.role': 'Hoe ze zich verplaatsten',
  'travelDays.km': 'Kilometer die dag',
  'travelDays.kmHint':
    'Het werkelijk afgelegde totaal, heen en terug, met hoogstens één decimaal. Voor de trein: de kilometers op de treinkaart. Leg een gemengde rit per vervoerswijze apart vast.',
  'travelDays.badKm': 'Vul de kilometers in als een getal tot 2.000, met hoogstens één decimaal.',
  'travelDays.listTitle': 'Vastgelegd',
  'travelDays.month': 'Maand',
  'travelDays.monthTotal': '{km} km deze maand',
  'travelDays.dayTotal': '{date}: {km} km',
  'travelDays.short':
    'Minder dan 10 km die dag: de mobiliteitsvergoeding begint bij 10 km per dag (art. 5 § 1).',
  'travelDays.value': '{role}, {km} km',
  'travelDays.on': '{value}, op {date}',
  'travelDays.empty': 'Geen verplaatsingen vastgelegd voor deze maand.',
  'travelDays.download': 'Deze maand downloaden (CSV)',
  'travelDays.crewHint': 'Vink alleen aan wie zich op dezelfde manier en even ver verplaatste.',
  'travelDays.roleTaken':
    'Deze werknemer heeft al kilometers voor die dag en vervoerswijze. Verwijder die eerst om ze te verbeteren.',
  'travelDays.future':
    'Kies vandaag of een vroegere dag: alleen werkelijk afgelegde kilometers tellen.',
  'travelDays.source':
    'Bron: collectieve arbeidsovereenkomst van 30 september 2019 over de reiskosten (156421/CO/124), gewijzigd in 2023 en 2026. De omschrijvingen zijn ingekort en niet door een specialist gevalideerd.',
  'travelYear.title': 'Kilometers in {year}',
  'travelYear.intro':
    'Telt mee voor de mobiliteitsdag, die de sector-cao geeft vanaf {limit} km per jaar met een mobiliteitsvergoeding.',
  'travelYear.total': '{km} van {limit} km',
  'travelYear.reached':
    'Volgens deze kilometers heeft de arbeider recht op een mobiliteitsdag, op te nemen in overleg met u tegen 31 maart {next}.',
  'travelYear.empty': 'Geen kilometers die dit jaar meetellen.',
  'travelYear.limits':
    'Alleen dagen die in Flie zijn vastgelegd en nog bewaard worden, tellen mee: dagen met personeelsvervoer volledig, andere dagen vanaf 10 km, de fiets niet. Bron: cao PC 124 van 5 februari 2026 (198496/CO/124), art. 5, en van 30 september 2019, art. 10. Volgens het register van de FOD Werkgelegenheid van 24 december 2026 verklaart geen koninklijk besluit de cao van 2026 algemeen verbindend. Ze bindt de leden van de ondertekenende organisaties, en sinds 16 april 2026 ook de andere werkgevers van PC 124, tenzij een schriftelijke individuele overeenkomst ervan afwijkt (wet van 5 december 1968, art. 19 en 26). Geen specialist heeft dit nagekeken.',
  'travelDays.role.passenger': 'Passagier in een bedrijfsvoertuig',
  'travelDays.role.driver-staff': 'Vervoerde personeel met een bedrijfsvoertuig',
  'travelDays.role.driver-alone': 'Reed alleen op vraag van de werkgever',
  'travelDays.role.driver-other': 'Reed anders met een bedrijfsvoertuig zonder personeel',
  'travelDays.role.own': 'Eigen vervoer, niet de trein',
  'travelDays.role.train': 'Trein',
  'travelDays.role.bicycle': 'Fiets',
  'travelDays.hint.passenger':
    'Meegereden naar de werf en terug; het tarief voor passagiers ({article}).',
  'travelDays.hint.driver-staff':
    'Vervoerde personeel buiten de werkuren met een voertuig van de werkgever. Het tarief voor de chauffeur geldt voor de hele rit, ook het deel alleen ({article}). Duurt een rit langer dan 2 uur, dan zijn er twee chauffeurs.',
  'travelDays.hint.driver-alone':
    'Ging alleen naar de werf met een bedrijfsvoertuig op vraag van de werkgever, toen collectief vervoer niet mogelijk was ({article}).',
  'travelDays.hint.driver-other':
    'Vervoerde geen personeel, en het was niet op vraag van de werkgever of collectief vervoer was mogelijk; het tarief voor passagiers ({article}).',
  'travelDays.hint.own':
    'Op eigen kracht met een ander vervoermiddel dan de trein, zoals auto of bus ({article}).',
  'travelDays.hint.train':
    'De kilometers op de treinkaart of op de website van de NMBS ({article}).',
  'travelDays.hint.bicycle':
    'Een fietsvergoeding vervangt de reiskosten en de mobiliteitsvergoeding ({article}).',
  'withholding.title': 'Controles inhoudingsplicht',
  'withholding.hint':
    'Leg vast wat de officiële dienst voor de inhoudingsplicht meldde voor een bedrijf dat je betaalt. Controles worden nooit gewijzigd: leg een nieuwe vast om een fout recht te zetten.',
  'withholding.never':
    'Flie raadpleegt de dienst niet, berekent geen in te houden bedrag en zegt niet dat een betaling mag gebeuren. Het toont wat hier werd vastgelegd en hoe oud het is.',
  'withholding.neverService':
    'Flie bevraagt de dienst alleen wanneer je op de knop drukt. Deze pagina berekent geen in te houden bedrag en zegt niet dat een betaling mag gebeuren.',
  'withholdingConsult.title': 'De dienst van de RSZ bevragen',
  'withholdingConsult.hint':
    'Stuurt alleen dit ondernemingsnummer naar de RSZ. Vraag alleen een bedrijf op waarmee je een contract hebt of overweegt.',
  'withholdingConsult.paymentHint':
    'Stuurt alleen dit ondernemingsnummer naar de RSZ en toont voor welke schulden je vandaag moet inhouden. Vraag dit alleen voor een bedrijf waarmee je een contract hebt of overweegt.',
  'withholdingConsult.useDebts': 'Deze schulden aanvinken',
  'withholdingConsult.noDebts':
    'De dienst toont nu geen inhoudingsplicht, anders dan je geregistreerde controle. Registreer een nieuwe controle voor je betaalt.',
  'withholdingConsult.unknownDebts':
    'RSZ beschrijft deze combinatie van percentages niet. Kijk op de officiële dienst en vink de schulden zelf aan.',
  'withholdingConsult.ask': 'Bevraag de dienst',
  'withholdingConsult.busy': 'Bezig met vragen…',
  'withholdingConsult.numberFirst': 'Vul eerst een geldig ondernemingsnummer in.',
  'withholdingConsult.answer': 'Antwoord voor {number}, {when}',
  'withholdingConsult.social': 'Sociale schulden (RSZ en RSVZ)',
  'withholdingConsult.tax': 'Fiscale schulden',
  'withholdingConsult.obligation': 'inhoudingsplicht, {percentage}%',
  'withholdingConsult.no-obligation': 'geen inhoudingsplicht',
  'withholdingConsult.not-in-domain': 'niet in het toepassingsgebied van de dienst (grijs)',
  'withholdingConsult.until': 'volgens de dienst tot {day}',
  'withholdingConsult.reference': 'Referentie {reference}',
  'withholdingConsult.use': 'Vul dit antwoord in',
  'withholdingConsult.useHint': 'Er wordt niets vastgelegd tot je de controle opslaat.',
  'withholdingConsult.mock': 'Testgegevens: niets komt van de RSZ',
  'withholdingConsult.simulation':
    'Simulatie van de RSZ: verzonnen gegevens, dus niet vast te leggen als controle',
  'withholdingConsult.refused': 'De RSZ weigerde de vraag ({code}). Er is geen antwoord.',
  'withholdingConsult.unreadable':
    'Het antwoord van de RSZ had niet de gepubliceerde vorm, dus Flie toont er niets van. Raadpleeg de dienst zelf.',
  'withholdingConsult.unavailable':
    'De RSZ gaf geen antwoord. Dat is niet “geen inhoudingsplicht”: probeer opnieuw of raadpleeg de dienst zelf.',
  'withholdingConsult.noToken':
    'De RSZ gaf geen toegang. Wie deze installatie beheert, kijkt de instellingen van BillRetainment na.',
  'withholding.service': 'Open de officiële dienst voor de inhoudingsplicht',
  'withholding.counterparties': 'Bedrijven die je betaalt',
  'withholding.staleRule':
    'De wet kijkt naar de schulden van het bedrijf op de dag van elke betaling, dus controleer op de dag dat je betaalt. Een controle ouder dan {days} dagen is verouderd; dat kun je hieronder wijzigen. Controleer ook vóór je tekent: de hoofdelijke aansprakelijkheid kijkt naar de schulden bij het sluiten van de overeenkomst (art. 30bis, § 3).',
  'withholding.unknownLine':
    'Bedrijven zonder controle: {count}. Flie weet niet of je voor hen moet inhouden; raadpleeg de officiële dienst op de dag dat je betaalt.',
  'withholding.companyNumber': 'Ondernemingsnummer {number}',
  'withholding.freshness.unknown': 'Onbekend',
  'withholding.freshness.fresh': 'Gecontroleerd',
  'withholding.freshness.stale': 'Verouderd',
  'withholding.outcome.obligation': 'Gemeld: inhoudingsplicht',
  'withholding.outcome.no-obligation': 'Gemeld: geen inhoudingsplicht',
  'withholding.outcome.unavailable': 'Dienst niet beschikbaar, geen antwoord',
  'withholding.checkedWhen': 'gecontroleerd op {when} ({age}) door {name}',
  'withholding.age.today': 'minder dan een dag geleden',
  'withholding.age.one': '1 dag geleden',
  'withholding.age.many': '{count} dagen geleden',
  'withholding.evidenceShown': 'Bewijs: {evidence}',
  'withholding.noneRecorded': 'Geen controle vastgelegd.',
  'withholding.noCounterparties':
    'Nog geen bedrijf. Bedrijven die je in de keten van een project inschakelde, verschijnen hier, net als elk bedrijf waarvoor je een controle vastlegt.',
  'withholding.record': 'Controle vastleggen',
  'withholding.recordFor': 'Controle vastleggen voor {name}',
  'withholding.noObligationToday': 'Vandaag geen inhoudingsplicht',
  'withholding.noObligationTodayFor': 'De dienst meldde vandaag geen inhoudingsplicht voor {name}',
  'withholding.obligationToday': 'Vandaag inhoudingsplicht',
  'withholding.obligationTodayFor': 'De dienst meldde vandaag een inhoudingsplicht voor {name}',
  'withholding.quickSaved': 'Controle vastgelegd voor {name}, nu.',
  'withholding.history': 'Eerdere controles',
  'withholding.historyOf': 'Eerdere controles van {name}',
  'withholding.recordedAt': 'vastgelegd op {when}',
  'withholding.recordTitle': 'Controle vastleggen',
  'withholding.recordHint':
    'Vul in wat de officiële dienst toonde toen je hem raadpleegde. Jij wordt vastgelegd als wie controleerde.',
  'withholding.numberField': 'Ondernemingsnummer',
  'withholding.nameField': 'Naam van het bedrijf (optioneel)',
  'withholding.checkedAt': 'Gecontroleerd op',
  'withholding.outcome': 'Wat de dienst meldde',
  'withholding.evidence': 'Officieel bewijs (optioneel)',
  'withholding.evidenceHint':
    'De referentie of tekst die de dienst gaf, als je die hier wilt bewaren.',
  'withholding.save': 'Controle opslaan',
  'withholding.saved': 'Controle vastgelegd.',
  'withholding.badCompanyNumber': 'Dit is geen geldig Belgisch ondernemingsnummer.',
  'withholding.future': 'Een controle kan niet in de toekomst liggen.',
  'withholding.settingTitle': 'Wanneer een controle verouderd is',
  'withholding.staleDays': 'Verouderd na (dagen)',
  'withholding.staleHint':
    'Van 1 tot 365 dagen. De wet kijkt naar de dag van elke betaling, dus 1 dag past voor de meeste kantoren.',
  'withholding.settingSaved': 'Opgeslagen.',
  'withholding.linkedProjects': 'Project: {projects}',
  'withholding.noProjectLink':
    'Geen project verbindt dit bedrijf. Vanaf 1 januari 2027 mogen de gegevens van de RSZ alleen geraadpleegd worden over een bedrijf waarmee je een contract hebt of overweegt (wet van 27 juni 1969, art. 12, § 4).',
  'withholding.forProject': 'voor {project}',
  'withholding.projectField': 'Project (optioneel)',
  'withholding.noProjectOption': 'Geen project',
  'withholding.projectHint':
    'Het contract waarvoor je controleert, of een contract dat je overweegt.',
  'withholding.projectAdvice':
    'Vanaf 1 januari 2027 moet je elke raadpleging kunnen verantwoorden: kies het project.',
  'withholding.unknownProject': 'Dit project bestaat niet meer. Kies een ander project.',
  'scope.chain.none': 'geen onderaannemers (uit de keten)',
  'scope.chain.one': 'één onderaannemer (uit de keten)',
  'scope.chain.several': 'twee of meer onderaannemers (uit de keten)',
  'scope.chain.unclear': 'een onderaannemer met eigen onderaannemers (uit de keten)',
  'projectScope.fromChain':
    'Uit de keten van bedrijven hieronder: je bedrijf is {role}, met {levels}. Pas de keten aan om dat te wijzigen.',
  'projectScope.chainWithoutOwn':
    'De keten van bedrijven hieronder duidt je bedrijf nog niet aan, dus de onderaannemers eronder zijn niet bekend. Voeg je bedrijf eraan toe met “Dit is ons bedrijf”.',
  'projectScope.chainClient':
    'De keten van bedrijven hieronder duidt je bedrijf aan als opdrachtgever, dus de melding van werken blijft onbeslist. Een opdrachtgever die voor eigen rekening bouwt, of om het goed te vervreemden, wordt met een aannemer gelijkgesteld en meldt de werken (art. 30bis, § 7); anders meldt de aannemer. Pas de keten aan of vraag het je adviseur.',
  'chain.refused.reference': 'Een aangiftereferentie heeft 13 cijfers of letters, zonder I of O.',
  'declarations.prefilled':
    'Ingevuld uit het contract van het project en de keten van bedrijven. Controleer voor je opslaat.',
  'officialIds.placePrefilled':
    'Ingevuld uit het adres en de positie van de werf. Controleer voor je opslaat.',
  'officialIds.numberFromChain': 'Ingevuld uit de keten van bedrijven. Controleer voor je opslaat.',
  'workers.numberFromChain':
    'Ook ondernemingsnummer {number} uit de keten van bedrijven vastleggen',
  'dossier.startsOn': 'begint {date}',
  'dossier.withholdingLatest': 'Controle inhoudingsplicht: {outcome}, {date}.',
  'dossier.withholdingNone': 'Geen controle inhoudingsplicht vastgelegd.',
  'choices.title': 'Keuzes van het bedrijf',
  'choices.linkHint': 'vragen die de wet openlaat, beantwoord voor uw bedrijf',
  'settings.pages': 'Andere instellingen',
  'choices.intro':
    'De wet laat enkele vragen open, en alleen uw bedrijf kan ze beantwoorden, met de mensen die op elke kaart staan. Flie vertrekt van de voorzichtige lezing, aangeduid als standaard. Een keuze verandert het advies, de woorden en de standaarden van Flie; ze houdt nooit iemand tegen in zijn werk. Niets op deze pagina is juridisch advies.',
  'choices.back': 'Terug naar Instellingen',
  'choices.law': 'Wat de wet zegt',
  'choices.who': 'Wie dit voor uw bedrijf kan beantwoorden',
  'choices.default': 'standaard',
  'choices.changed': 'Laatst gewijzigd {when} door {name}.',
  'choices.changedNoName': 'Laatst gewijzigd {when}.',
  'choices.neverChanged': 'Nog niet gewijzigd: Flie gebruikt de standaard.',
  'choices.save': 'Keuzes bewaren',
  'choices.saved': 'Keuzes bewaard.',
  'choices.counting.title': 'Aangifte van werken: “één enkel onderaannemer”',
  'choices.counting.question':
    'Onder € 5.000 hoeft een hoofdaannemer met één enkel onderaannemer de werken niet aan te geven. Als uw rechtstreekse onderaannemer zelf iemand inschakelt, hoeveel onderaannemers zijn er dan?',
  'choices.counting.law':
    'Art. 31 van het koninklijk besluit van 27 december 2007 stelt aannemers vrij die “een beroep doen op één enkel onderaannemer” voor werken onder € 5.000. Art. 30bis, § 1, 4°, van de wet van 27 juni 1969 noemt onderaannemer eenieder die “rechtstreeks of onrechtstreeks, in welk stadium ook” aan de opdracht werkt, en een besluit kan niet meer vrijstellen dan de wet toelaat. Geen tekst of RSZ-instructie zegt welke lezing geldt.',
  'choices.counting.every-level':
    'Onderaannemers op elk niveau tellen: één rechtstreekse onderaannemer met een eigen onderaannemer maakt er twee, en de werken worden aangegeven (de lezing van de wet)',
  'choices.counting.direct-only':
    'Alleen rechtstreekse onderaannemers tellen (een mogelijke lezing van het koninklijk besluit)',
  'choices.counting.who': 'De RSZ, uw sociaal secretariaat of een arbeidsrechtadvocaat.',
  'choices.agency.title': 'Officiële aanwezigheid van uitzendkrachten en gedetacheerde werknemers',
  'choices.agency.question':
    'Waar registreert uw bedrijf de officiële aanwezigheid van uitzendkrachten en van werknemers die vanuit het buitenland gedetacheerd zijn?',
  'choices.agency.law':
    'Voor uitzendkrachten legt art. 31octies van de welzijnswet de registratieplichten van de werkgever bij het bedrijf waar ze werken, niet bij het uitzendbureau. Voor werknemers die hun eigen werkgever uit het buitenland detacheert, zegt het dat niet. Welk ondernemingsnummer op de registratie komt, ligt niet vast: de RSZ noemt dat van het uitzendbureau, en het koninklijk besluit kan op twee manieren gelezen worden. Niemand heeft het al getest in de simulatie van de RSZ.',
  'choices.agency.rsz-service':
    'In de eigen gratis dienst van de RSZ, buiten Flie, tot een test het beslecht',
  'choices.agency.flie': 'Via Flie, zoals andere werknemers',
  'choices.agency.who': 'De RSZ, het uitzendbureau of uw sociaal secretariaat.',
  'choices.agencyAdvice.rsz-service':
    'Uitzendkrachten en gedetacheerde werknemers: uw bedrijf registreert hun officiële aanwezigheid in de eigen gratis dienst van de RSZ, buiten Flie.',
  'choices.agencyAdvice.flie':
    'Uitzendkrachten en gedetacheerde werknemers: uw bedrijf registreert hen via Flie zoals andere werknemers. Welk ondernemingsnummer de RSZ op hun registratie aanvaardt, is nog niet getest.',
  'choices.withholding.title': 'Controles inhoudingsplicht: hoe lang, en bewijs',
  'choices.withholding.question':
    'Hoeveel jaar bewaart uw bedrijf een controle van de inhoudingsplicht, en moet elke controle het bewijs van de dienst bevatten?',
  'choices.withholding.law':
    'Geen gelezen tekst legt een termijn vast om een controle te bewaren. Ter vergelijking: vorderingen van de RSZ verjaren na 3 jaar (10 bij fraude); het RSVZ kan een boete innen tot 5 jaar nadat de beslissing definitief is; boekhoudstukken worden 7 jaar bewaard. Een groen resultaat blijft geldig tot de volgende maandelijkse bijwerking van de RSZ. Volgens de RSZ is haar databank het bewijs voor het sociale luik; voor het fiscale luik vraagt u de aannemer een attest wanneer u moet inhouden op een factuur van €7.143 of meer (Invorderingswetboek art. 55 § 5).',
  'choices.withholding.years': 'Elke controle bewaren (jaar)',
  'choices.withholding.yearsHint':
    '1 tot 30. Geldt vanaf de eerstvolgende nachtelijke opruiming na het bewaren.',
  'choices.withholding.rule':
    'Elke controle wordt bewaard tot 31 december, {years} jaar na het jaar waarin ze werd geraadpleegd, en daarna door de nachtelijke opruiming verwijderd. De laatste controle van een bedrijf blijft bewaard zolang ze een project noemt dat nog actief is.',
  'choices.withholding.deletesNone':
    'Met {years} jaar verwijdert de volgende nachtelijke opruiming geen controles.',
  'choices.withholding.deletesOne':
    'Met {years} jaar verwijdert de volgende nachtelijke opruiming 1 controle geraadpleegd vóór 1 januari {year}. Bewaren alleen verwijdert niets.',
  'choices.withholding.deletesMany':
    'Met {years} jaar verwijdert de nachtelijke opruiming {count} controles geraadpleegd vóór 1 januari {year}, vanaf de volgende nacht en hoogstens 100 per nacht. Bewaren alleen verwijdert niets.',
  'choices.withholding.evidence': 'Bewijs bij elke controle',
  'choices.withholding.optional': 'Optioneel',
  'choices.withholding.every-check':
    'Bij elke controle vragen (een herinnering, nooit een blokkering)',
  'choices.withholding.who': 'Uw boekhouder.',
  'choices.archive.title': 'Facturen: Flie als archief van het bedrijf',
  'choices.archive.question':
    'Moet Flie de factuurbestanden die het bewaart, gedurende de btw-termijn van zeven jaar bijhouden als archief van uw bedrijf?',
  'choices.archive.law':
    'Facturen worden 7 jaar bewaard vanaf 1 januari na de factuurdatum (Btw-wetboek art. 60, sinds de wet van 18 december 2025). De plaats is vrij als ze op verzoek zonder onnodig uitstel getoond kunnen worden; buiten België alleen elektronisch, met volledige online toegang vanuit België. Oorsprong, inhoud en leesbaarheid moeten de hele termijn gewaarborgd blijven. Een scan van een papieren factuur wordt alleen geacht een getrouw afschrift te zijn, zodat het papier mag verdwijnen, als een gekwalificeerde elektronische archiveringsdienst hem maakt en bewaart (Wetboek van economisch recht art. XII.25 § 6), en Flie is er geen.',
  'choices.archive.where':
    'Waar de bestanden staan, werd gekozen toen de Cloudflare-account van de installatie werd aangemaakt; de EU-jurisdictie wordt aangeraden wegens de AVG, niet wegens de btw-wet. Zie de installatiegids voor bedrijven (docs/company-deployment.md).',
  'choices.archive.off': 'Nee: Flie houdt werkkopieën bij; het bedrijf bewaart zijn archief elders',
  'choices.archive.on':
    'Ja: de factuurbestanden in Flie bewaren gedurende de btw-termijn van zeven jaar',
  'choices.archive.onNote':
    'Facturen en creditnota’s die in Flie uitgereikt zijn, krijgen dan als bewaartermijn 31 december van het zevende jaar na het jaar van uitreiking; Flie verwijdert sowieso geen uitgereikte factuur. Goedgekeurde onkostenbonnen worden dan bewaard tot 31 december van het zevende jaar na het laatste van het jaar waarin ze betaald werden en het jaar waarin ze ingediend werden, omdat het Btw-wetboek telt vanaf de datum van de factuur, die Flie niet bijhoudt. Ze behouden de SHA-256-vingerafdruk die bij het verzenden werd genomen; noch de bewaarronde noch het wissen van een persoon verwijdert ze eerder. Bewaar ook de papieren originelen: de foto van een papieren factuur in Flie wordt niet vermoed een getrouw afschrift te zijn; bewaar het papier. Dit is de btw-termijn. Valt uw boekjaar niet samen met het kalenderjaar, of gaat een bon over een gebouw waarop uw bedrijf btw aftrok, dan is de wettelijke termijn langer: bewaar die in uw eigen boekhouding. Een factuur die als pdf- of xml-bestand werd ontvangen, mag elektronisch bewaard worden (Btw-wetboek art. 60 § 6).',
  'choices.archive.offNote':
    'Dit later uitzetten verwijdert niets wat al bewaard wordt; het houdt alleen nieuwe bestanden niet langer bij.',
  'choices.archive.who': 'Uw boekhouder.',
  'choices.archive.export':
    'Voor een vraag van een controleur exporteert u de facturen van een periode: elk bestand zoals bewaard, met een index van de SHA-256 die bij het verzenden werd vastgelegd en die van nu. De export bevat wat Flie heeft, of dit nu aan of uit staat; alleen als het aan staat, worden goedgekeurde bonnen de btw-termijn van zeven jaar bewaard.',
  'choices.equipment.question':
    'Houdt het bedrijf zijn register van keuringen van arbeidsmiddelen bij in Flie?',
  'choices.equipment.off': 'Nee: het kantoor houdt het elders bij',
  'choices.equipment.on': 'Ja: het kantoor noteert elke keuring in Flie',
  'choices.equipment.note':
    'Beheerders noteren wat gekeurd is, door welk bedrijf, de dag, wat het verslag besluit en waar het bewaard wordt. Geen kopie en geen namen van personen; alleen beheerders zien het. Uitschakelen verbergt het register en verwijdert niets.',
  'choices.equipment.link': 'Register openen',
  'equipment.title': 'Keuringen van arbeidsmiddelen',
  'equipment.hint':
    'Wat gekeurd is, door welk bedrijf, en waar het kantoor het verslag bewaart. Flie weet niet welk arbeidsmiddel gekeurd moet worden of hoe vaak, en blokkeert niets.',
  'equipment.off':
    'Het bedrijf houdt dit register niet bij in Flie. Een beheerder kan het inschakelen.',
  'equipment.add': 'Een keuring noteren',
  'equipment.kind': 'Soort arbeidsmiddel',
  'equipment.kind.lifting': 'Hef- en hijswerktuigen en toebehoren',
  'equipment.kind.scaffold': 'Steiger',
  'equipment.kind.fall-protection': 'Valbeveiliging',
  'equipment.kind.electrical': 'Elektrische installatie',
  'equipment.kind.other': 'Ander arbeidsmiddel',
  'equipment.name': 'Arbeidsmiddel',
  'equipment.identifier': 'Serie- of vlootnummer (optioneel)',
  'equipment.inspectedOn': 'Gekeurd op',
  'equipment.nextOn': 'Volgende keuring uiterlijk op (optioneel)',
  'equipment.nextHint': 'De dag die het verslag noemt. Flie berekent er geen.',
  'equipment.liftingHint':
    'Toestellen die personen heffen, of lasten boven of dicht bij personen: een keuring door een erkend organisme vóór het eerste gebruik en na een wijziging die telt voor de veiligheid, en minstens om de 12 maanden een volledig onderzoek. Kabels, kettingen, haken en dergelijke minstens om de drie maanden. Dat organisme kan een langere periode aanvaarden, hoogstens 12 maanden, voor weinig gebruikte toestellen voor goederen (ARAB, art. 280 en 281).',
  'equipment.inspectedBy': 'Gekeurd door',
  'equipment.inspectedByHint': 'Het bedrijf of de dienst, niet de naam van een persoon.',
  'equipment.result': 'Wat het verslag zegt',
  'equipment.result.clear': 'Geen opmerkingen',
  'equipment.result.remarks': 'Opmerkingen op te volgen',
  'equipment.result.out-of-use': 'Niet te gebruiken',
  'equipment.tool': 'Uit de lijst met gereedschap (optioneel)',
  'equipment.noTool': 'Niet uit de lijst',
  'equipment.toolHint':
    'Vult de naam, het nummer en de werf in. De volgende dag uit het verslag komt dan ook in de lijst met gereedschap.',
  'equipment.savedTool':
    'Keuring genoteerd. De lijst met gereedschap heeft de volgende dag uit het verslag, tenzij er een recenter verslag is.',
  'equipment.savedToolFailed':
    'Keuring genoteerd, maar de lijst met gereedschap kon niet gewijzigd worden. Pas de volgende keuring daar zelf aan.',
  'equipment.site': 'Werf (optioneel)',
  'equipment.noSite': 'Geen werf',
  'equipment.reference': 'Waar het verslag bewaard wordt (optioneel)',
  'equipment.save': 'Keuring noteren',
  'equipment.list': 'Genoteerde keuringen',
  'equipment.none': 'Geen keuring genoteerd.',
  'equipment.nextPassed': 'Dag van de volgende keuring voorbij',
  'equipment.inspectedShown': 'gekeurd op {date} door {company}',
  'equipment.nextShown': 'volgende uiterlijk op {date}',
  'equipment.remove': 'Verwijderen',
  'equipment.removeOne': '{name}, {date} verwijderen',
  'equipment.confirmRemove':
    'Deze keuring van {name} verwijderen? Doe dit alleen voor een regel die per vergissing genoteerd is.',
  'equipment.saved': 'Keuring genoteerd.',
  'equipment.removed': 'Keuring verwijderd.',
  'equipment.tooMany': 'Het register is vol. Verwijder regels die u niet meer nodig hebt.',
  'equipment.future': 'Kies vandaag of een eerdere dag.',
  'equipment.nextOrder': 'De volgende keuring moet na deze vallen.',
  'choices.accidents.question':
    'Houdt het bedrijf een logboek van ongevallen en eerste hulp bij in Flie?',
  'choices.accidents.off': 'Nee: het kantoor houdt het elders bij',
  'choices.accidents.on': 'Ja: beheerders noteren elk ongeval in Flie',
  'choices.accidents.note':
    'Dit zijn gegevens over de gezondheid van een werknemer bij naam. Het logboek bevat wie, wanneer, waar, wat er gebeurde en wat het kantoor besliste, en geen letsel, verzorging, arbeidsongeschiktheid of loon. Alleen beheerders zien het, en elke raadpleging wordt geregistreerd. Vraag uw adviseur wat de privacywetgeving van u vraagt voor u het inschakelt. Uitschakelen verbergt het logboek en verwijdert niets.',
  'choices.accidents.years': 'Aantal jaren dat een regel bewaard blijft',
  'choices.accidents.yearsHint':
    'Van 1 tot 30. Oudere regels worden ’s nachts verwijderd, ook als het logboek uit staat.',
  'choices.accidents.law':
    'De Codex over het welzijn op het werk vraagt een register van eerste hulp (art. I.5-6, § 3) en noemt in de gelezen tekst geen termijn. Ongevallensteekkaarten of kopieën van de aangifte worden minstens tien jaar bewaard (art. I.6-12). Dit logboek vervangt geen van beide.',
  'choices.accidents.who':
    'Uw preventieadviseur, en uw adviseur gegevensbescherming voor de termijn.',
  'choices.accidents.link': 'Logboek openen',
  'choices.installed.title': 'Meldingen als installateur',
  'choices.installed.question':
    'Noteert het bedrijf geplaatste zonnepanelen, batterijen, warmtepompen, laadpunten en stookolieketels in Flie?',
  'choices.installed.off': 'Nee: het kantoor maakt de meldingen elders',
  'choices.installed.on': 'Ja: beheerders noteren ze bij de werkbon',
  'choices.installed.note':
    'Dit bewaart de naam, contactgegevens en EAN-code van de klant. Alleen beheerders zien ze. Flie vraagt nooit het rijksregisternummer. Uitschakelen verbergt de lijsten en verwijdert niets.',
  'choices.installed.years': 'Jaren om een toestel te bewaren',
  'choices.installed.yearsHint':
    'Van 1 tot 30. Oudere toestellen worden ’s nachts verwijderd, ook als dit uit staat.',
  'choices.installed.law':
    'In Vlaanderen meldt de installateur elke maand aan de netbeheerder welke zonnepanelen en batterijen hij plaatste (Energiedecreet, art. 4.1.18/2), en elk kwartaal aan VEKA welke stookolieketels (art. 11.1/1.4). De gelezen teksten noemen geen bewaartermijn.',
  'choices.installed.who': 'Uw adviseur gegevensbescherming, voor de termijn.',
  'choices.installed.link': 'Meldingen openen',
  'accidents.title': 'Ongevallen en eerste hulp',
  'accidents.hint':
    'De feiten die het kantoor nodig heeft om een ongeval aan de verzekeraar aan te geven. Flie geeft niets aan en bewaart geen letsel, verzorging, arbeidsongeschiktheid of loon.',
  'accidents.off':
    'Het bedrijf houdt dit logboek niet bij in Flie. Een beheerder kan het inschakelen.',
  'accidents.serious':
    'Vraag na een ernstig ongeval meteen raad aan uw preventiedienst: sommige moeten onmiddellijk aan de arbeidsinspectie gemeld worden. Flie beoordeelt niet hoe ernstig een ongeval is. Een omstandig verslag over een ernstig ongeval moet binnen tien dagen na het ongeval bij de inspectie zijn (Welzijnswet, art. 94ter).',
  'accidents.add': 'Een ongeval of eerste hulp noteren',
  'accidents.change': 'Deze regel wijzigen',
  'accidents.worker': 'Werknemer',
  'accidents.chooseWorker': 'Kies een werknemer',
  'accidents.day': 'Dag van het ongeval',
  'accidents.time': 'Uur',
  'accidents.told': 'Het bedrijf vernam het op',
  'accidents.otherEmployer':
    'Op die dag was deze werknemer in dienst bij {employer}. De werkgever geeft een ongeval aan bij de eigen verzekeraar.',
  'accidents.kind': 'Soort',
  'accidents.atWork': 'Op het werk',
  'accidents.commuting': 'Op de weg naar of van het werk',
  'accidents.site': 'Werf (optioneel)',
  'accidents.noSite': 'Geen werf',
  'accidents.place': 'Plaats',
  'accidents.activity': 'Wat de werknemer deed, en waarmee',
  'accidents.event': 'Wat er misging',
  'accidents.eventHint': 'Beschrijf het letsel of de verzorging niet, en noem niemand.',
  'accidents.protection': 'Gedragen beschermingsmiddelen',
  'accidents.protection.helmet': 'Helm',
  'accidents.protection.gloves': 'Handschoenen',
  'accidents.protection.glasses': 'Veiligheidsbril',
  'accidents.protection.face-shield': 'Aangezichtsscherm',
  'accidents.protection.vest': 'Beschermingsvest',
  'accidents.protection.high-visibility': 'Signalisatiekledij',
  'accidents.protection.hearing': 'Gehoorbescherming',
  'accidents.protection.shoes': 'Veiligheidsschoeisel',
  'accidents.protection.fresh-air-mask': 'Ademhalingsmasker met verse luchttoevoer',
  'accidents.protection.filter-mask': 'Ademhalingsmasker met filter',
  'accidents.protection.face-mask': 'Gewoon mondmasker',
  'accidents.protection.fall-protection': 'Valbeveiliging',
  'accidents.protection.other': 'Andere',
  'accidents.police': 'Proces-verbaal opgesteld',
  'accidents.thirdParty': 'Een derde kan aansprakelijk zijn',
  'accidents.witnesses': 'Getuigen aanwezig',
  'accidents.known.yes': 'Ja',
  'accidents.known.no': 'Neen',
  'accidents.known.unknown': 'Niet bekend',
  'accidents.measures': 'Maatregelen om herhaling te vermijden (optioneel)',
  'accidents.handling': 'Wat het kantoor besliste',
  'accidents.handling.undecided': 'Nog niet beslist',
  'accidents.handling.first-aid': 'Alleen eerste hulp, geen aangifte',
  'accidents.handling.declare': 'Aangeven bij de verzekeraar',
  'accidents.handlingHint':
    'Een licht ongeval in het register van eerste hulp wordt niet aangegeven: geen loonverlies, geen arbeidsongeschiktheid, en alleen verzorging op de werkplaats zonder arts (koninklijk besluit van 12 maart 2003, art. 1 en 2).',
  'accidents.firstAidRegister':
    'Noteer het ook in uw register van eerste hulp (Codex welzijn op het werk, art. I.5-6, § 3). Dit logboek is dat register niet.',
  'accidents.worsened':
    'Licht ongeval uit het register van eerste hulp dat erger werd: vernomen op (optioneel)',
  'accidents.worsenedHint':
    'Alleen voor een ongeval dat eerst als licht werd genoteerd. In alle andere gevallen lopen de acht dagen vanaf het ongeval, ook als u het later vernam (zelfde besluit, art. 2).',
  'accidents.declaredOn': 'Aangegeven op (optioneel)',
  'accidents.reference': 'Referentie van de verzekeraar (optioneel)',
  'accidents.save': 'Noteren',
  'accidents.saveChange': 'Wijziging bewaren',
  'accidents.list': 'Genoteerd',
  'accidents.kept':
    'Regels blijven {years} jaar na het jaar van het ongeval bewaard en worden dan verwijderd.',
  'accidents.none': 'Niets genoteerd.',
  'accidents.status.declared': 'Aangegeven op {date}',
  'accidents.status.first-aid': 'Alleen eerste hulp',
  'accidents.status.due': 'Aangeven uiterlijk op {date}',
  'accidents.status.decide': 'Beslissen; een aangifte moet uiterlijk op {date}',
  'accidents.status.passed': 'Geen aangifte genoteerd; de laatste dag was {date}',
  'accidents.facts': 'Feiten voor het formulier van de verzekeraar',
  'accidents.factsHint':
    'Alleen voorbereiding, met de nummers van het Fedris-formulier dat sinds 1 juli 2022 geldt.',
  'accidents.field.8': 'Naam van de getroffene',
  'accidents.field.16': 'Datum van indiensttreding',
  'accidents.field.21': 'Dag en uur van het ongeval',
  'accidents.field.22': 'Kennisgeving aan de werkgever',
  'accidents.field.23': 'Aard van het ongeval',
  'accidents.field.25': 'Plaats van het ongeval',
  'accidents.field.28': 'Specifieke activiteit',
  'accidents.field.30': 'Afwijkende gebeurtenissen',
  'accidents.field.33': 'Proces-verbaal',
  'accidents.field.34': 'Aansprakelijke derde',
  'accidents.field.35': 'Getuigen',
  'accidents.field.45': 'Beschermingsmiddelen',
  'accidents.field.46': 'Getroffen preventiemaatregelen',
  'accidents.notRecorded': 'niet genoteerd',
  'accidents.formOnly': 'Vul in op het formulier van de verzekeraar zelf:',
  'accidents.formOnly.employer': 'nummers, adres en bankrekening van het bedrijf',
  'accidents.formOnly.person':
    'rijksregisternummer, adres, taal, beroep en contract van de werknemer',
  'accidents.formOnly.injury': 'het letsel, de verzorging en de gevolgen',
  'accidents.formOnly.witnesses': 'namen en adressen van getuigen en van een aansprakelijke derde',
  'accidents.formOnly.pay': 'loon',
  'accidents.formOnly.fund': 'het ziekenfonds',
  'accidents.changeButton': 'Wijzigen',
  'accidents.changeOne': '{name} wijzigen',
  'accidents.remove': 'Verwijderen',
  'accidents.removeOne': '{name} verwijderen',
  'accidents.confirmRemove': 'De regel van {name} verwijderen? Dit kan niet ongedaan worden.',
  'accidents.saved': 'Bewaard.',
  'accidents.removed': 'Verwijderd.',
  'accidents.tooMany': 'Het logboek is vol. Verwijder regels die u niet meer nodig hebt.',
  'accidents.future': 'Kies vandaag of een eerdere dag.',
  'accidents.before': 'Deze dag kan niet voor het ongeval vallen.',
  'accidents.stale': 'Iemand heeft deze regel intussen gewijzigd. Open hem opnieuw.',
  'accidentNext.look': 'Zoek de uren van die dag op',
  'accidentNext.planned': 'Geplande uren die dag',
  'accidentNext.recorded': 'Geregistreerde tijd die dag',
  'accidentNext.committee': 'Paritair comité',
  'accidentNext.time.start': 'begin',
  'accidentNext.time.break': 'pauze',
  'accidentNext.time.resume': 'weer aan het werk',
  'accidentNext.time.stop': 'einde',
  'accidentNext.title': 'Wat vraagt de wet nog?',
  'accidentNext.hint': 'Uw antwoorden blijven op dit scherm. Flie bewaart en verstuurt ze niet.',
  'accidentNext.outcome': 'Wat het ongeval veroorzaakte',
  'accidentNext.outcome.unknown': 'Nog niet bekend',
  'accidentNext.outcome.death': 'De werknemer is overleden',
  'accidentNext.outcome.permanent': 'Een blijvend letsel',
  'accidentNext.outcome.listed': 'Een tijdelijk letsel uit de lijst hieronder',
  'accidentNext.outcome.other': 'Een ander tijdelijk letsel, of geen',
  'accidentNext.injuries': 'Tijdelijke letsels op de lijst',
  'accidentNext.injury.wound':
    'een wonde met verlies van weefsel en meerdere dagen arbeidsongeschiktheid',
  'accidentNext.injury.fracture': 'een botbreuk',
  'accidentNext.injury.amputation': 'een amputatie',
  'accidentNext.injury.internal':
    'een schudding of inwendig letsel dat zonder behandeling levensbedreigend kan zijn',
  'accidentNext.injury.electricity':
    'schade door elektriciteit en meerdere dagen arbeidsongeschiktheid',
  'accidentNext.injury.burn':
    'een brandwonde met meerdere dagen arbeidsongeschiktheid, een chemische of inwendige verbranding, of een bevriezing',
  'accidentNext.injury.poisoning': 'een acute vergiftiging',
  'accidentNext.injury.suffocation': 'verstikking of verdrinking',
  'accidentNext.injury.radiation':
    'straling, andere dan warmte, en meerdere dagen arbeidsongeschiktheid',
  'accidentNext.onList': 'Staat wat er gebeurde, of een betrokken voorwerp, op de lijst?',
  'accidentNext.lists': 'De gebeurtenissen en voorwerpen op de lijst',
  'accidentNext.event.electric': 'een elektrische storing, ontploffing of brand',
  'accidentNext.event.spill': 'iets dat overliep, kantelde, lekte of vrijkwam',
  'accidentNext.event.collapse': 'iets dat brak, weggleed, viel of instortte',
  'accidentNext.event.control':
    'verlies van controle over een machine, voertuig, handgereedschap of voorwerp',
  'accidentNext.event.height': 'een val van hoogte',
  'accidentNext.event.caught': 'gegrepen of meegesleept worden door een voorwerp',
  'accidentNext.object.scaffold': 'een steiger of bovengrondse constructie',
  'accidentNext.object.trench': 'een graafwerk, sleuf, put of tunnel',
  'accidentNext.object.installation': 'een installatie',
  'accidentNext.object.machine': 'een machine of toestel',
  'accidentNext.object.conveyor': 'een systeem voor transport en opslag',
  'accidentNext.object.vehicle': 'een voertuig voor vervoer over land',
  'accidentNext.object.substance': 'een chemische, ontplofbare, radioactieve of biologische stof',
  'accidentNext.object.safety': 'veiligheidssystemen of veiligheidsuitrusting',
  'accidentNext.object.weapon': 'een wapen',
  'accidentNext.object.animal': 'een dier, micro-organisme of virus',
  'accidentNext.fourDays': 'De werknemer is of was vier dagen of meer arbeidsongeschikt',
  'accidentNext.step.inspection-now':
    'Meld het nu aan de inspectie Toezicht Welzijn op het Werk: naam en ondernemingsnummer van het bedrijf, naam van de werknemer, dag en plaats, de vermoedelijke gevolgen en kort wat er gebeurde (Codex, art. I.6-3).',
  'accidentNext.step.report-ten-days':
    'Laat uw preventiedienst het meteen onderzoeken. Het omstandig verslag moet uiterlijk op {date} bij de inspectie zijn (Welzijnswet, art. 94ter). Dat geldt voor elk ernstig ongeval.',
  'accidentNext.step.inspection-maybe':
    'Nog niet duidelijk. Bel vandaag uw preventiedienst: een overlijden, of een blijvend letsel met een gebeurtenis of voorwerp op de lijst, moet onmiddellijk aan de inspectie gemeld worden.',
  'accidentNext.step.sheet':
    'Vier dagen of meer: de preventiedienst stelt een arbeidsongevallensteekkaart op. Een volledig ingevuld formulier van de verzekeraar mag ze vervangen. Bewaar ze minstens tien jaar in de exploitatiezetel waarop ze slaat (Codex, art. I.6-12).',
  'accidentNext.step.not-serious':
    'Met deze antwoorden is het geen ernstig arbeidsongeval zoals de Codex het omschrijft (art. I.6-2). Uw preventiedienst kan dit bevestigen.',
  'accidentNext.step.commuting':
    'De regels voor ernstige ongevallen gelden voor de arbeidsplaats zelf, niet voor de weg naar of van het werk (Welzijnswet, art. 94bis). De aangifte bij de verzekeraar blijft.',
  'accidentNext.source':
    'Codex over het welzijn op het werk, art. I.6-2, I.6-3 en I.6-12 en bijlagen I.6-1 tot I.6-3. De pagina van Fedris, die geen wet is, zegt elk ernstig ongeval onmiddellijk te melden. Gelezen door AI; geen jurist heeft het nagekeken.',
  'choices.workerFields.title': 'Bonnetjes: leverancier en factuurnummer door werknemers',
  'choices.workerFields.question':
    'Vraagt het bonnetjesformulier op de telefoon van een werknemer naar de leverancier en het factuurnummer?',
  'choices.workerFields.off':
    'Nee: het formulier blijft kort; het kantoor vult ze in bij de controle',
  'choices.workerFields.on': 'Ja: werknemers mogen ze invullen, nooit verplicht',
  'choices.workerFields.note':
    'Hoe dan ook kan het kantoor beide invullen of verbeteren bij de goedkeuring, en ze staan in het bestand voor de boekhouder en in de facturen van een periode. De schermen van een werknemer blijven eenvoudig, tenzij het bedrijf meer nodig heeft.',
  'choices.mobility.title': 'Dagelijkse verplaatsingen: kilometers van het jaar',
  'choices.mobility.question': 'Wat telt de pagina met dagelijkse verplaatsingen op?',
  'choices.mobility.count': 'De kilometers van elke arbeider in het jaar, voor de mobiliteitsdag',
  'choices.mobility.note':
    'Standaard uit. Alleen beheerders zien de telling. Ze gebruikt de verplaatsingen die u al vastlegt en bewaart niets extra; uitschakelen verwijdert niets.',
  'choices.regional.title': 'Regels per gewest en voor België',
  'choices.regional.question': 'Welke regels toont Flie?',
  'choices.regional.dust': 'Vlaanderen: stof bij werken in openlucht',
  'choices.regional.dewatering': 'Vlaanderen: grondwater verlagen',
  'choices.regional.walloonSoil': 'Wallonië: uitgegraven grond',
  'choices.regional.brusselsSoil': 'Brussel: uitgegraven grond',
  'choices.regional.flemishSoil': 'Vlaanderen: uitgegraven bodem',
  'choices.regional.flemishCrusher': 'Vlaanderen: puinbreker op de werf',
  'choices.regional.brusselsWaste': 'Brussel: bouwafval',
  'choices.regional.flemishWaste': 'Vlaanderen: bouwafval',
  'choices.regional.walloonWaste': 'Wallonië: bouwafval',
  'choices.regional.finds': 'Elk gewest: een archeologische vondst tijdens de werken',
  'choices.regional.flemishAsbestos': 'Vlaanderen: zelf asbest verwijderen',
  'choices.regional.flemishDischarge': 'Vlaanderen: opgepompt grondwater lozen',
  'choices.regional.brusselsHours': 'Brussel: werkuren van een werf',
  'choices.regional.brusselsDewatering': 'Brussel: grondwater verlagen',
  'choices.regional.gasProof': 'Nieuwe gasinstallatie: wat de netbeheerder vraagt',
  'choices.regional.energyPapers': 'Energieprestatie: wat de aannemer bezorgt',
  'choices.regional.asbestos': 'België: asbest voor en tijdens de werken',
  'choices.regional.electrical': 'België: keuring van een elektrische installatie vóór gebruik',
  'choices.regional.note':
    'Beheerders en de werfleiders van de werf zien de werfregels op de pagina van een actieve werf: de gewestelijke als dat gewest is vastgelegd, die over asbest op elke werf in België. De regels over gas, elektriciteit en energieprestatie staan bij de attesten van een project, alleen voor beheerders. Het is advies: er wordt niets vastgelegd of geblokkeerd.',
  'choices.diary.title': 'Werfdagboek: koude en warme dagen',
  'choices.diary.question': 'Wat biedt het werfdagboek aan?',
  'choices.diary.temperature':
    'Een afvinklijst met maatregelen voor een dag die als koud of warm is aangeduid',
  'choices.diary.note':
    'Standaard uit. De ploegbaas of het kantoor duidt de dag aan; Flie meet niets en toont geen temperatuur. Dagen die al zijn aangeduid, blijven in het dagboek als je dit uitzet.',
  'choices.workerScreens.title': 'Wat de telefoon van een werknemer toont',
  'choices.workerScreens.question':
    'In- en uitchecken is de hoofdtaak van een werknemer, dus Vandaag toont alleen dat en de plichten van de dag. Zet aan wat uw werknemers ook op de telefoon doen.',
  'choices.workerScreens.expenseReceipts': 'Werknemers dienen onkostenbonnetjes in',
  'choices.workerScreens.timeOff': 'Werknemers vragen verlof aan in Flie',
  'choices.workerScreens.snags': 'Werknemers zien en noteren opleverpunten',
  'choices.workerScreens.trips': 'Bestuurders noteren ritten op de telefoon',
  'choices.workerScreens.materials': 'Werknemers boeken materiaal op werkbonnen',
  'choices.workerScreens.signature': 'De klant tekent op de telefoon van de werknemer',
  'choices.workerScreens.firstAid': 'Werknemers zien een kaart eerste hulp',
  'choices.workerScreens.firstAidLink': 'Wat op de kaart eerste hulp staat',
  'firstAid.title': 'Eerste hulp',
  'firstAid.people': 'Wie eerste hulp geeft',
  'firstAid.reach': 'Hoe je hen bereikt',
  'firstAid.boxPlace': 'Waar de verbanddoos is',
  'firstAid.prevention': 'Preventieadviseurs',
  'firstAid.workRulesPlace': 'Waar je het arbeidsreglement kunt lezen',
  'firstAidSettings.title': 'Kaart eerste hulp',
  'firstAidSettings.back': 'Keuzes van het bedrijf',
  'firstAidSettings.intro':
    'Wat werknemers op hun telefoon lezen, ook zonder verbinding zodra Vandaag geladen is. Een regel die u leeg laat, wordt niet getoond.',
  'firstAidSettings.on':
    'De kaart staat aan: iedereen met een werknemersfiche ziet ze op Vandaag zodra u een regel invult.',
  'firstAidSettings.off':
    'De kaart staat uit: niemand ziet ze al. U kunt ze hier voorbereiden en aanzetten bij Keuzes van het bedrijf.',
  'firstAidSettings.peopleHint':
    'Iedereen die de kaart ziet, ziet deze namen. Wie gedeactiveerd of gewist wordt, verdwijnt vanzelf van de kaart.',
  'firstAidSettings.tooMany': 'Kies hoogstens 20 personen.',
  'firstAidSettings.reachHint':
    'Bijvoorbeeld een nummer van het bedrijf, of waar ze meestal zijn op de werf. Typ geen privénummer zonder akkoord van de persoon.',
  'firstAidSettings.boxPlaceHint': 'Bijvoorbeeld: in elke bestelwagen, achter de bestuurdersstoel.',
  'firstAidSettings.preventionHint':
    'De interne adviseur en de externe dienst, met hun telefoonnummer of e-mailadres van het werk.',
  'firstAidSettings.workRulesPlaceHint': 'Bijvoorbeeld: op kantoor en in de werfkeet.',
  'firstAidSettings.law':
    'Het arbeidsreglement vermeldt waar de persoon die eerste hulp geeft te bereiken is en waar de verbandkist zich bevindt (Arbeidsreglementenwet, art. 6, § 1, 8° en 9°), en een bericht op een zichtbare plaats zegt waar het arbeidsreglement kan worden geraadpleegd (art. 15). Deze kaart vervangt geen van beide. Een specialist heeft deze tekst niet nagekeken.',
  'firstAidSettings.saved': 'Bewaard. Telefoons tonen het de volgende keer dat ze Vandaag laden.',
  'choices.workerScreens.deliveries': 'Werknemers noteren leveringen van materiaal',
  'choices.workerScreens.vehiclePapers':
    'Bestuurders zien tot wanneer het keuringsbewijs van hun voertuig geldig is (op de rittenkaart)',
  'choices.workerScreens.serviceJobs':
    'Werknemers openen het toestel of de klacht van hun werkbon, en registreren het bezoek of de herstelling',
  'choices.workerScreens.ownItems':
    'Werknemers zien wat het bedrijf hen meegaf, zodra het kantoor dat bijhoudt',
  'choices.workerScreens.ownTravel':
    'Werknemers zien de reiskilometers die het kantoor voor hen noteerde',
  'choices.workerScreens.signRounds':
    'Werknemers noteren de controle van de signalisatie op hun eigen werf, zodra rondes genoteerd worden',
  'choices.workerScreens.ownSupplements':
    'Werknemers zien de uren met een sectortoeslag die het kantoor voor hen noteerde',
  'choices.workerScreens.tripCorrections':
    'Bestuurders verbeteren zelf een verkeerd ingetikte rit, tot 7 dagen terug',
  'choices.workerScreens.productSheets':
    'Werknemers openen de veiligheidsinformatiebladen van hun werven van vandaag en van wat genoteerd is in de bestelwagen waarmee ze rijden',
  'choices.workerScreens.note':
    'Elke keuze staat standaard uit. Uitzetten verbergt ze op de telefoon en weigert niets: een bonnetje, rit, aanvraag of opleverpunt dat al op een telefoon staat, wordt nog aanvaard, en de bonnetjes van een werknemer die op een beslissing wachten of geweigerd zijn en zijn recente verlofaanvragen blijven zichtbaar. Ploegbazen en beheerders houden alle kaarten.',
  'crewPermits.until': 'tot {date}',
  'schedule.daysOffSoon': 'Vrije dagen van het bedrijf, komende zes weken',
  'choices.archive.exportLink': 'Facturen van een periode',
  'choices.receipts.title': 'Hoe lang besliste onkostenbonnen bewaard worden',
  'choices.receipts.question': 'Hoeveel jaar worden besliste bonnen en hun foto’s bewaard?',
  'choices.receipts.law':
    'Zeven jaar: Btw-wetboek art. 60 (sinds de wet van 18 december 2025) en Wetboek van economisch recht art. III.86. Een bon voor het oprichten, kopen of duurzaam verbouwen van een gebouw dat uw bedrijf gebruikt en waarop btw is afgetrokken, wordt 15 jaar bewaard, of 25 jaar als het met btw verhuurd wordt (KB nr. 3, art. 11 § 4). Geef die aan uw boekhouder.',
  'choices.receipts.current': 'Nu: {years} jaar na het jaar van de beslissing.',
  'choices.receipts.link': 'Wijzig het in Instellingen, onder Bewaartermijnen',
  'choices.receipts.who': 'Uw boekhouder.',
  'choices.payroll.title': 'Uitzendkrachten in het loonbestand',
  'choices.payroll.question':
    'Moeten de dagen die een uitzendbureau betaalt in uw loonbestand staan?',
  'choices.payroll.law':
    'Het uitzendbureau is de werkgever (wet van 24 juli 1987, art. 7). Zolang ze bij u werken, blijft uw bedrijf verantwoordelijk voor de regels over de arbeidsduur (art. 19). Deze dagen uit uw loonbestand laten betekent niet dat u ze niet doorgeeft: spreek met het uitzendbureau af hoe het de gewerkte uren krijgt.',
  'choices.payroll.current': 'Nu: {choice}',
  'choices.payroll.link': 'Wijzig het in Instellingen, onder Loonbestand',
  'choices.payroll.who': 'Uw loonkantoor of sociaal secretariaat.',
  'compliance.reason.subcontractors-every-level':
    'Uw bedrijf telt onderaannemers op elk niveau: met de eigen onderaannemer van een onderaannemer zijn er twee of meer, en geen enkel bedrag is vrijgesteld.',
  'compliance.reason.below-threshold-direct-only':
    'Onder € 5.000 met één rechtstreekse onderaannemer: uw bedrijf telt alleen rechtstreekse onderaannemers. Op elk niveau geteld, zoals de wet leest, zijn er twee en zouden de werken aangegeven worden.',
  'scope.changed.counting': 'keuze van het bedrijf over het tellen van onderaannemers',
  'withholding.evidenceReminder':
    'Uw bedrijf vraagt bij elke controle het bewijs van de dienst. U kunt ook zonder bewijs bewaren.',
  'withholding.keptYears':
    'Uw bedrijf bewaart controles {years} jaar (Keuzes van het bedrijf): tot 31 december van het jaar zoveel jaar na de controle, daarna verwijdert de nachtelijke opruiming ze.',
  // Advice before a payment to a counterparty (BC3, ADR 0053).
  'withholding.beforePayment':
    'Vóór een betaling: wat je controles zeggen op de dag dat je betaalt',
  'paymentAdvice.earlierReading': 'Eerdere controles van dit bedrijf worden gelezen…',
  'paymentAdvice.earlierFailed':
    'De eerdere controles van dit bedrijf konden niet worden gelezen, dus Flie zegt niets over deze dag.',
  'paymentAdvice.earlierCut':
    'Flie las de laatste {count} controles van dit bedrijf, en ze zijn allemaal van na deze dag. Er kan een oudere controle bestaan, dus Flie zegt niets over deze dag.',
  'paymentAdvice.title': 'Vóór een betaling',
  'paymentAdvice.titleFor': 'Vóór een betaling aan {name}',
  'paymentAdvice.hint':
    'Kies het bedrijf dat je gaat betalen of betaalde, en de dag van de betaling. Flie toont wat je vastgelegde controles inhoudingsplicht over die dag zeggen. Hier wordt niets opgeslagen.',
  'paymentAdvice.never':
    'Alleen advies. Flie blokkeert of doet geen betaling en zegt nooit dat een betaling vrijgegeven is. Een in te houden bedrag is een voorstel dat jij bevestigt.',
  'paymentAdvice.paymentTitle': 'De betaling',
  'paymentAdvice.company': 'Bedrijf dat je betaalt',
  'paymentAdvice.chooseCompany': 'Kies een bedrijf',
  'paymentAdvice.day': 'Dag van de betaling',
  'paymentAdvice.badDay': 'Kies de dag van de betaling.',
  'paymentAdvice.adviceFor': '{name} betalen',
  'paymentAdvice.beforePaying': 'Vóór je betaalt',
  'paymentAdvice.line.none':
    'Voor dit bedrijf is op of vóór deze dag geen controle inhoudingsplicht vastgelegd, dus Flie kan niet zeggen of je moet inhouden. Raadpleeg de officiële dienst en leg vast wat die toont.',
  'paymentAdvice.line.stale':
    'De laatste controle is op deze dag ouder dan de periode van {days} dagen die je bedrijf koos. Controleer opnieuw op de dag dat je betaalt.',
  'paymentAdvice.line.other-day':
    'De laatste controle is van een eerdere dag. De wet kijkt naar de schulden van het bedrijf op de dag van elke betaling, dus een controle op de dag dat je betaalt is de voorzichtige keuze.',
  'paymentAdvice.line.obligation':
    'De laatste controle meldde een inhoudingsplicht. Na een recente controle stelt Flie hieronder de bedragen voor.',
  'paymentAdvice.line.unavailable':
    'Bij de laatste controle gaf de dienst geen antwoord. Dat is geen “geen inhoudingsplicht”: controleer opnieuw.',
  'paymentAdvice.line.same-day':
    'Een controle op deze dag meldde geen inhoudingsplicht. Dat is wat werd vastgelegd, geen vrijgave.',
  'paymentAdvice.line.later':
    'Controles vastgelegd na deze dag: {count}. Ze tonen de schulden op deze dag niet.',
  'paymentAdvice.age.same': 'de dag van de betaling',
  'paymentAdvice.age.one': '1 dag vóór de betaling',
  'paymentAdvice.age.many': '{count} dagen vóór de betaling',
  'paymentAdvice.record': 'Controle vastleggen voor {name}',
  'paymentAdvice.staleSetting':
    'Je bedrijf vindt een controle verouderd na {days} dagen. Wijzig dat bij Controles inhoudingsplicht; het is je eigen keuze, geen wettelijke termijn.',
  'paymentAdvice.back': 'Terug naar de controles inhoudingsplicht',
  // A proposed withholding on a payment (BC34, ADR 0073).
  'withholdingProposal.title': 'Voorgestelde inhouding',
  'withholdingProposal.hint':
    'Vul de betaling in en wat de officiële dienst toont op de dag dat je betaalt. Flie stelt de bedragen voor; jij bevestigt of wijzigt ze. Spreek ze af met je boekhouder. Flie verstuurt en betaalt niets, en bewaart de bedragen alleen als je de betaling vastlegt.',
  'withholdingProposal.kind': 'Wat je betaalt',
  'withholdingProposal.kind.invoice': 'Een factuur of een deel ervan',
  'withholdingProposal.kind.advance': 'Een voorschot zonder factuur',
  'withholdingProposal.kind.credit-note': 'Een factuur met een creditnota',
  'withholdingProposal.reference': 'Factuurnummer (optioneel)',
  'withholdingProposal.invoice': 'Volledige factuur, zonder btw (€)',
  'withholdingProposal.payment': 'Deze betaling, zonder btw (€)',
  'withholdingProposal.vat': 'Btw die je meebetaalt (€)',
  'withholdingProposal.shown': 'De dienst toont een inhoudingsplicht voor',
  'withholdingProposal.regime.rsz': 'Sociale schulden (RSZ)',
  'withholdingProposal.regime.tax': 'Fiscale schulden (FOD Financiën)',
  'withholdingProposal.regime.rsvz': 'Sociale bijdragen zelfstandigen (RSVZ)',
  'withholdingProposal.certificateDebt': 'Schuld op het attest (€, optioneel): {name}',
  'withholdingProposal.certificateDay': 'Attest afgeleverd op: {name}',
  'withholdingProposal.confirm': 'Inhouden (€): {name}',
  'withholdingProposal.why': 'Voorstel: {amount}, {percent}% zonder btw. {source}.',
  'withholdingProposal.note.limited-by-certificate': 'Beperkt tot de schuld op het attest.',
  'withholdingProposal.note.certificate-not-valid':
    'Het attest telt niet mee: het is 20 dagen geldig na aflevering.',
  'withholdingProposal.note.invoice-below-certificate':
    'Het attest telt niet mee: het geldt vanaf een factuur van € 7.143.',
  'withholdingProposal.note.dropped-both-debts':
    'Niets voor het RSVZ zolang sociale én fiscale schulden getoond worden.',
  'withholdingProposal.note.before-start':
    'Deze inhouding was nog niet begonnen op de dag van de betaling.',
  'withholdingProposal.refusal.advance':
    'Geen bedrag voorgesteld. De wet vraagt een inhouding bij elke betaling van een deel van de prijs, en een voorschot lijkt daaronder te vallen. Vraag het je boekhouder voor je betaalt.',
  'withholdingProposal.refusal.credit-note':
    'Geen bedrag voorgesteld: de teksten die het project las, zeggen niets over creditnota’s. Vraag het je boekhouder.',
  'withholdingProposal.refusal.bad-amount': 'Vul de factuur en de betaling in, zoals 1250,50.',
  'withholdingProposal.refusal.part-exceeds-invoice':
    'De betaling is hoger dan de volledige factuur. Kijk beide bedragen na.',
  'withholdingProposal.refusal.none-shown': 'Vink aan wat de dienst toont.',
  'withholdingProposal.badConfirmed':
    'Vul elk in te houden bedrag in; samen mogen ze niet hoger zijn dan de betaling zonder btw.',
  'withholdingProposal.rest':
    'Ingehouden: {withheld}. Blijft voor het bedrijf: {rest}, btw inbegrepen.',
  'withholdingProposal.download': 'Download de lijst voor je bank of boekhouder',
  'withholdingProposal.record': 'Deze betaling vastleggen',
  'withholdingProposal.rates':
    'Tarieven versie {version}, uit teksten gelezen tot {day}. Geen specialist heeft ze gevalideerd.',
  'inventory.link': 'Alle verplichtingen en wat Flie dekt',
  'agreements.title': 'Collectieve arbeidsovereenkomsten',
  'agreements.linkHint': 'de cao’s achter de bedragen en data van Flie, en vanaf wanneer ze binden',
  'agreements.back': 'Instellingen',
  'agreements.intro':
    'De cao’s van de bouw (paritair comité 124) achter de bedragen en data die Flie voorstelt, en vanaf wanneer elke cao bindt.',
  'agreements.never':
    'Deze lijst is niet volledig en geen specialist heeft ze nagekeken. Je sociaal secretariaat weet welke cao’s voor je bedrijf gelden.',
  'agreements.used': 'Gebruikt door Flie',
  'agreements.unused': 'In de lijst, nog niet gebruikt door Flie',
  'agreements.number': 'Nr. {number}/CO/124 van {date}',
  'agreements.changes': 'Wijzigt nr. {number}/CO/124.',
  'agreements.state.not-yet': 'Nog niet van kracht',
  'agreements.state.in-force': 'Van kracht',
  'agreements.state.ending': 'Loopt binnenkort af',
  'agreements.state.ended': 'Afgelopen',
  'agreements.runs': 'Loopt van {from} tot en met {until}.',
  'agreements.runsOpen': 'Loopt vanaf {from}, zonder einddatum.',
  'agreements.followed': 'Opgevolgd door nr. {number}/CO/124.',
  'agreements.successorUnknown': 'Opvolger niet bekend: vraag het na bij je sociaal secretariaat.',
  'agreements.binds.decree':
    'Bindt elke werkgever van PC 124 vanaf {from}: koninklijk besluit van {signed}, Belgisch Staatsblad van {published}.',
  'agreements.checkMonth':
    'Paste je deze cao nog niet toe voor het besluit verscheen, vraag je loonadministratie dan om de lonen van {month} na te kijken.',
  'agreements.checkMonths':
    'Paste je deze cao nog niet toe voor het besluit verscheen, vraag je loonadministratie dan om de lonen van {from} tot en met {to} na te kijken.',
  'agreements.binds.noDecree':
    'Koninklijk besluit dat de cao algemeen verbindend maakt: niet bekend.',
  'agreements.binds.notice':
    'Zonder dat besluit bindt ze werkgevers buiten de ondertekenende organisaties vanaf {from}, tenzij een individuele arbeidsovereenkomst er schriftelijk van afwijkt: bericht in het Belgisch Staatsblad van {published}.',
  'agreements.binds.noNotice': 'Datum van het bericht in het Belgisch Staatsblad: niet bekend.',
  'agreements.usedIn': 'Gebruikt in',
  'agreements.law':
    'Zo berekent Flie de data: wet van 5 december 1968, art. 25, 26, 31 en 32. Een koninklijk besluit werkt terug tot het begin van de cao, hoogstens één jaar vóór de bekendmaking. Een bericht telt vanaf vijftien dagen erna.',
  'agreements.behind': 'Cao achter deze cijfers:',
  'ownAgreements.title': 'Toegevoegd door je bedrijf',
  'ownAgreements.intro':
    'Cao’s die niet in de lijst hierboven staan, zoals een cao van je eigen bedrijf. Typ ze over uit de cao zelf; Flie zoekt niets op, en geen enkel cijfer in Flie verandert erdoor.',
  'ownAgreements.none': 'Geen cao toegevoegd.',
  'ownAgreements.add': 'Cao toevoegen',
  'ownAgreements.name': 'Waarover ze gaat',
  'ownAgreements.number': 'Registratienummer, als het bekend is (bijvoorbeeld 123456/CO/124)',
  'ownAgreements.concludedOn': 'Gesloten op',
  'ownAgreements.startsOn': 'Van kracht vanaf',
  'ownAgreements.endsOn': 'Laatste dag (leeg laten zonder einddatum)',
  'ownAgreements.noticeOn': 'Bericht in het Belgisch Staatsblad, als het bekend is',
  'ownAgreements.decreeSignedOn': 'Koninklijk besluit van, als er een is',
  'ownAgreements.decreePublishedOn': 'Koninklijk besluit bekendgemaakt op',
  'ownAgreements.record': 'Cao toevoegen',
  'ownAgreements.recorded': 'Toegevoegd: {title}.',
  'ownAgreements.remove': 'Verwijderen',
  'ownAgreements.removeOne': '{title} verwijderen',
  'ownAgreements.removed': 'Verwijderd: {title}.',
  'ownAgreements.concluded': 'Gesloten op {date}',
  'ownAgreements.numbered': 'Nr. {number} van {date}',
  'ownAgreements.taken': 'Er staat al een cao met dit nummer in je lijst.',
  'ownAgreements.full':
    'Je lijst is vol (100 cao’s). Verwijder er een die je niet meer nodig hebt.',
  'ownAgreements.titleNeeded': 'Typ waarover de cao gaat, in hoogstens 160 tekens.',
  'ownAgreements.daysNeeded': 'Vul de dag in waarop ze gesloten is en de dag waarop ze begint.',
  'ownAgreements.endBeforeStart': 'De laatste dag valt voor de eerste dag.',
  'ownAgreements.decreeDays':
    'Vul beide dagen van het koninklijk besluit in, of geen van beide. Het wordt bekendgemaakt op of na de dag van ondertekening.',
  'ownAgreements.binds.decree':
    'Bindt elke werkgever van haar paritair comité vanaf {from}: koninklijk besluit van {signed}, Belgisch Staatsblad van {published}.',
  'ownAgreements.binds.notice':
    'Als ze in een paritair comité is gesloten, bindt ze werkgevers buiten de ondertekenende organisaties vanaf {from}, tenzij een individuele arbeidsovereenkomst er schriftelijk van afwijkt: bericht in het Belgisch Staatsblad van {published}. Een werkgever die ze zelf ondertekende, is gebonden vanaf het begin.',
  'ownAgreements.binds.unknown':
    'Een werkgever die ze ondertekende, of lid is van een organisatie die dat deed, is gebonden vanaf het begin (wet van 5 december 1968, art. 19). Er is geen bericht of koninklijk besluit ingevuld.',
  'agreements.version': 'Lijst versie {number} van {date}.',
  'allowances.title': 'Sectortoeslagen en -vergoedingen',
  'allowances.link': 'Toeslagen, maaltijdcheques, gereedschap, en kost en huisvesting',
  'allowances.intro':
    'Wat de cao’s van de bouw (paritair comité 124) toevoegen aan het uurloon van arbeiders, met de cao achter elk cijfer.',
  'allowances.never':
    'Flie berekent geen loon. Welke uren een toeslag hadden en wie eigen gereedschap gebruikt, kunt u per arbeider vastleggen als u dat aanzet bij Keuzes van het bedrijf. De lijst is niet volledig en geen specialist heeft ze nagekeken: vraag het uw sociaal secretariaat. Voor verplaatsing en mobiliteit geldt een eigen cao.',
  'allowances.article': 'nr. {agreement}/CO/124, art. {articles}',
  'allowances.supplements': 'Toeslagen op het uurloon',
  'allowances.supplements.source':
    'Cao van 12 juni 2014, van kracht sinds 1 juli 2014 en bindend voor elke werkgever van PC 124 door het koninklijk besluit van 10 april 2015. Gelezen op 23 december 2026.',
  'allowances.rule.time':
    'Een toeslag voor bijzonder werk is alleen verschuldigd voor de tijd waarin dat werk echt wordt uitgevoerd (art. 2 en 3).',
  'allowances.rule.combine':
    'Twee toeslagen uit hetzelfde artikel kunnen niet worden samengevoegd, en samen zijn toeslagen voor bijzonder werk nooit meer dan 50% van het normale loon (art. 4). De toelichting van de FOD Werkgelegenheid spreekt van dezelfde “rubriek”, wat meer combinaties zou toelaten: vraag het na voor u ongezond en lastig werk samenvoegt.',
  'allowances.search': 'Zoek het soort werk',
  'allowances.none':
    'Geen toeslag in deze lijst komt overeen. Dat betekent niet dat er geen verschuldigd is.',
  'allowances.hours': 'Ploegen, nacht en getij',
  'allowances.danger': 'Bijzonder werk: hoogte en gevaar',
  'allowances.unhealthy': 'Ongezond werk',
  'allowances.heavy': 'Hinderlijk of lastig werk',
  'allowances.meals': 'Maaltijdcheques',
  'allowances.meals.count':
    'Eén cheque per dag waarop de arbeider echt werkt. Een onderneming met verschillende arbeidsregelingen mag in de plaats uren tellen, volgens de regels van de sociale zekerheid.',
  'allowances.meals.employer':
    'Gaf de onderneming voor 1 april 2026 nog geen cheques: de werkgever betaalt vanaf die dag € 1,50 per cheque en vanaf 1 juli 2026 € 2,00; de arbeider minstens € 1,09.',
  'allowances.meals.already':
    'Gaf ze al cheques: het werkgeversdeel stijgt met dezelfde bedragen, tot het wettelijke maximum. Uitzonderingen gelden voor ondernemingen die ze in 2026 al vóór 1 april invoerden of verhoogden (art. 10). Wie de ecocheques had omgezet in een gelijkwaardig voordeel en dat volledig behoudt, mag de invoering of verhoging op 1 april 2026 beperken tot € 1,00 per cheque (art. 20).',
  'allowances.meals.when':
    'Elke maand gecrediteerd. Het aantal wordt rechtgezet uiterlijk de laatste dag van de maand na het kwartaal.',
  'allowances.meals.note':
    'Niet voor studenten of flexi-jobbers. Het register van FOD WASO vermeldt een koninklijk besluit van 17 december 2026 voor cao 199088, nog niet teruggevonden in het Belgisch Staatsblad; voor 200904 is er geen bekend. Gelezen op 24 december 2026.',
  'allowances.kit': 'Gereedschap, kledij, en kost en huisvesting',
  'allowances.kit.tools':
    'Eigen gereedschap, € 0,04 per gewerkt uur: marmerbewerkers en steenhouwers, schrijnwerkers, timmerlieden en trapmakers in een schrijnwerkerij, loodgieters-zinkbewerkers, timmerlieden en bekisters van ruwbouwondernemingen op de werf, en witsteenzagers, -houwers en beeldhouwers.',
  'allowances.kit.toolsLess':
    'Eigen gereedschap, € 0,035 per gewerkt uur: stukadoors, metselaars op de werf en bevloerders.',
  'allowances.kit.when':
    'Alleen voor een arbeider die elk werktuig van de sectorlijst voor dat beroep bezit. Betaald op 15 april en 15 oktober, of met de eindafrekening.',
  'allowances.kit.provided':
    'Ruwbouwondernemingen geven grondwerkers en ijzervlechters al het gereedschap dat ze nodig hebben.',
  'allowances.kit.clothing':
    'De werkgever stelt kledij tegen regen en koude ter beschikking van arbeiders die eraan zijn blootgesteld.',
  'allowances.kit.lodging':
    'Een arbeider die niet elke dag naar huis kan, krijgt kost en huisvesting, of per werkdag € 16,9503 voor huisvesting en € 35,4838 voor kost. Dat zijn de bedragen van oktober tot december 2026; ze worden bij het begin van elk kwartaal aangepast. Kijk voor 2027 op minimumlonen.be.',
  'allowances.kit.note':
    'Cao van 12 juni 2014, algemeen verbindend door het koninklijk besluit van 10 april 2015. De bedragen voor kost en huisvesting komen uit de loondatabank van de FOD Werkgelegenheid, zoals gewijzigd op 8 oktober 2026. De gereedschapslijsten van de sector zijn niet gelezen. Gelezen op 23 december 2026.',
  'payRecords.hoursLink': 'Uren met een toeslag',
  'payRecords.toolsLink': 'Eigen gereedschap',
  'payRecords.hoursTitle': 'Uren met een sectortoeslag',
  'payRecords.hoursIntro':
    'Leg vast hoe lang een arbeider werk deed waarvoor de bouw-cao (paritair comité 124) een toeslag bepaalt. De maand is te downloaden als bestand voor het loonkantoor.',
  'payRecords.off': 'Uw bedrijf legt dit niet vast. Een beheerder kan het aanzetten.',
  'payRecords.kind': 'Soort werk',
  'payRecords.kindChoose': 'Kies de soort werk',
  'payRecords.kindHint': 'Uw bedrijf beslist of het werk bij de omschrijving past.',
  'payRecords.kindWhole': '{work}: {percent} ({article}).',
  'payRecords.case': 'Welk geval',
  'payRecords.caseHint': 'In de volgorde van de omschrijving hierboven.',
  'payRecords.time': 'Tijd aan dat werk',
  'payRecords.timeHint': 'In uren, zoals 1:30 of 1,5. Alleen de tijd die dat werk echt duurde.',
  'payRecords.badTime': 'Geef de tijd in uren, zoals 1:30 of 1,5, hoogstens 24.',
  'payRecords.future': 'Kies vandaag of een eerdere dag: alleen echt gewerkte tijd telt.',
  'payRecords.crew': 'Hetzelfde voor anderen van de ploeg ({count} gekozen)',
  'payRecords.crewHint': 'Vink alleen aan wie hetzelfde werk even lang deed.',
  'payRecords.crewTaken': 'Niet vastgelegd voor {names}: voor die dag staat er al iets.',
  'payRecords.kindTaken':
    'Deze arbeider heeft die dag al een tijd voor dat werk. Verwijder die eerst om te verbeteren.',
  'payRecords.value': '{time} uur, {percent}: {work}',
  'payRecords.hoursEmpty': 'Niets vastgelegd voor deze maand.',
  'payRecords.note.same-article':
    'Twee soorten werk uit hetzelfde artikel. Voor dezelfde tijd telt maar één toeslag (art. 4).',
  'payRecords.note.over-half':
    'Samen meer dan 50%. Voor dezelfde tijd stoppen toeslagen voor bijzonder werk bij 50% van het normale loon (art. 4).',
  'payRecords.note.longer-than-approved':
    'Langer dan de goedgekeurde tijd die op deze dag begon. Kijk beide na.',
  'payRecords.note.none-approved':
    'Er begon geen goedgekeurde tijd op deze dag. Keur eerst de week goed, of kijk de dag na.',
  'payRecords.hoursSource':
    'Cao van 12 juni 2014 (nr. 123049/CO/124), gelezen op 23 december 2026. Flie berekent geen loon en vergelijkt deze uren niet met de goedgekeurde tijd. Niet gecontroleerd door een specialist: vraag het uw sociaal secretariaat.',
  'payRecords.toolsTitle': 'Eigen gereedschap',
  'payRecords.toolsIntro':
    'Leg vast welke arbeiders al het gereedschap op de sectorlijst van hun vak bezitten. Het loonkantoor heeft dat nodig voor de vergoeding voor slijtage, te betalen op 15 april en 15 oktober.',
  'payRecords.toolsAdd': 'Gereedschap van een arbeider vastleggen',
  'payRecords.trade': 'Vak van de lijst',
  'payRecords.trade.marble-stone': 'Marmerbewerker of steenhouwer',
  'payRecords.trade.joinery': 'Schrijnwerker, timmerman of trapmaker in een schrijnwerkerij',
  'payRecords.trade.plumbing': 'Loodgieter-zinkbewerker',
  'payRecords.trade.plastering': 'Stukadoor',
  'payRecords.trade.structural-carpentry':
    'Timmerman of bekister van een ruwbouwonderneming, op de bouwplaats',
  'payRecords.trade.bricklaying': 'Metselaar, op de bouwplaats',
  'payRecords.trade.white-stone': 'Witsteenzager of -houwer, of beeldhouwer',
  'payRecords.trade.floor-tiling': 'Bevloerder',
  'payRecords.trade.none': 'Bezit niet meer al het gereedschap',
  'payRecords.trade.hint':
    'De cao bepaalt {amount} per echt gewerkt uur (art. 3, A, {item}). Alleen voor wie al het gereedschap op de lijst bezit; af en toe iets missen is geen probleem.',
  'payRecords.trade.noneHint': 'Vanaf deze datum stopt de vergoeding voor slijtage.',
  'payRecords.toolsNoneToday': 'Niets vastgelegd voor vandaag',
  'payRecords.toolsEmpty': 'Nog geen eigen gereedschap vastgelegd.',
  'payRecords.toolsDateTaken':
    'Deze arbeider heeft al een regel vanaf die datum. Verwijder die eerst om te verbeteren.',
  'payRecords.toolsSource':
    'Cao van 12 juni 2014 (nr. 123026/CO/124), art. 3, algemeen verbindend door het koninklijk besluit van 10 april 2015. De gereedschapslijsten van de sector dateren van 1963; Flie heeft ze niet. Niet gecontroleerd door een specialist.',
  'choices.payRecords.title': 'Loonkantoor: extra gegevens per arbeider',
  'choices.payRecords.question': 'Wat wilt u vastleggen per arbeider?',
  'choices.payRecords.special': 'Uren bijzonder, ongezond of zwaar werk',
  'choices.payRecords.shifts': 'Uren in ploegen, ’s nachts of met het getij',
  'choices.payRecords.tools': 'Of de arbeider eigen gereedschap gebruikt',
  'choices.payRecords.what':
    'Per arbeider: de dag, de soort werk en de tijd, of het vak waarvan die het gereedschap bezit en sinds wanneer. Geen loon en geen bedrag. Alleen beheerders leggen het vast en zien het, onder Loonexport. Het staat in de gegevensexport van de arbeider; de uren worden gewist met de goedgekeurde tijd van die week. Zet u iets later uit, dan wordt wat er staat verborgen, niet gewist.',
  'choices.payRecords.law':
    'De bouw-cao’s bepalen toeslagen voor dit werk en een vergoeding voor eigen gereedschap (nrs. 123049 en 123026/CO/124). Het loonkantoor heeft de feiten nodig, of u ze nu in Flie vastlegt of niet. Niet gecontroleerd door een specialist.',
  'privacyPapers.title': 'Privacypapieren',
  'privacyPapers.linkHint':
    'Ontwerpen van uw verwerkingsregister en privacyverklaringen, uit uw instellingen',
  'privacyPapers.intro':
    'Flie maakt een ontwerp van uw verwerkingsregister en privacyverklaringen voor werknemers, klanten en anderen uit wat deze installatie bewaart. U vult aan, kijkt na, keurt goed en deelt ze zelf uit.',
  'privacyPapers.changed': 'Instellingen gewijzigd sinds uw ontwerp',
  'privacyPapers.change': '{name}: van {before} naar {after}',
  'privacyPapers.changeOther': 'Een andere instelling',
  'privacyPapers.yes': 'ja',
  'privacyPapers.no': 'nee',
  'privacyPapers.unset': 'niet ingesteld',
  'privacyPapers.drafted': 'Laatste ontwerp bewaard op {date} door {name}.',
  'privacyPapers.answers': 'Wat alleen uw bedrijf weet',
  'privacyPapers.answersHint':
    'Wat u leeg laat, blijft een gemarkeerde open plek in de papieren. Uw tekst staat er zoals u hem typt, in elke taal.',
  'privacyPapers.contact': 'Adres en contactpersoon voor privacyvragen',
  'privacyPapers.officer': 'Functionaris voor gegevensbescherming, of dat u er geen hebt',
  'privacyPapers.transfers': 'Doorgifte buiten de Europese Economische Ruimte, met de waarborgen',
  'privacyPapers.duty':
    'Of werknemers hun gegevens moeten geven, en wat er gebeurt als ze dat niet doen',
  'privacyPapers.customerDuty':
    'Of klanten hun gegevens moeten geven, en wat er gebeurt als ze dat niet doen',
  'privacyPapers.measures': 'Uw eigen beveiligingsmaatregelen',
  'privacyPapers.bases': 'Rechtsgrond per soort gegevens',
  'privacyPapers.basesHint': 'Vraag het aan uw adviseur. Flie stelt er geen voor.',
  'privacyPapers.save': 'Antwoorden bewaren',
  'privacyPapers.saved': 'Uw antwoorden zijn bewaard.',
  'privacyPapers.draft': 'Ontwerp',
  'privacyPapers.paper': 'Document',
  'privacyPapers.paper.record': 'Verwerkingsregister',
  'privacyPapers.paper.workers': 'Verklaring voor uw eigen werknemers',
  'privacyPapers.paper.others': 'Verklaring voor mensen van wie de gegevens via anderen kwamen',
  'privacyPapers.paper.customers': 'Verklaring voor uw klanten',
  'privacyPapers.language': 'Taal van het document',
  'privacyPapers.language.nl': 'Nederlands',
  'privacyPapers.language.fr': 'Frans',
  'privacyPapers.language.en': 'Engels',
  'privacyPapers.print': 'Afdrukken',
  'privacyPapers.download': 'Downloaden om te bewerken',
  'privacyPapers.keep': 'Bewaren als ons ontwerp',
  'privacyPapers.keepHint':
    'Flie meldt dan wanneer een instelling wijzigt. Het bewaart uw antwoorden en de instellingen, niet het document zelf.',
  'privacyPapers.kept': 'Bewaard als uw ontwerp. Flie meldt hier wanneer een instelling wijzigt.',
  'privacyPapers.stale':
    'Iemand anders heeft intussen bewaard. Kopieer uw tekst, laad de pagina opnieuw en probeer nog eens.',
  'privacyPapers.settingsChanged':
    'Een instelling is gewijzigd terwijl deze pagina open stond. Bewaar uw antwoorden, laad de pagina opnieuw en kijk het ontwerp na.',
  'privacyPapers.periods': 'Bewaartermijnen',
  'privacyPapers.source':
    'Volgt art. 13, 14 en 30 van de AVG. De papieren gaan alleen over wat Flie bewaart, niet over uw andere bestanden of programma’s. Flie zegt niet of uw bedrijf in orde is. Niet nagekeken door een specialist.',
  'privacyLog.title': 'Privacyvragen en incidenten',
  'privacyLog.intro':
    'Leg vast wie iets vroeg over de eigen gegevens en wat er misging met gegevens. Flie toont de laatste dag om te antwoorden en het moment van 72 uur. Het licht niemand in.',
  'privacyLog.off': 'Uw bedrijf houdt dit logboek niet bij. Een beheerder kan het aanzetten.',
  'privacyLog.add': 'Een regel toevoegen',
  'privacyLog.edit': 'De regel wijzigen',
  'privacyLog.kind': 'Wat is er gebeurd?',
  'privacyLog.kindRequest': 'Iemand vroeg iets over de eigen gegevens',
  'privacyLog.kindIncident': 'Gegevens zijn verloren, gelekt of door de verkeerde persoon gezien',
  'privacyLog.received': 'Vraag ontvangen op',
  'privacyLog.type': 'Wat de persoon vraagt',
  'privacyLog.type.access': 'De gegevens inzien',
  'privacyLog.type.rectification': 'De gegevens verbeteren',
  'privacyLog.type.erasure': 'De gegevens wissen',
  'privacyLog.type.restriction': 'Het gebruik beperken',
  'privacyLog.type.portability': 'De gegevens overdragen',
  'privacyLog.type.objection': 'Bezwaar tegen het gebruik',
  'privacyLog.type.other': 'Iets anders',
  'privacyLog.worker': 'Werknemer in Flie',
  'privacyLog.workerNone': 'Niemand uit de lijst',
  'privacyLog.who': 'Wie het vroeg',
  'privacyLog.whoUnknown': 'geen naam vastgelegd',
  'privacyLog.extended':
    'Wij lieten de persoon met de reden weten dat wij twee maanden langer nodig hebben',
  'privacyLog.noticed': 'Wanneer uw bedrijf het merkte',
  'privacyLog.authority': 'Gegevensbeschermingsautoriteit',
  'privacyLog.authority.open': 'Nog niet beslist',
  'privacyLog.authority.notified': 'Wij hebben de autoriteit ingelicht',
  'privacyLog.authority.not-needed': 'Niet ingelicht: wij zien geen waarschijnlijk risico',
  'privacyLog.authorityAt': 'Autoriteit ingelicht op',
  'privacyLog.peopleTold': 'Betrokkenen ingelicht op, als u dat deed',
  'privacyLog.noteRequest': 'Wat u besliste',
  'privacyLog.noteIncident': 'Wat er gebeurde, de gevolgen en wat u deed',
  'privacyLog.noteHint': 'Neem de gegevens zelf hier niet over.',
  'privacyLog.closed': 'Afgehandeld op',
  'privacyLog.save': 'Bewaren',
  'privacyLog.cancel': 'Annuleren',
  'privacyLog.list': 'Logboek',
  'privacyLog.editShort': 'Wijzigen',
  'privacyLog.editOne': 'Wijzigen: {line}',
  'privacyLog.remove': 'Verwijderen',
  'privacyLog.removeOne': 'Verwijderen: {line}',
  'privacyLog.empty': 'Nog niets vastgelegd.',
  'privacyLog.requestLine': '{type}: {who}, {date}',
  'privacyLog.incidentLine': 'Incident met gegevens, gemerkt op {at}',
  'privacyLog.answerBy': 'Antwoorden vóór of op {date}',
  'privacyLog.answerLate': 'Het antwoord moest er zijn op {date}',
  'privacyLog.notifyBy': 'Moet de autoriteit het weten: vóór {at}',
  'privacyLog.notifyLate':
    'De 72 uur zijn verstreken op {at}. Een latere melding vermeldt de reden van de vertraging.',
  'privacyLog.notifiedAt': 'Autoriteit ingelicht op {at}',
  'privacyLog.closedOn': 'Afgehandeld op {date}',
  'privacyLog.kept':
    'Afgehandelde regels worden {years} jaar na de afhandeling verwijderd; open regels blijven.',
  'privacyLog.saved': 'Bewaard.',
  'privacyLog.removed': 'Verwijderd.',
  'privacyLog.stale':
    'Iemand anders heeft deze regel intussen gewijzigd. Kijk hem na en probeer opnieuw.',
  'privacyLog.beforeStart': 'Dat moment ligt vóór de vraag of het incident zelf.',
  'privacyLog.required':
    'Schrijf waarom de autoriteit niet is ingelicht, en beslis daarover voor u de regel afhandelt.',
  'privacyLog.future': 'Vul een datum en tijdstip in die voorbij zijn.',
  'privacyLog.source':
    'Volgt art. 12, lid 3 van de AVG: antwoord binnen een maand, zo nodig twee maanden langer als u dat binnen de eerste maand meldt; en art. 33: licht de autoriteit in binnen 72 uur, tenzij een risico onwaarschijnlijk is. Niet nagekeken door een specialist.',
  'choices.privacyLog.title': 'Logboek van privacyvragen en incidenten',
  'choices.privacyLog.question': 'Wilt u dit logboek in Flie bijhouden?',
  'choices.privacyLog.on': 'Ja, houd het logboek bij',
  'choices.privacyLog.years': 'Jaren dat een afgehandelde regel blijft',
  'choices.privacyLog.yearsHint': 'Van 1 tot 30. Vijf is ons voorstel; de wet noemt geen aantal.',
  'choices.privacyLog.what':
    'Wie iets vroeg over de eigen gegevens, wanneer, en wat u besliste; wat er gebeurde bij een incident en wie is ingelicht. Alleen beheerders zien het. Uitzetten verbergt het logboek en verwijdert niets.',
  'choices.privacyLog.law':
    'De AVG vraagt een antwoord binnen een maand (art. 12) en dat u elk incident documenteert (art. 33). Dat mag ook elders.',
  'inventory.title': 'Verplichtingen en wat Flie dekt',
  'inventory.hint':
    'De verplichtingen die een Belgisch bouwbedrijf kan tegenkomen, met wat Flie voor elk doet. Wat niet gedekt is, blijft uw eigen taak.',
  'inventory.never':
    'Dit is geen verklaring van naleving en geen juridisch advies. De lijst is niet volledig, geen specialist heeft ze gevalideerd, en ze zegt niet welke verplichtingen voor uw bedrijf gelden. ‘Onbekend’ betekent dat het project het niet heeft vastgelegd, niet dat er geen regel is.',
  'inventory.version': 'Versie {number}, {date}',
  'inventory.filter': 'De lijst filteren',
  'inventory.search': 'Zoeken',
  'inventory.coverage': 'Wat Flie doet',
  'inventory.region': 'Waar het geldt',
  'inventory.all': 'Alle',
  'inventory.allRegions': 'Overal',
  'inventory.count': '{count} van {total} verplichtingen',
  'inventory.none': 'Geen verplichting past bij deze filters.',
  'inventory.unknown': 'Onbekend',
  'inventory.coverage.not-covered': 'Niet gedekt',
  'inventory.coverage.by-hand': 'Met de hand geregistreerd',
  'inventory.coverage.advice': 'Advies',
  'inventory.coverage.simulation': 'Koppeling in simulatie',
  'inventory.coverage.qualified': 'Gekwalificeerde koppeling',
  'inventory.region.federal': 'Heel België',
  'inventory.region.flanders': 'Vlaanderen',
  'inventory.region.brussels': 'Brussel',
  'inventory.region.wallonia': 'Wallonië',
  'inventory.region.municipal': 'Per gemeente',
  'inventory.actor.principal': 'Opdrachtgever',
  'inventory.actor.contractor': 'Aannemer',
  'inventory.actor.subcontractor': 'Onderaannemer',
  'inventory.actor.employer': 'Werkgever',
  'inventory.actor.worker': 'Werknemer',
  'inventory.instrument': 'Wet en artikel',
  'inventory.from': 'Van kracht vanaf',
  'inventory.until': 'Tot en met',
  'inventory.noEnd': 'Geen einde vastgelegd',
  'inventory.actors': 'Wie moet handelen',
  'inventory.trigger': 'Wanneer het geldt',
  'inventory.deadline': 'Termijn',
  'inventory.evidence': 'Wat toont dat het gedaan is',
  'inventory.service': 'Officiële dienst of informatie',
  'inventory.note': 'Opmerking',
  'inventory.owner': 'Projectticket en beslissing',
  'inventory.back': 'Terug naar Verplichtingen',
  // Payments to counterparties recorded by hand (BC3, ADR 0053 amendment).
  'withholding.payments': 'Betalingen die je vastlegde, met de controle achter elke betaling',
  // Invoices received from suppliers (BC38, ADR 0080).
  'withholding.supplierInvoices': 'Facturen die je van leveranciers ontving',
  'supplierInvoices.title': 'Leveranciersfacturen',
  'supplierInvoices.hint':
    'Leg een ontvangen factuur of creditnota vast, koppel ze aan een project en start de betaling van hieruit.',
  'supplierInvoices.never':
    'Flie bewaart alleen de hoofdgegevens. Bewaar de factuur zelf in je boekhouding. Flie boekt of betaalt ze niet, en zegt niet dat ze geldig is.',
  'supplierInvoices.addTitle': 'Een factuur vastleggen',
  'supplierInvoices.file': 'Factuurbestand (optioneel)',
  'supplierInvoices.fileHint':
    'Het XML-bestand van een gestructureerde factuur, zoals je het via Peppol ontvangt. Het wordt op dit toestel gelezen en niet verstuurd. Zonder bestand vul je de velden in.',
  'supplierInvoices.addressedTo': 'Gericht aan: {name}, {number}. Kijk na of dit je bedrijf is.',
  'supplierInvoices.missing':
    'Niet gevonden in het bestand: {list}. Een factuur moet dit vermelden (koninklijk besluit nr. 1, art. 5, § 1). Vraag de leverancier eventueel een verbeterde.',
  'supplierInvoices.missing.number': 'nummer',
  'supplierInvoices.missing.date': 'datum',
  'supplierInvoices.missing.supplier': 'naam en adres van de leverancier',
  'supplierInvoices.missing.supplier-vat-number': 'btw-nummer van de leverancier',
  'supplierInvoices.missing.customer': 'je naam en adres',
  'supplierInvoices.missing.customer-vat-number': 'je btw-nummer',
  'supplierInvoices.missing.description': 'omschrijving van wat geleverd is',
  'supplierInvoices.missing.amounts': 'bedrag zonder btw en btw-bedrag',
  'supplierInvoices.missing.earlier-invoice': 'de factuur die deze creditnota verbetert',
  'supplierInvoices.totalsDiffer':
    'De bedragen in het bestand geven samen niet het totaal ervan. Vergelijk ze met de factuur.',
  'supplierInvoices.payable':
    'Het bestand vraagt {amount}, en dat is niet het totaal. Mogelijk is een voorschot afgetrokken.',
  'supplierInvoices.kind': 'Document',
  'supplierInvoices.kind.invoice': 'Factuur',
  'supplierInvoices.kind.credit-note': 'Creditnota',
  'supplierInvoices.supplier': 'Leverancier',
  'supplierInvoices.companyNumber': 'Belgisch ondernemingsnummer',
  'supplierInvoices.number': 'Nummer',
  'supplierInvoices.issuedOn': 'Datum',
  'supplierInvoices.dueOn': 'Vervaldag (optioneel)',
  'supplierInvoices.net': 'Bedrag zonder btw (€)',
  'supplierInvoices.vat': 'Btw erop (€)',
  'supplierInvoices.project': 'Project',
  'supplierInvoices.projectOf': 'Project van {number}',
  'supplierInvoices.noProject': 'Nog geen project',
  'supplierInvoices.save': 'Bewaren',
  'supplierInvoices.saved': '{number} bewaard.',
  'supplierInvoices.alreadyRecorded':
    'Dit document is al vastgelegd: zelfde leverancier, nummer en datum.',
  'supplierInvoices.listTitle': 'Vastgelegd',
  'supplierInvoices.none': 'Nog niets vastgelegd.',
  'supplierInvoices.truncated': 'Alleen de 1.000 recentste worden getoond.',
  'supplierInvoices.due': 'vervalt op {day}',
  'supplierInvoices.amounts': '{net} zonder btw, {vat} btw',
  'supplierInvoices.keptUntil': 'bewaard tot eind {year}',
  'supplierInvoices.notKnown': 'Niet in de keten van een project en nooit gecontroleerd.',
  'supplierInvoices.pay': 'Voor je betaalt',
  'supplierInvoices.payNamed': 'Voor je {number} betaalt',
  'supplierInvoices.remove': 'Verwijderen',
  'supplierInvoices.removeNamed': '{number} verwijderen',
  'supplierInvoices.confirm': '{number} verwijderen? Dit kan niet ongedaan gemaakt worden.',
  'supplierInvoices.removed': '{number} verwijderd.',
  'supplierInvoices.linked': 'Project van {number} bewaard.',
  'supplierInvoices.problem.not-xml':
    'Dit is geen XML-bestand dat Flie kan lezen. Een pdf kan niet gelezen worden: vul de velden in.',
  'supplierInvoices.problem.not-an-invoice':
    'Dit XML-bestand is geen factuur of creditnota in het formaat van Peppol (UBL).',
  'supplierInvoices.problem.not-euro': 'Alleen documenten in euro kunnen vastgelegd worden.',
  'supplierInvoices.problem.too-large': 'Dit bestand is te groot om te lezen (hoogstens 25 MB).',
  'payments.title': 'Betalingen aan bedrijven',
  'payments.hint':
    'Leg met de hand vast wat je bedrijf aan een ander bedrijf betaalde. Elke betaling bewaart de controle inhoudingsplicht die op die dag telde: de laatste van op of vóór die dag.',
  'payments.never':
    'Flie doet of blokkeert geen betaling en zegt nooit dat een betaling vrijgegeven is. De ingehouden bedragen zijn die welke jij invult of bevestigt. Een betaling aan een zelfstandige is een persoonsgegeven: leg alleen vast wat je bedrijf nodig heeft.',
  'payments.record': 'Een betaling vastleggen',
  'payments.recordFor': 'Betalingen aan {name}',
  'payments.correctTitle': 'Een betaling verbeteren',
  'payments.company': 'Bedrijf dat je betaalde',
  'payments.amount': 'Betaald bedrag (€)',
  'payments.amountHint': 'Wat dit bedrijf ontving, zonder wat je inhield. Bijvoorbeeld 1250,50.',
  'payments.zeroHint': 'Vul 0 in als deze betaling niet gebeurde.',
  'payments.invoice': 'Factuurreferentie (optioneel)',
  'payments.withheldTitle': 'Bedragen die je inhield (€, optioneel)',
  'payments.withheldHint':
    'Wat je van deze betaling inhield en aan de overheid betaalde. Laat de drie velden leeg als je dit niet wilt vastleggen; vul 0 in als je niets inhield.',
  'payments.withheldPart': '{name}: {amount}',
  'payments.withheldShown': 'Ingehouden: {parts}',
  'payments.withheldNone': 'Niets ingehouden',
  'payments.save': 'Betaling bewaren',
  'payments.cancel': 'Verbetering annuleren',
  'payments.saved': 'Betaling bewaard.',
  'payments.badAmount': 'Vul een bedrag boven 0 in.',
  'payments.future': 'De dag van de betaling kan niet in de toekomst liggen.',
  'payments.changed': 'Deze betaling werd intussen gewijzigd. De lijst toont wat nu is opgeslagen.',
  'payments.listTitle': 'Betalingen aan {name}',
  'payments.none': 'Geen betalingen vastgelegd voor dit bedrijf.',
  'payments.notMade': 'Niet gebeurd (verbeterd)',
  'payments.invoiceShown': 'Factuur: {reference}',
  'payments.attention': 'Kijk dit na',
  'payments.check.none': 'Op of vóór deze dag was geen controle inhoudingsplicht vastgelegd.',
  'payments.check.stale':
    'De laatste controle was op deze dag ouder dan de periode die je bedrijf koos.',
  'payments.check.other-day': 'De laatste controle was van een eerdere dag.',
  'payments.check.obligation': 'De laatste controle meldde een inhoudingsplicht.',
  'payments.check.unavailable': 'Bij de laatste controle gaf de dienst geen antwoord.',
  'payments.check.same-day':
    'Een controle op deze dag meldde geen inhoudingsplicht. Dat is wat werd vastgelegd, geen vrijgave.',
  'payments.recordedBy': 'Vastgelegd door {name}, {when}.',
  'payments.keptUntil': 'Bewaard tot {day}.',
  'payments.earlier': 'Eerdere invoer: {day}, {amount}, factuur {reference}, door {name}.',
  'payments.correct': 'Verbeteren',
  'payments.correctNamed': 'De betaling van {day}, {amount} verbeteren',
  'payments.truncated':
    'Alleen de 2.000 laatste invoeren worden getoond, en de download bevat alleen die.',
  'payments.download': 'Deze betalingen downloaden (CSV)',
  'payments.deleteTitle': 'Deze betalingen vroeger verwijderen',
  'payments.deleteHint':
    'Flie verwijdert betalingen vanzelf na {years} jaar. Vraagt een zelfstandige om zijn of haar gegevens te wissen, dan kun je nu alle betalingen aan die persoon verwijderen. Vraag eerst aan je boekhouder of adviseur of je bedrijf ze moet bewaren: Flie weet dat niet. Controles inhoudingsplicht en al gedownloade bestanden blijven bestaan.',
  'payments.delete': 'Alle betalingen aan dit bedrijf verwijderen',
  'payments.confirmDelete':
    'Alle {count} betalingen aan {name} verwijderen? Dit kan niet ongedaan worden gemaakt, en het verband tussen elke betaling en haar controle gaat verloren.',
  'payments.deleted': '{count} betalingen verwijderd.',
  'choices.payments.title': 'Betalingen aan bedrijven: hoe lang bewaard',
  'choices.payments.question':
    'Hoeveel jaar bewaart uw bedrijf de betalingen die het met de hand vastlegt onder Controles inhoudingsplicht?',
  'choices.payments.law':
    'Flie heeft voor dit gegeven geen wettelijke termijn vastgesteld. Boekhoudstukken worden 7 jaar bewaard, maar een betaling die u hier vastlegt vervangt die niet. Een betaling aan een zelfstandige is een persoonsgegeven: bewaar ze niet langer dan uw bedrijf nodig heeft.',
  'choices.payments.years': 'Elke betaling bewaren (jaar)',
  'choices.payments.rule':
    'Elke betaling wordt bewaard tot 31 december, {years} jaar na het jaar waarin ze gebeurde, en daarna door de nachtelijke opruiming verwijderd. De controle inhoudingsplicht achter een betaling blijft minstens even lang bewaard.',
  'choices.payments.deletesNone':
    'Met {years} jaar verwijdert de volgende nachtelijke opruiming geen betalingen.',
  'choices.payments.deletes':
    'Met {years} jaar verwijdert de nachtelijke opruiming betalingen van vóór 1 januari {year}: nu {count}, hoogstens 50 per nacht. Bewaren alleen verwijdert niets.',
  'choices.payments.link': 'De betalingen openen',
  'signIn.microsoftHint':
    'Voor een Microsoft-werk- of schoolaccount kan toestemming van je organisatie nodig zijn. Wordt de aanmelding geweigerd, gebruik dan Google of een code per e-mail.',
  'invoiceExport.title': 'Facturen van een periode',
  'invoiceExport.intro':
    'Voor een vraag van een controleur (Btw-wetboek art. 60: “op ieder verzoek en zonder onnodig uitstel”). De zip bevat elke goedgekeurde onkostenbon die in de periode betaald werd, elk bestand precies zoals bewaard, en index.csv: betaaldatum, wie betaalde, categorie, bedrag, project en werf, bon-id, bestandsnaam, de SHA-256 die bij het verzenden werd vastgelegd, die van nu en of ze overeenkomen. Hij wordt op dit toestel gemaakt.',
  'invoiceExport.back': 'Terug naar bedrijfskeuzes',
  'invoiceExport.archiveTitle': 'Het factuurarchief',
  'invoiceExport.archiveOn':
    'Flie is het factuurarchief van uw bedrijf: goedgekeurde bonnen worden bewaard tot 31 december van het zevende jaar na het laatste van het jaar waarin ze betaald werden en het jaar waarin ze ingediend werden, omdat het Btw-wetboek telt vanaf de datum van de factuur, die Flie niet bijhoudt.',
  'invoiceExport.archiveOff':
    'Flie is niet het factuurarchief van uw bedrijf: goedgekeurde bonnen worden bewaard zolang Bewaring van gegevens bepaalt, en het bedrijf bewaart zijn archief elders.',
  'invoiceExport.archiveNote':
    'De export bevat in beide gevallen wat Flie heeft. Onkostenbonnen zijn de enige factuurbestanden die Flie bewaart; bewaar ook de papieren originelen.',
  'invoiceExport.periodTitle': 'Periode',
  'invoiceExport.from': 'Betaald vanaf',
  'invoiceExport.to': 'Betaald tot en met',
  'invoiceExport.periodHint':
    'Hoogstens 366 dagen per export. Elke export wordt met zijn periode en aantal in het auditlogboek vastgelegd.',
  'invoiceExport.build': 'Export maken',
  'invoiceExport.working': 'Bestand {done} van {total} controleren…',
  'invoiceExport.empty': 'In deze periode werden geen goedgekeurde bonnen betaald.',
  'invoiceExport.tooLarge':
    'De bestanden van deze periode zijn {size} MB, meer dan dit toestel in één keer maakt ({max} MB). Kies een kortere periode.',
  'invoiceExport.done':
    '{name} gedownload. Facturen in de lijst: {count}; bestanden in de zip: {files}.',
  'invoiceExport.allMatch':
    'Elk bestand komt overeen met de SHA-256 die bij het verzenden werd vastgelegd.',
  'invoiceExport.problemsTitle': 'Facturen die niet bevestigd konden worden: {count}',
  'invoiceExport.problemsIntro':
    'Ze staan in index.csv met match “no” en de reden. Bewaar deze lijst bij de export en meld het de controleur.',
  'invoiceExport.problem.hash-mismatch':
    'het bestand verschilt van het verzonden bestand: de SHA-256 komt niet overeen',
  'invoiceExport.problem.file-missing': 'het bestand ontbreekt in de opslag',
  'invoiceExport.problem.no-file-kept': 'voor deze bon wordt geen bestand bewaard',
  'invoiceExport.listTitle': 'De facturen in deze export, zoals in index.csv',
  'invoiceExport.paidOn': 'Betaald op',
  'invoiceExport.paidBy': 'Betaald door',
  'invoiceExport.amount': 'Bedrag',
  'invoiceExport.supplier': 'Leverancier',
  'invoiceExport.invoiceNumber': 'Factuurnummer',
  'invoiceExport.problem.no-hash-recorded': 'bij het verzenden werd geen SHA-256 vastgelegd',
  'invoiceExport.offline':
    'De export is gestopt: geen verbinding. Probeer opnieuw als u online bent.',
  'invoiceExport.failed': 'De export is gestopt voor hij klaar was. Probeer opnieuw.',
  // The site diary (BC7, ADR 0051).
  // An inspection dossier per site and period (BC37, ADR 0110).
  'inspection.title': 'Inspectiedossier',
  'inspection.intro':
    'Wat Flie over deze werf bijhoudt voor een controle, met wat niet ingevuld is erbij. Je drukt het zelf af en geeft het zelf; Flie verstuurt niets.',
  'inspection.for': 'Opgemaakt voor',
  'inspection.kind.social': 'Sociale inspectie',
  'inspection.kind.well-being': 'Inspectie welzijn op het werk',
  'inspection.scope.social':
    'Bevat personen, werkgevers, uren, detacheringsdocumenten, verzekeringen, basisveiligheidsopleiding en risicoanalyses. Laat de voorafgaande kennisgeving, de coördinator, toolboxmeetings en andere kwalificaties weg.',
  'inspection.scope.well-being':
    'Bevat personen, werkgevers, veiligheidskwalificaties, risicoanalyses, toolboxmeetings, de voorafgaande kennisgeving, het bedrijf van de coördinator, en de preventieplannen en externe preventiedienst van het bedrijf. Laat uren, detacheringsdocumenten en verzekeringen weg.',
  'inspection.from': 'Eerste dag',
  'inspection.to': 'Laatste dag',
  'inspection.make': 'Dossier opmaken',
  'inspection.audited':
    'Hoogstens {days} dagen. Flie legt in het auditlogboek vast wie een dossier opmaakte, voor welke inspectie en welke dagen.',
  'inspection.print': 'Afdrukken of opslaan als pdf',
  'inspection.madeAt': 'Opgemaakt door {company} met Flie op {when}.',
  'inspection.notComplete':
    'Dit is wat op dat moment in Flie ingevuld was. Het is geen officieel document en zegt niet dat het dossier volledig is. Een inspecteur mag meer vragen.',
  'inspection.open': 'Niet ingevuld, of na te kijken',
  'inspection.noneOpen': 'Niets uit deze lijst.',
  'inspection.recorded': 'Ingevuld',
  'inspection.noneRecorded': 'Niets ingevuld voor deze periode.',
  'inspection.state.recorded': 'Ingevuld',
  'inspection.state.partly': 'Maar voor een deel van de dagen ingevuld',
  'inspection.state.not-recorded': 'Niet ingevuld',
  'inspection.state.not-read': 'Niet gelezen: niet meer actief in Flie. Kijk je eigen dossier na.',
  'inspection.time.not-recorded': 'Toegewezen aan de werf, geen tijd geregistreerd',
  'inspection.time.partly': 'Een werktijd die niet gestopt werd',
  'inspection.exempt': 'vrijstelling ingevuld',
  'inspection.item.declaration': 'Aangifte van werken',
  'inspection.copyOnSite':
    'Ga na of er een kopie op de werf ligt die iedereen kan lezen (cao van PC 124 van 4 december 2014, art. 4). Flie registreert dit niet.',
  'inspection.item.engagement': 'Werkgever',
  'inspection.item.posting': 'Of de persoon naar België gedetacheerd is',
  'inspection.item.time': 'Werktijd',
  'inspection.item.risk-assessment': 'Risicoanalyse',
  'inspection.item.equipment': 'Keuring van arbeidsmiddel',
  'inspection.item.toolbox-talk': 'Toolboxmeeting',
  'inspection.item.notice': 'Voorafgaande kennisgeving',
  'inspection.item.coordinator': 'Veiligheidscoördinator aangesteld',
  'inspection.time': 'Werktijd op deze werf',
  'inspection.timeHint':
    'Interne werktijd, niet Checkinatwork of CIaO. Deze gegevens vervangen de officiële aanwezigheidsregistratie niet.',
  'inspection.notStopped': 'niet gestopt',
  'inspection.col.day': 'Dag',
  'inspection.col.person': 'Persoon',
  'inspection.col.start': 'Begin',
  'inspection.col.stop': 'Einde',
  'inspection.col.worked': 'Gewerkt',
  'inspection.outside': 'Niet in dit dossier',
  'inspection.outsideHint':
    'Een inspecteur kan ook dit vragen. Vraag het aan je sociaal secretariaat of adviseur, of kijk in je eigen dossier.',
  'inspection.outside.attendance': 'Registraties in Checkinatwork of CIaO',
  'inspection.outside.dimona': 'Dimona-aangiften',
  'inspection.outside.contracts': 'Arbeids-, uitzend- en studentenovereenkomsten',
  'inspection.outside.pay': 'Individuele rekeningen, loonfiches en betaalbewijzen',
  'inspection.outside.work-rules': 'Arbeidsreglement met alle werkroosters',
  'inspection.outside.permits':
    'Verblijfsvergunningen en beroepskaarten, en arbeidskaarten die hier niet staan',
  'inspection.outside.control-cards': 'Controlekaarten werkloosheid',
  'inspection.outside.company': 'Inschrijving bij KBO en RSZ, aandelenregister en facturen',
  'inspection.outside.equipment':
    'Keuringsverslagen van kranen, hoogwerkers, vorkheftrucks en hijsmateriaal',
  'inspection.outside.health': 'Formulieren voor de gezondheidsbeoordeling, die niet in Flie horen',
  'inspection.outside.plan':
    'Veiligheids- en gezondheidsplan, coördinatiedagboek en postinterventiedossier',
  'inspection.outside.accidents': 'Arbeidsongevallensteekkaarten en het EHBO-register',
  'inspection.error.order': 'De laatste dag kan niet voor de eerste dag liggen.',
  'inspection.error.tooLong': 'Kies hoogstens 31 dagen.',
  'inspection.error.future': 'De laatste dag kan niet na vandaag liggen.',
  'sites.diary': 'Werfdagboek',
  'sites.weatherStop': 'Weerstilstand',
  'sites.jumpTo': 'Op deze pagina',
  'diary.back': 'Terug naar de werf',
  'diary.title': 'Werfdagboek',
  'diary.dayNav': 'Kies de dag',
  'diary.previous': 'Dag ervoor',
  'diary.next': 'Dag erna',
  'diary.day': 'Dag',
  'diary.entryTitle': 'Weer en notitie',
  'diary.weather': 'Weer',
  'diary.notRecorded': 'Niet ingevuld',
  'diary.weather.dry': 'Droog',
  'diary.weather.rain': 'Regen',
  'diary.weather.wind': 'Harde wind',
  'diary.weather.frost': 'Vorst',
  'diary.weather.snow': 'Sneeuw',
  'diary.weather.heat': 'Hitte',
  'diary.note': 'Notitie voor de dag',
  'diary.noteHint':
    'Wat er op de werf gebeurde: uitgevoerd werk, bezoeken, problemen. Schrijf niets over iemands gezondheid.',
  'diary.save': 'Opslaan',
  'diary.saved': 'Opgeslagen.',
  'diary.mark': 'Koude of warme dag',
  'diary.mark.none': 'Niet aangeduid',
  'diary.mark.cold': 'Koude dag',
  'diary.mark.hot': 'Warme dag',
  'diary.measures': 'Genomen maatregelen',
  'diary.measuresHint':
    'Jij beslist of de dag als koud of warm telt. Een leeg vakje zegt niet dat een maatregel nodig was of ontbrak. Artikelen van de codex over het welzijn op het werk; geen specialist heeft deze lijst nagekeken.',
  'diary.noMeasures': 'geen maatregelen aangevinkt',
  'diary.measure.cold.heating':
    'Verwarming op arbeidsplaatsen in open lucht, van 1 november tot 31 maart (art. V.1-6)',
  'diary.measure.cold.heating-on': 'Verwarming aangezet (art. V.1-6)',
  'diary.measure.cold.clothing': 'Kledij die tegen de kou beschermt (art. V.1-4)',
  'diary.measure.cold.warm-drinks':
    'Warme dranken, gratis (art. V.1-4; cao van 10 maart 2016 van paritair comité 124, art. 32)',
  'diary.measure.cold.less-exposure': 'Kortere blootstelling of andere werkmethodes (art. V.1-4)',
  'diary.measure.hot.cool-drinks':
    'Verfrissende dranken, gratis (art. V.1-11; cao van 10 maart 2016 van paritair comité 124, art. 32)',
  'diary.measure.hot.rest': 'Werk afgewisseld met rusttijden (art. V.1-11)',
  'diary.measure.hot.sun-shelter': 'Beschutting tegen de zon of aangepast werk (art. V.1-12)',
  'diary.measure.hot.sun-gear': 'Beschermingsmiddelen tegen rechtstreekse zon (art. V.1-12)',
  'diary.measure.hot.clothing': 'Kledij die tegen de warmte beschermt (art. V.1-4)',
  'diary.measure.hot.lighter-work': 'Lichter werk of aangepaste uren (art. V.1-4)',
  'diary.noNote': 'Geen notitie geschreven.',
  'diary.readOnly':
    'Een notitie kan worden geschreven voor vandaag en de zes dagen ervoor, op een actieve werf.',
  'diary.lastChanged': 'Laatst gewijzigd door {name}, {when}.',
  'diary.crewTitle': 'Ploeg en uren',
  'diary.noTime': 'Geen tijd geregistreerd op deze werf op deze dag.',
  'diary.total': 'Personen: {people} · gewerkte uren: {hours}',
  'diary.noEmployer': 'Geen werkgever geregistreerd',
  'diary.employerLine': 'personen: {people}, uren: {hours}',
  'diary.notCheckedOut': 'werk niet gestopt',
  'diary.assignedWithoutTime': 'Ingedeeld op de werf, hier geen tijd geregistreerd: {names}.',
  'diary.workTitle': 'Werk',
  'diary.workOrdersUnread': 'De werkbonnen konden niet worden gelezen.',
  'diary.noWorkOrders': 'Geen werkbon gepland voor deze dag.',
  'diary.photosUnread': 'De foto’s konden niet worden gelezen.',
  'diary.noPhotos': 'Geen foto’s genomen bij de werkbonnen van deze dag.',
  'diary.photos': 'Foto’s genomen bij de werkbonnen van deze dag: {count}.',
  'diary.snagsUnread': 'De opleverpunten konden niet worden gelezen.',
  'diary.noSnags': 'Geen opleverpunt geregistreerd op deze dag.',
  'diary.snags': 'Opleverpunten geregistreerd op deze dag: {count}.',
  'diary.delivery': 'Levering van {supplier}: {items}',
  'diary.noDeliveries': 'Geen leveringen genoteerd.',
  'diary.deliveriesUnread': 'De leveringen konden niet gelezen worden.',
  'diary.advice':
    'Samengesteld uit wat Flie registreerde. Het is een werkhulpmiddel, geen officieel werfdagboek; wat ontbreekt staat als niet ingevuld.',
  'diary.error.stale':
    'Iemand heeft de notitie van deze dag intussen gewijzigd. Open de dag opnieuw om ze te zien.',
  'diary.error.window':
    'Een notitie kan alleen worden geschreven voor vandaag en de zes dagen ervoor.',
  // Weather stops (BC6, ADR 0091).
  'weatherStop.title': 'Weerstilstand',
  'weatherStop.offline':
    'Geen verbinding. Wat u hier invult, blijft op deze telefoon en wordt later verzonden.',
  'weatherStop.saved': 'Geregistreerd.',
  'weatherStop.rejected': 'Een wijziging is niet aanvaard: {reason}',
  'weatherStop.since': 'stilgelegd sinds {from}',
  'weatherStop.between': 'stilgelegd van {from} tot {to}',
  'weatherStop.recordedBy': 'Geregistreerd door {name}',
  'weatherStop.waiting': 'wacht op verzending',
  'weatherStop.withdrawn': 'Per vergissing geregistreerd. Telt nergens mee.',
  'weatherStop.crewLater':
    'De ploeg wordt uit de planning en de geregistreerde tijd gehaald zodra dit in Flie aankomt.',
  'weatherStop.kept':
    'De ploeg moest beschikbaar blijven, met een taak onder beschutting of beschermkledij',
  'weatherStop.resumeTime': 'Werk hervat om',
  'weatherStop.resume': 'Werk hervatten',
  'weatherStop.changeResume': 'Tijdstip wijzigen',
  'weatherStop.withdraw': 'Per vergissing geregistreerd',
  'weatherStop.otherWork': 'Ander open werk op deze werf',
  'weatherStop.otherWorkHint': 'Een suggestie: misschien kan hier iets onder beschutting.',
  'weatherStop.new': 'Een weerstilstand registreren',
  'weatherStop.time': 'Werk stilgelegd om',
  'weatherStop.crew': 'Wie werd stilgelegd',
  'weatherStop.record': 'Weerstilstand registreren',
  'weatherStop.planned': 'gepland {times}',
  'weatherStop.notPlanned': 'hier niet gepland',
  'weatherStop.started': 'begonnen om {time}',
  'weatherStop.notStarted': 'geen begin geregistreerd',
  'weatherStop.lost': '{hours} geplande uren verloren',
  'weatherStop.workedDuring': '{hours} geregistreerd tijdens de stilstand',
  'weatherStop.noStart': 'geen begin geregistreerd vóór de stilstand, kijk dit na',
  'weatherStop.noPlan': 'niets gepland tijdens de stilstand',
  'weatherStop.left':
    'Vertrokken vóór de hervatting terwijl beschikbaar blijven gevraagd was. Art. 4: het halve loon is misschien niet verschuldigd; vraag het na bij de loonadministratie.',
  'weatherStop.hoursHint':
    'Verloren uren zijn de geplande uren tijdens de stilstand, min de tijd die toen geregistreerd is. Geplande pauzes gaan er niet af. Flie toont geen bedragen en beslist niets over loon.',
  'weatherStop.law.unknown':
    'Staat de normale activiteit van uw bedrijf op de lijst van het koninklijk besluit van 16 december 1981, dan behoudt een arbeider die al begonnen was het dagloon. Uw sociaal secretariaat kan dit bevestigen; het antwoord vult u in bij Instellingen, Bedrijfskeuzes.',
  'weatherStop.law.yes':
    'Koninklijk besluit van 16 december 1981: een arbeider die al begonnen was, behoudt het dagloon. De werkgever mag de helft betalen voor de verloren uren als het fonds voor bestaanszekerheid de rest betaalt.',
  'weatherStop.law.no':
    'Uw bedrijf antwoordde dat zijn normale activiteit niet op de lijst van het koninklijk besluit van 16 december 1981 staat. Vraag de loonadministratie hoe de verloren uren betaald worden.',
  'weatherStop.error.stale':
    'Iemand wijzigde deze weerstilstand intussen. Bekijk hem opnieuw en herhaal uw wijziging.',
  'weatherStop.error.window':
    'Een weerstilstand kan geregistreerd of gewijzigd worden voor vandaag en de zes dagen ervoor.',
  'weatherStop.error.notAtSite':
    'Iemand die gekozen is, was die dag niet gepland, ingedeeld of geregistreerd op deze werf.',
  'weatherStop.error.beforeStop': 'Het werk hervat nadat het stilviel. Kijk het tijdstip na.',
  'weatherStop.error.noCrew': 'Niemand was die dag op deze werf gepland of geregistreerd.',
  'weatherStop.kind': 'Wat is er gebeurd',
  'weatherStop.kind.stopped': 'Het werk was begonnen en is stilgelegd',
  'weatherStop.kind.told-not-to-come': 'De ploeg kreeg te horen niet te komen',
  'weatherStop.kind.could-not-start': 'De ploeg kwam aan en kon niet beginnen',
  'weatherStop.day.told-not-to-come': 'niet moeten komen',
  'weatherStop.day.could-not-start': 'aangekomen, kon niet beginnen',
  'weatherStop.crewAbsent': 'Wie werkte niet',
  'weatherStop.recordAbsent': 'Dag registreren',
  'weatherStop.absentWorked': 'er is die dag tijd geregistreerd, kijk dit na',
  'timesheets.weatherDay':
    'Geregistreerd als niet gewerkt door het weer: {days}. Er is die dag ook tijd geregistreerd. Kijk dit na voor je goedkeurt.',
  'weatherStop.absentHint':
    'Een dag waarop iemand niet moest komen of niet kon beginnen, wordt als hele dag geregistreerd, zonder verloren uren. Flie beslist niet of die dag betaald wordt of tijdelijke werkloosheid is, en stuurt geen mededeling naar de RVA.',
  'weatherStop.error.choiceOff':
    'Uw bedrijf registreert deze dagen niet meer (Instellingen, Bedrijfskeuzes).',
  'weatherMonth.title': 'Uren verloren door weerstilstand',
  'weatherMonth.intro':
    'Per arbeider en maand, uit de stilstanden die op de werf geregistreerd zijn.',
  'weatherMonth.total': '{hours} uren verloren',
  'weatherMonth.none': 'Geen weerstilstand geregistreerd in deze maand.',
  'weatherMonth.note':
    'Verloren uren gaan over dagen waarop het werk begonnen was en dan stilviel. Dagen waarop iemand niet moest komen of niet kon beginnen, staan er zonder uren bij, als uw bedrijf ze registreert (Instellingen, Bedrijfskeuzes). Flie stuurt niets naar de RVA of het fonds voor bestaanszekerheid.',
  // The facts for the RVA's monthly bad-weather notice (BC6, ADR 0091).
  'weatherYear.title': 'Weerverletdagen dit dienstjaar',
  'weatherYear.intro':
    'Hele dagen niet gewerkt door het weer, vastgelegd in Flie van {from} tot en met {to}.',
  'weatherYear.count': 'Tel de dagen per werknemer',
  'weatherYear.days': 'Vastgelegde dagen: {days}',
  'weatherYear.none':
    'Er is geen hele dag niet gewerkt vastgelegd voor een arbeider uit de bouwsector.',
  'weatherYear.above':
    'Meer dan 24 dagen in de zesdagenweek (meer dan 20 vastgelegde dagen): Constructiv kan van de werkgever de vergoedingen terugvorderen voor weerverletdagen boven de 24, tot en met dag 60, en ook de wettelijke vergoeding van €2 per dag voor de eerste 24 dagen. Voor wie geen geldige legitimatiekaart heeft, gaat het om die €2 voor alle weerverlet- en economische dagen. Aanvaarde vorstperiodes tellen niet mee.',
  'weatherYear.notCovered':
    'De overeenkomst die Flie las, loopt van 1 oktober 2025 tot en met 30 september 2027. Deze dagen worden dus niet met de 24 dagen vergeleken.',
  'weatherYear.unsure':
    'De categorieën van de werknemers konden niet gelezen worden. Er kunnen dus werknemers buiten PC 124 bij zijn.',
  'weatherYear.failed': 'De dagen konden niet gelezen worden. Probeer opnieuw.',
  'weatherYear.limits':
    'Enkel dagen vastgelegd in Flie: Flie weet niet welke dagen tijdelijke werkloosheid waren of aanvaard zijn. De 24 dagen worden geteld in een zesdagenweek; Flie rekent om van vijf naar zes dagen. De overeenkomst zegt niet hoe je afrondt. Overeenkomst 199120/CO/124 van 5 februari 2026, art. 12, 14 en 15. Niet gevalideerd door een specialist.',
  'weatherNotice.title': 'Voor de maandelijkse mededeling aan de RVA',
  'weatherNotice.intro':
    'Als je bedrijf deze arbeiders tijdelijk werkloos stelt wegens slecht weer, krijgt de RVA per arbeider en per kalendermaand één elektronische mededeling, over de eerste dag. Flie stuurt niets en weet niet of je dat doet. Een dag waarop iemand al begonnen was, is nooit zo’n dag.',
  'weatherNotice.first':
    'Eerste volledige dag niet gewerkt: {first}. Mededeling die dag of uiterlijk op {due}.',
  'weatherNotice.employer': 'Werkgever: {employer}',
  'weatherNotice.noEmployer': 'niet geregistreerd',
  'weatherNotice.place': 'Zou gewerkt hebben op: {place}',
  'weatherNotice.weather': 'Weer: {weather}',
  'weatherNotice.owed':
    'Eerst nog inhaalrust te geven, voor werk op: {days}. De overeenkomst kan pas geschorst worden nadat de verschuldigde volledige inhaalrustdagen gegeven zijn (wet van 3 juli 1978, art. 51bis).',
  'weatherNotice.number': 'Nummer van het RVA-ontvangstbewijs, getypt door het kantoor: {number}',
  'weatherNotice.noNumber': 'Nummer van het RVA-ontvangstbewijs: niet getypt',
  'weatherNotice.numberField': 'Nummer van het RVA-ontvangstbewijs, {name}',
  'weatherNotice.numberHint':
    'Het unieke nummer op het ontvangstbewijs van de elektronische mededeling (koninklijk besluit van 14 november 2011, art. 2). Flie controleert het niet. Maak het veld leeg en bewaar om het te verwijderen.',
  'weatherNotice.saveOne': 'Bewaar het nummer van het RVA-ontvangstbewijs van {name}',
  'weatherNotice.numbersFailed':
    'Nummers van RVA-ontvangstbewijzen kunnen nu niet getoond of bewaard worden. Ze worden versleuteld bewaard, en deze installatie heeft daar misschien geen sleutel voor.',
  'weatherNotice.missing':
    'Zelf nog toe te voegen: adres en ondernemingsnummer van de werkgever, het rijksregisternummer van de arbeider, de aard van het werk dat bezig was en waarom dit weer het onmogelijk maakte.',
  'weatherNotice.partial':
    'Inhaalrust wordt berekend uit de geregistreerde tijd van de laatste zes weken, en voor deze dagen kon niet alles nagekeken worden. Kijk ouder werk op zon- en feestdagen zelf na.',
  'weatherNotice.source':
    'Koninklijk besluit van 14 november 2011, art. 1bis. Als je zeker weet dat het werk stilvalt, mag het ook op de werkdag ervoor. De volgende werkdag slaat zondagen, feestdagen en de rustdagen in je kalender over, zoals RVA-infoblad E21 telt voor economische redenen; op de eerste dag zelf ben je in elk geval op tijd. Er is geen mededeling nodig voor een arbeider die die maand al gemeld is wegens technische stoornis of economische redenen (wet van 3 juli 1978, art. 50). De eigen werkgever van de arbeider doet de mededeling. Ander personeel en dagen met geregistreerde tijd staan er niet bij. Niet gevalideerd door een specialist.',
  // Invoices to customers (B3, ADR 0068).
  'invoices.title': 'Facturen',
  'invoices.hint':
    'Maak facturen en creditnota’s voor je klanten op basis van goedgekeurde uren, geboekt materiaal, aanvaarde werkbonnen en offertelijnen, en vordering op de contractwaarde. Flie drukt ze af en maakt een CSV voor je boekhouding; het verstuurt niets.',
  'invoices.list': 'Facturen en creditnota’s',
  'priceRevision.title': 'Prijsherziening berekenen',
  'priceRevision.hint':
    'Bereken een herziene prijs met de formule uit uw contract. U vult de gewichten en de indexwaarden in; Flie heeft er zelf geen en bewaart niets op deze pagina.',
  'priceRevision.contract': 'Uit uw contract',
  'priceRevision.formula':
    'Herziene prijs = prijs × (gewicht lonen × S nu / S bij ondertekening + gewicht materialen × I nu / I bij ondertekening + het deel dat niet wordt herzien)',
  'priceRevision.amount': 'Te herziene prijs, zonder btw (€)',
  'priceRevision.wageWeight': 'Gewicht lonen (bijvoorbeeld 0,4; 0 als lonen niet worden herzien)',
  'priceRevision.wageStart': 'Loonindex S bij ondertekening',
  'priceRevision.wageNow': 'Loonindex S bij de herziening',
  'priceRevision.materialWeight':
    'Gewicht materialen (bijvoorbeeld 0,4; 0 als materialen niet worden herzien)',
  'priceRevision.materialStart': 'Materiaalindex I bij ondertekening',
  'priceRevision.materialNow': 'Materiaalindex I bij de herziening',
  'priceRevision.invalid':
    'Vul een positief getal in, met hoogstens vijf decimalen, of twee voor de prijs.',
  'priceRevision.result': 'Herziene prijs',
  'priceRevision.revised': 'Herziene prijs: {amount}, zonder btw',
  'priceRevision.more': '{amount} meer dan de ingevulde prijs.',
  'priceRevision.less': '{amount} minder dan de ingevulde prijs.',
  'priceRevision.same': 'De prijs verandert niet.',
  'priceRevision.weights': 'De twee gewichten zijn samen meer dan 1. Kijk ze na in uw contract.',
  'priceRevision.incomplete': 'Vul de prijs, beide gewichten en de indexwaarden die meetellen in.',
  'priceRevision.line.link': 'Een prijsherziening voor deze factuur berekenen',
  'priceRevision.line.title': 'Op de ontwerpfactuur zetten',
  'priceRevision.line.notDraft': 'Dit is geen ontwerpfactuur meer, dus er kan niets meer bij.',
  'priceRevision.line.nothing':
    'Zodra de berekening een verschil geeft, kun je het hier toevoegen.',
  'priceRevision.line.amount': 'Toe te voegen regel: {amount}, exclusief btw',
  'priceRevision.line.hint':
    'Voegt één regel toe met alleen het verschil. De prijs zelf moet al op deze of een vroegere factuur staan. Kijk daarna de btw op de factuur na.',
  'priceRevision.line.add': 'Aan het ontwerp toevoegen',
  'priceRevision.line.text': 'Prijsherziening: {worked}',
  'priceRevision.line.short': 'Prijsherziening volgens het contract',
  'priceRevision.note.contract':
    'Alleen uw contract zegt of de prijs wordt herzien, met welke formule en op welke datums. Een andere formule geeft een ander resultaat. De herziene prijs wordt één keer afgerond, op de cent; uw contract kan anders afronden.',
  'priceRevision.note.public':
    'Overheidsopdrachten voor werken: de opdrachtdocumenten bevatten een herzieningsclausule op basis van de uurlonen met sociale lasten en van elementen zoals materiaalprijzen. Ze is niet verplicht voor een opdracht die op minder dan € 120.000 is geraamd en ook minder dan 120 werkdagen of 180 kalenderdagen duurt (koninklijk besluit van 14 januari 2013, art. 38/7).',
  'priceRevision.note.private':
    'Private contracten: artikel 57 van de wet van 30 maart 1976 legt eigen regels op voor prijsherziening. Flie heeft die tekst niet gelezen en controleert ze niet.',
  'priceRevision.note.index':
    'De FOD Economie publiceert de indexen S en I-2021 op haar website. Dit type formule komt uit haar nota over index I-2021: een toelichting, geen wet. De berekening dekt de overschakeling van de oude index I tijdens een contract niet.',
  'priceRevision.note.status': 'Niet gevalideerd door een specialist.',
  'invoices.none': 'Nog geen facturen.',
  'invoices.new': 'Nieuwe factuur',
  'invoices.setupFirst':
    'Vul hieronder je verkopersgegevens en minstens één btw-code in voor je een factuur uitreikt.',
  'invoices.project': 'Project',
  'invoices.customer': 'Klant',
  'invoices.address': 'Adres',
  'invoices.customerVat': 'Btw-nummer van de klant (indien van toepassing)',
  'invoices.term': 'Betalingstermijn in dagen',
  'invoices.create': 'Ontwerp starten',
  'invoices.seller': 'Je gegevens op facturen',
  'invoices.sellerHint':
    'Worden bij het uitreiken op elke factuur overgenomen; een latere wijziging verandert uitgereikte facturen niet.',
  'invoices.sellerName': 'Bedrijfsnaam',
  'invoices.sellerVat': 'Je btw-nummer',
  'invoices.sellerBank': 'Bankrekening voor betaling',
  'invoices.saveSeller': 'Gegevens bewaren',
  'invoices.taxOn': '{label} ({rate}) op {net}',
  'invoices.taxShifted': '{statement}: {net}',
  'invoices.notSent':
    'Flie verstuurt geen facturen en zegt niet of een factuur aan de regels voor je klant voldoet. Vraag je boekhouder hoe ze bij de klant moet komen.',
  'invoices.invoice': 'Factuur',
  'invoices.creditNote': 'Creditnota',
  'invoices.state.draft': 'ontwerp',
  'invoices.draftHeading': '{kind} (ontwerp, nog geen nummer)',
  'invoices.back': 'Alle facturen',
  'invoices.issue': 'Uitreiken met het volgende nummer',
  'invoices.discard': 'Ontwerp verwijderen',
  'invoices.correct': 'Corrigeren met een creditnota',
  'invoices.print': 'Afdrukken',
  'invoices.csv': 'CSV voor de boekhouding downloaden',
  // premium sheet (BC17)
  'premium.link': 'Fiche voor renovatiepremie',
  'premium.back': 'Terug naar de factuur',
  'premium.title': 'Fiche voor renovatiepremie',
  'premium.intro':
    'Voor een particuliere klant die een gewestelijke premie aanvraagt. Duid de lijnen aan waarover het gaat en vul in wat het gewest van de aannemer vraagt. Alleen advies: Flie vraagt niets aan, ondertekent niets en berekent geen premie.',
  'premium.advice': 'Wat je moet nakijken',
  'premium.facts': 'Gegevens voor de premie',
  'premium.site': 'Werf waar de werken zijn uitgevoerd',
  'premium.openSite': 'Werf openen',
  'premium.unrecorded': 'Niet ingevuld',
  'premium.yes': 'Ja',
  'premium.no': 'Nee',
  'premium.applied': 'Wanneer dient de klant de aanvraag in?',
  'premium.applied.from': 'Vanaf 1 maart 2026',
  'premium.applied.before': 'Van 1 juli 2025 tot 28 februari 2026',
  'premium.named': 'Staat de factuur op naam van wie de premie aanvraagt?',
  'premium.namedHint':
    'In Vlaanderen mag het ook een meerderjarige zijn die met die persoon samenwoont.',
  'premium.done': 'Werken uitgevoerd op',
  'premium.useOrder': '{date} overnemen van de werkbon ‘{title}’',
  'premium.takeOver': 'Overnemen uit de offerte',
  'premium.takenOver':
    'De productgegevens komen uit de offerte. Vergelijk ze met wat er geplaatst is en sla de fiche dan op.',
  'premium.kind': 'Premiecategorie',
  'premium.kind.none': 'Niet voor een premie',
  'premium.kind.roof-insulation': 'Dak- of zoldervloerisolatie',
  'premium.kind.asbestos-roof': 'Asbest verwijderd van het dak',
  'premium.kind.roof-works': 'Andere dakwerken',
  'premium.kind.cavity-wall': 'Spouwmuurisolatie',
  'premium.kind.wall-outside': 'Buitenmuur geïsoleerd langs buiten',
  'premium.kind.wall-inside': 'Buitenmuur geïsoleerd langs binnen',
  'premium.kind.wall-works': 'Andere werken aan de buitenmuur',
  'premium.kind.windows': 'Nieuwe ramen of deuren met glas',
  'premium.kind.glazing': 'Nieuw glas in bestaand schrijnwerk',
  'premium.kind.solid-door': 'Volle buitendeur',
  'premium.kind.joinery-works': 'Borstwering bij lage ramen',
  'premium.kind.floor-insulation': 'Vloer- of kelderplafondisolatie',
  'premium.kind.floor-works': 'Andere werken aan vloer of fundering',
  'premium.kind.insulation-preparation': 'Behandeling tegen vocht, zwam of insecten',
  'premium.kind.electrical': 'Elektrische installatie',
  'premium.kind.pipes': 'Leidingen voor verwarming, water of afvoer',
  'premium.kind.heat-pump': 'Warmtepomp in een woning',
  'premium.kind.heat-pump-boiler': 'Warmtepompboiler',
  'premium.kind.adaptation': 'Woning aangepast voor een 65-plusser',
  'premium.kind.brussels': 'Werken met een code uit de Brusselse bijlage I',
  'premium.category.roof': 'dak',
  'premium.category.wall': 'buitenmuur',
  'premium.category.joinery': 'ramen en deuren',
  'premium.category.floor': 'vloer en fundering',
  'premium.category.preparation': 'voorbereiding voor isolatie',
  'premium.category.services': 'elektriciteit en sanitair',
  'premium.or': 'of',
  'premium.field.placement': 'Waar de isolatie zit',
  'premium.field.material': 'Soort isolatie',
  'premium.field.brand': 'Merk',
  'premium.field.type': 'Type',
  'premium.field.materialCost': 'Kostprijs van het materiaal, exclusief btw (€)',
  'premium.field.placementCost': 'Kostprijs van de plaatsing, exclusief btw (€)',
  'premium.field.area': 'Geplaatste oppervlakte (m²)',
  'premium.field.thickness': 'Totale dikte (cm)',
  'premium.field.rd': 'Rd- of R-waarde (m²K/W)',
  'premium.field.lambda': 'Lambdawaarde (W/mK)',
  'premium.field.ug': 'Ug-waarde van het glas (W/m²K)',
  'premium.field.u': 'U-waarde van de deur (W/m²K)',
  'premium.field.stsNumber': 'STS 71-1-nummer',
  'premium.field.certificateNumber': 'Nummer van het certificaat van bekwaamheid',
  'premium.field.architectNumber': 'Stamnummer van de begeleidende architect',
  'premium.field.replaced': 'Vervangen beglazing',
  'premium.field.ventilation': 'Bewijs van ventilatie',
  'premium.field.photo': 'Gedateerde foto van het glas waarop het gebouw te zien is',
  'premium.field.underlayArea': 'Verwijderd onderdak in asbestcement (m²)',
  'premium.field.slatesArea': 'Verwijderde dakleien met asbest (m²)',
  'premium.field.corrugatedArea': 'Verwijderde golfplaten met asbest (m²)',
  'premium.field.declarationNumber': 'Nummer van de 30bis-aangifte van werken',
  'premium.field.declaredOn':
    'Datum van de 30bis-aangifte of van de melding aan de FOD Werkgelegenheid',
  'premium.field.inspectedOn': 'Datum van het elektrische keuringsattest',
  'premium.field.pumpType': 'Soort warmtepomp',
  'premium.field.thermalPower': 'Thermisch vermogen (kW)',
  'premium.field.compressorPower': 'Elektrisch compressorvermogen (kW)',
  'premium.field.gasPower': 'Geïnstalleerd gasvermogen (kW)',
  'premium.field.energyLabel': 'Europees productlabel',
  'premium.field.efficiency': 'Seizoensgebonden energie-efficiëntie (%)',
  'premium.field.refrigerant': 'Koelmiddel',
  'premium.field.litres': 'Opslagvat (liter)',
  'premium.field.annexCode': 'Code in de Brusselse bijlage I',
  'premium.placement.pitched': 'Hellend dak',
  'premium.placement.flat': 'Plat dak',
  'premium.placement.attic': 'Zoldervloer',
  'premium.placement.ground': 'Vloer op volle grond',
  'premium.placement.cellar': 'Plafond van een kelder of verluchte ruimte',
  'premium.material.bio': 'Bio-ecologisch',
  'premium.material.mineral': 'Minerale wol',
  'premium.material.pir': 'PIR of PUR',
  'premium.material.eps': 'EPS (thermoparels)',
  'premium.material.other': 'Andere isolatie',
  'premium.replaced.single': 'Enkel glas',
  'premium.replaced.double': 'Dubbel glas',
  'premium.replaced.both': 'Enkel en dubbel glas',
  'premium.ventilation.invoice': 'De factuur vermeldt de ventilatie',
  'premium.ventilation.certificate': 'Een EPC van na de werken toont ze aan',
  'premium.ventilation.not-asked':
    'Niet gevraagd: vergunde werken, of geen woonkamer, slaapkamer of bureau',
  'premium.ventilation.none': 'Nog geen bewijs',
  'premium.pumpType.geothermal': 'Geothermisch',
  'premium.pumpType.air-water': 'Lucht-water',
  'premium.pumpType.air-air': 'Lucht-lucht',
  'premium.pumpType.hybrid': 'Hybride lucht-water',
  'premium.photo.caption': '{order}, toegevoegd op {date}',
  'premium.photo.gone': 'Foto niet meer bewaard',
  'premium.tone.missing': 'Ontbreekt',
  'premium.tone.check': 'Kijk dit na',
  'premium.tone.info': 'Goed om te weten',
  'premium.particular.customer': 'de naam van de klant',
  'premium.particular.site-address': 'het adres van de werf',
  'premium.particular.seller-address': 'je adres',
  'premium.particular.seller-number': 'je btw- en ondernemingsnummer',
  'premium.particular.bank-account': 'je rekeningnummer',
  'premium.particular.delivery-date': 'de datum waarop de werken zijn uitgevoerd',
  'premium.note.no-site':
    'Kies de werf waar de werken zijn uitgevoerd. Het gewest van de werf bepaalt welke regels gelden.',
  'premium.note.region-unknown':
    'Het gewest van deze werf is niet ingevuld, dus Flie toont geen premieregels. Vul het in op de pagina van de werf.',
  'premium.note.wallonia':
    'Flie maakt geen premieblad voor Wallonië. Sinds 1 oktober 2026 geeft het gewest voor nieuwe dossiers leningen, geen premies. Bestelde de klant de werken vóór 14 februari 2025, met een gedateerde en getekende offerte of een ander bewijs van de bestelling? Dan is een oude premie misschien nog mogelijk: aanvragen tot en met 30 september 2027. In de regeling zonder audit moeten warmtepompen, verwarming op biomassa en zonneboilers uiterlijk op 31 december 2026 geplaatst en gefactureerd zijn. Vraag het aan het gewest.',
  'premium.note.no-lines': 'Er is nog geen factuurlijn voor een premie aangeduid.',
  'premium.note.applied-unknown':
    'De technische regels zijn op 1 maart 2026 gewijzigd. Zolang je niet invult wanneer de klant aanvraagt, gebruikt de fiche de regels vanaf die dag.',
  'premium.note.not-named':
    'De factuur staat niet op naam van de aanvrager, dus het gewest telt ze mogelijk niet mee.',
  'premium.note.name-unknown':
    'Vraag de klant wie de premie aanvraagt: de factuur moet op naam van die persoon staan.',
  'premium.note.no-works-date': 'De datum waarop de werken zijn uitgevoerd ontbreekt.',
  'premium.note.no-site-address': 'De werf heeft geen adres.',
  'premium.note.brussels-suspended':
    'Volgens de pagina van de Brusselse administratie waren de RENOLUTION-premies op 23 december 2026 opgeschort. Kijk de stand van zaken na voor je de klant iets belooft.',
  'premium.note.brussels-attestation':
    'Brussel vraagt een apart attest van de aannemer op het model van de administratie. Flie heeft dat model niet, dus deze fiche vervangt het niet.',
  'premium.note.brussels-annex':
    'De codes komen uit bijlage I, versie van 1 januari 2023. Kijk na of ze nog gelden.',
  'premium.note.brussels-legal-form':
    'De factuur moet ook de rechtsvorm van je onderneming vermelden. Flie kan niet zien of die in je naam staat.',
  'premium.note.subcontractor':
    'De aannemer die het werk uitvoerde, vult het formulier van het gewest in en ondertekent het. Bij onderaanneming is dat de onderaannemer.',
  'premium.note.apply-by.flanders':
    'De factuur mag bij de aanvraag hoogstens twee jaar oud zijn: tot {date}.',
  'premium.note.pump-apply-by':
    'Voor warmtepompen en warmtepompboilers vragen investeerders en eigenaar-bewoners uit inkomenscategorie 1 of 2 de premie uiterlijk op 31 december 2027 aan, ook als de factuur nog geen twee jaar oud is. Vraag de klant tot welke groep die behoort.',
  'premium.note.apply-by.brussels':
    'Als dit de eindfactuur is, dient de klant de aanvraag binnen 12 maanden in: uiterlijk op {date}.',
  'premium.note.brussels-particulars': 'De factuur moet ook vermelden: {items}.',
  'premium.note.below-minimum':
    'De aangeduide lijnen voor ‘{category}’ zijn samen {amount} exclusief btw. Een categorie telt mee vanaf € 1.000, over alle facturen van de klant.',
  'premium.note.other-region':
    '{line}: deze categorie hoort bij een ander gewest, dus de fiche laat ze weg.',
  'premium.note.credited': '{line}: deze lijn is gecrediteerd, dus de fiche laat ze weg.',
  'premium.note.fields': '{line}: ontbreekt nog voor de premiefiche: {fields}.',
  'premium.note.limit.min':
    '{line}: {field} is lager dan {limit}, de laagste waarde die het gewest aanvaardt.',
  'premium.note.limit.max':
    '{line}: {field} is hoger dan {limit}, de hoogste waarde die het gewest aanvaardt.',
  'premium.note.ventilation-missing':
    '{line}: geen bewijs van ventilatie. Vermeld de ventilatieroosters of het ventilatiesysteem op de factuur, of de klant voegt een EPC van na de werken toe.',
  'premium.note.inspection-early':
    '{line}: de elektrische keuring dateert van voor de uitvoering van de werken. Ze moet van na de werken en van voor de aanvraag zijn.',
  'premium.note.split':
    '{line}: de kostprijs van materiaal en plaatsing samen verschilt van het bedrag van de lijn.',
  'premium.note.photo-gone': '{line}: de gekozen foto wordt niet meer bewaard.',
  'premium.note.adaptation':
    '{line}: het is niet bekend of de Vlaamse aanpassingspremie nog aanvragen aanvaardt. De fiche vermeldt alleen de werken.',
  'premium.note.pump-statement':
    '{line}: de regels vragen ook een verklaring dat de afgifte op hoogstens 55 °C gebeurt. Het formulier voor woningen heeft daar geen lijn voor, dus zet het op de factuur.',
  'premium.note.pump-only-heating':
    '{line}: voor een lucht-waterwarmtepomp vragen de regels ook een verklaring dat ze de enige centrale verwarming van het gebouw is.',
  'premium.note.asbestos-cost':
    '{line}: de regels vragen ook de kostprijs van de asbestverwijdering. Zet dat bedrag apart op de factuur.',
  'premium.note.together':
    '{line}: dit telt alleen samen met {kinds}, en op deze factuur is zo geen lijn aangeduid.',
  'premium.save': 'Fiche opslaan',
  'premium.saved': 'Fiche opgeslagen.',
  'premium.badNumber': 'Typ een getal voor ‘{field}’, bijvoorbeeld 4,5.',
  'premium.stale':
    'Iemand anders wijzigde deze fiche. Je ziet nu de laatste versie; kijk ze na en sla opnieuw op.',
  'premium.print': 'Deze fiche afdrukken',
  'premium.issue': 'Bewaren als afgegeven',
  'premium.issueHint':
    'Sla eerst op. Wat je als afgegeven bewaart, blijft woord voor woord zoals het nu is, ook als de regels later veranderen. Ontbrekende gegevens houden je niet tegen; de fiche vermeldt ze.',
  'premium.issued': 'Bewaard als afgegeven.',
  'premium.draftHint':
    'Deze factuur is een ontwerp. Je kunt een fiche als afgegeven bewaren zodra de factuur haar nummer heeft.',
  'premium.statements': 'Fiches bewaard als afgegeven',
  'premium.statementsHint':
    'Deze veranderen nooit. Pas voor een verbetering de gegevens aan en bewaar een nieuwe.',
  'premium.statement': 'Afgegeven op {date}, regelversie {version}',
  'premium.printStatement': 'Afgegeven fiche afdrukken',
  'premium.refused.not-issued': 'Geef de factuur eerst uit.',
  'premium.refused.too-many-statements':
    'Deze factuur heeft al 20 afgegeven fiches, het maximum dat Flie bewaart.',
  'premium.doc.title': 'Premiefiche bij factuur {number}',
  'premium.doc.general': 'Onderneming, werken en factuur',
  'premium.doc.company': 'Onderneming',
  'premium.doc.companyAddress': 'Adres van de onderneming',
  'premium.doc.companyNumber': 'Btw- en ondernemingsnummer',
  'premium.doc.customer': 'Factuur op naam van',
  'premium.doc.site': 'Adres van de werken',
  'premium.doc.worksDone': 'Werken uitgevoerd op',
  'premium.doc.invoiceNumber': 'Factuurnummer',
  'premium.doc.invoiceDate': 'Factuurdatum',
  'premium.doc.net': 'Bedrag exclusief btw',
  'premium.doc.gross': 'Bedrag inclusief btw',
  'premium.doc.kind': 'Categorie',
  'premium.doc.quantity': 'Hoeveelheid op de factuur',
  'premium.doc.missing': 'ontbreekt',
  'premium.doc.offForm': '{field} – op de factuur, niet op het formulier',
  'premium.doc.form': 'Formulier van het gewest: {title} ({code})',
  'premium.doc.formIntro':
    'Wie ondertekent, leest deze verklaringen op het formulier zelf. Flie vinkt er geen aan en ondertekent niets. Het formulier is gelezen op 6 december 2026; gebruik de huidige versie van het gewest.',
  'premium.doc.notes': 'Aandachtspunten',
  'premium.doc.about': 'Over deze fiche',
  'premium.doc.disclaimer':
    'Dit is niet het formulier van het gewest en geen aanvraag. De fiche zegt niet of de klant een premie krijgt of hoeveel.',
  'premium.doc.rules':
    'Gemaakt met de premieregels van Flie, versie {version}, gelezen door een AI en niet nagekeken door een specialist.',
  'invoices.particulars.title': 'Wat de factuur moet vermelden',
  'invoices.particulars.summary': 'Ontbreekt: {missing}. Zelf na te kijken: {check}.',
  'invoices.particulars.rest': 'Toon de rest van de lijst',
  'invoices.particulars.missing': 'Ontbreekt',
  'invoices.particulars.check': 'Nakijken',
  'invoices.particulars.present': 'Ingevuld',
  'invoices.particulars.article': 'art. 5, § 1, {number}',
  'invoices.particulars.hint':
    'Uit het koninklijk besluit nr. 1 over de btw, art. 5, zoals Flie het leest en niet nagekeken door een specialist. Bijzondere gevallen, zoals een verkoper of klant buiten België, staan er niet in. Je kunt de factuur altijd uitreiken, en een volledige lijst betekent niet dat ze geldig is. Vraag het je boekhouder.',
  'invoices.particular.number-and-date': 'Nummer en datum van uitreiking',
  'invoices.particular.number-on-issue': 'Nummer en datum: Flie vult die in bij het uitreiken',
  'invoices.particular.seller': 'Je naam en adres',
  'invoices.particular.seller-vat-number': 'Je btw-nummer',
  'invoices.particular.customer': 'Naam en adres van de klant',
  'invoices.particular.customer-vat-number': 'Het btw-nummer van de klant, als die er een heeft',
  'invoices.particular.other-date':
    'De dag van het werk of van een voorschot, als die vaststaat en verschilt van de factuurdatum: zet die in de opmerking',
  'invoices.particular.description': 'Wat geleverd is en hoeveel',
  'invoices.particular.amounts':
    'Eenheidsprijzen, het bedrag per btw-tarief, de tarieven en het totaal van de btw',
  'invoices.particular.zero-rate':
    'Een lijn aan 0% heeft geen vermelding waarom er geen btw wordt aangerekend. Voeg die toe aan de btw-code',
  'invoices.particular.zero-rate-wording':
    'De woorden voor de lijnen aan 0%: “Btw verlegd” als de klant de btw verschuldigd is, “Bijzondere vrijstellingsregeling van belasting” voor de regeling voor kleine ondernemingen, of de grond van de vrijstelling',
  'invoices.particular.earlier-documents':
    'Het nummer van de eerdere factuur of facturen voor hetzelfde werk',
  'invoices.particular.earlier-documents-unknown':
    'Eerdere facturen voor hetzelfde werk, als die er zijn: Flie vindt alleen eerdere vorderingen op het contract',
  'invoices.particular.other-statements':
    'Vermeldingen die andere btw-regels vragen, zoals bij btw verlegd op bouwwerk en bij 6% voor renovatie',
  'inbox.title': 'Van je Peppol-aanbieder',
  'inbox.hint':
    'Flie vraagt het aan je aanbieder als je op de knop drukt en bewaart geen kopie. Open een factuur om ze in het formulier hieronder in te lezen; er wordt niets genoteerd voor je opslaat.',
  'inbox.mock': 'Dit is een testaanbieder met verzonnen facturen.',
  'inbox.look': 'Nieuwe facturen zoeken',
  'inbox.none': 'Geen nieuwe facturen bij je aanbieder.',
  'inbox.more': 'Dit zijn de eerste {count}. Noteer ze of leg ze opzij om de rest te zien.',
  'inbox.from': 'Van onderneming {number}',
  'inbox.unknownSender': 'Afzender onbekend',
  'inbox.open': 'Openen',
  'inbox.openNamed': '{reference} openen',
  'inbox.aside': 'Opzijleggen',
  'inbox.asideNamed': '{reference} opzijleggen',
  'inbox.confirm':
    '{reference} opzijleggen? Flie toont ze niet meer. Je aanbieder houdt ze, en de leverancier krijgt geen bericht.',
  'inbox.error.unauthorized':
    'Je aanbieder aanvaardde de toegang van deze installatie niet. Controleer de instellingen met wie ze beheert.',
  'inbox.error.rate-limited': 'Je aanbieder vraagt om even te wachten.',
  'inbox.error.unavailable':
    'Je aanbieder antwoordde niet. Er kunnen nieuwe facturen op je wachten.',
  'inbox.error.switched-off': 'Deze installatie heeft geen aanbieder meer.',
  'eInvoice.title': 'Gestructureerde e-factuur',
  'eInvoice.noVatNumber':
    'Op deze factuur staat geen btw-nummer van de klant, dus biedt Flie geen gestructureerd bestand aan. Het btw-nummer van een zakelijke klant vul je in bij de klantgegevens voordat je de factuur uitreikt.',
  'eInvoice.intro':
    'Voor een zakelijke klant in België is een gestructureerde factuur via het Peppol-netwerk de standaard. Flie maakt het bestand en verstuurt het niet: laad het in bij je eigen Peppol-aanbieder of facturatieprogramma.',
  'eInvoice.introSend':
    'Voor een zakelijke klant in België is een gestructureerde factuur via het Peppol-netwerk de standaard. Flie maakt het bestand en kan het aan je Peppol-aanbieder geven, of je downloadt het en verstuurt het zelf.',
  'eInvoice.send.title': 'Versturen via Peppol',
  'eInvoice.send.mock': 'Dit is een testaanbieder: er verlaat niets deze installatie.',
  'eInvoice.send.start': 'Naar de klant versturen',
  'eInvoice.send.confirm':
    '{number} versturen naar {customer}? Je kunt het niet terugnemen; een fout verbeter je met een creditnota.',
  'eInvoice.send.yes': 'Ja, versturen',
  'eInvoice.send.retry': 'Opnieuw proberen',
  'eInvoice.send.ask': 'Vragen wat ermee gebeurde',
  'eInvoice.send.file': 'Verstuurd bestand downloaden',
  'eInvoice.send.state.unconfirmed':
    'Niet bevestigd: er kwam nog geen antwoord, dus misschien is ze verstuurd en misschien niet.',
  'eInvoice.send.state.sent': 'Je aanbieder heeft ze aangenomen.',
  'eInvoice.send.state.delivered': 'Afgeleverd bij de aanbieder van de klant.',
  'eInvoice.send.state.refused': 'Geweigerd.',
  'eInvoice.send.failure.rejected':
    'De aanbieder of de kant van de klant heeft ze niet aanvaard. Controleer het bestand met je aanbieder.',
  'eInvoice.send.failure.unknown-receiver':
    'De klant is niet gevonden op het Peppol-netwerk. Verstuur de factuur op een andere manier, of vraag het aan de klant.',
  'eInvoice.send.failure.unauthorized':
    'Je aanbieder aanvaardde de toegang van deze installatie niet. Controleer de instellingen met wie ze beheert.',
  'eInvoice.send.failure.rate-limited': 'Je aanbieder vraagt om even te wachten.',
  'eInvoice.send.failure.unavailable': 'Je aanbieder antwoordde niet.',
  'eInvoice.send.error.already-sent': 'Deze factuur is al aan je aanbieder gegeven.',
  'eInvoice.send.error.switched-off': 'Deze installatie heeft geen aanbieder meer.',
  'eInvoice.send.error.other-provider':
    'Ze ging naar een andere aanbieder dan de huidige. Kijk daar wat ermee gebeurde.',
  'eInvoice.send.error.amounts':
    'De bedragen in het bestand verschillen van de uitgereikte factuur. Laad de pagina opnieuw en probeer nog eens.',
  'eInvoice.send.error.parties':
    'De ondernemingsnummers in het bestand verschillen van de uitgereikte factuur. Laad de pagina opnieuw en probeer nog eens.',
  'eInvoice.send.error.unread':
    'Flie kon niet lezen of deze factuur verstuurd is. Laad de pagina opnieuw.',
  'eInvoice.send.error.general':
    'Dat is niet gelukt. Kijk onder de titel wat er genoteerd is en probeer opnieuw.',
  'eInvoice.contract': 'Referentie van de overheidsopdracht',
  'eInvoice.contractHint':
    'Overgenomen uit de opdrachtgegevens van het project. Ze komt in het bestand als referentie van de opdracht; leeg laat ze weg. Kijk in de opdrachtdocumenten na wat de overheid nog vraagt.',
  'eInvoice.contractUnread':
    'Flie kon niet nagaan of dit project een overheidsopdracht is; het bestand heeft dus geen referentie van de opdracht. Herlaad de pagina om opnieuw te proberen.',
  'eInvoice.reference': 'Referentie die je klant vroeg',
  'eInvoice.referenceHint':
    'Het formaat vraagt er een, zoals een bestelnummer of de naam van wie bestelde. Ze komt alleen in het bestand.',
  'eInvoice.unit': 'Wat betekent de eenheid “{unit}”?',
  'eInvoice.choose': 'Kies…',
  'eInvoice.zero': 'Waarom is er geen btw op “{label}”?',
  'eInvoice.zero.reverse-charge': 'De klant is de btw verschuldigd (btw verlegd)',
  'eInvoice.zero.exempt': 'Vrijgesteld van btw',
  'eInvoice.needs': 'Het bestand heeft nog nodig:',
  'eInvoice.needs.seller': 'De naam en het adres van je bedrijf, onder Facturen',
  'eInvoice.needs.seller-number':
    'Je Belgische btw-nummer, met een juist controlegetal, onder Facturen',
  'eInvoice.needs.customer': 'De naam en het adres van de klant',
  'eInvoice.needs.customer-number':
    'Een Belgisch btw-nummer van de klant, met een juist controlegetal. Voor een klant in het buitenland maakt Flie geen bestand',
  'eInvoice.needs.due-date': 'Een betalingstermijn, zodat er een vervaldag is',
  'eInvoice.needs.lines': 'Minstens één lijn, elk met een omschrijving',
  'eInvoice.needs.buyer-reference': 'De referentie van de klant',
  'eInvoice.needs.unit': 'Wat elke eenheid betekent die je zelf typte',
  'eInvoice.needs.zero-reason': 'De reden voor elk tarief van 0%',
  'eInvoice.needs.exempt-statement':
    'De vermelding die zegt waarom er vrijstelling is, op de btw-code',
  'eInvoice.needs.totals':
    'Bedragen die kloppen zoals het formaat het vraagt. Maak deze in je facturatieprogramma',
  'eInvoice.issuedAlready':
    'Een uitgereikte factuur verandert niet meer. Ontbreekt er iets op de factuur zelf, verbeter ze dan met een creditnota en reik een nieuwe uit, of maak het bestand in je facturatieprogramma.',
  'eInvoice.afterIssue':
    'Er ontbreekt niets. Je kunt het bestand downloaden zodra de factuur haar nummer heeft.',
  'eInvoice.noIban':
    'Je bankrekening staat niet in het bestand, omdat ze leeg is of geen geldige IBAN is.',
  'eInvoice.download': 'E-factuurbestand downloaden',
  'eInvoice.about': 'Over dit bestand',
  'eInvoice.hint':
    'Het bestand volgt Peppol BIS Billing 3.0 zoals Flie het las. Je Peppol-aanbieder controleert het vóór verzending op alle regels; Flie doet dat niet. Het vermeldt België als land van beide adressen en gebruikt beide ondernemingsnummers als Peppol-adres. De standaard komt uit koninklijk besluit nr. 1 over de btw, art. 13ter; er zijn uitzonderingen, dus vraag het aan je boekhouder.',
  'invoices.advice.no-due-date':
    'Er is geen betalingstermijn, dus er wordt geen vervaldag gedrukt. Tussen ondernemingen geldt zonder afspraak 30 dagen na ontvangst van de factuur (wet van 2 augustus 2002, art. 4).',
  'invoices.advice.long-term':
    'Tussen ondernemingen kun je hoogstens 60 dagen afspreken, tenzij een koninklijk besluit voor je sector meer toelaat. Een langere termijn telt niet (wet van 2 augustus 2002, art. 4).',
  'invoices.advice.issue-by':
    'Reik de factuur uit ten laatste op de 15de dag van de maand na die waarin het werk klaar was of een voorschot betaald werd. Vorder je in schijven, dan telt de maand na elke periode (koninklijk besluit nr. 1, art. 4).',
  'invoices.advice.register':
    'Schrijf deze creditnota in het register van verbeterende stukken. Kun je dat register niet tonen, dan betaal je de teruggekregen btw terug (koninklijk besluit nr. 4, art. 4). Flie houdt het niet bij; vraag je boekhouder.',
  'invoices.statement.reverse-charge':
    'Werk in onroerende staat met btw verlegd: zet ook deze woorden op de factuur als de klant je niet meldde dat hij geen periodieke btw-aangifte doet (koninklijk besluit nr. 1, art. 20, § 3). Betwist hij ze niet schriftelijk binnen een maand, dan ben jij niet aansprakelijk als hij toch geen periodieke aangifte moet doen, behalve bij samenspanning.',
  'invoices.statement.renovation':
    'Renovatie van een woning aan 6%: deze woorden op de factuur zijn een voorwaarde voor het tarief (koninklijk besluit nr. 20, tabel A, rubriek XXXI, § 1, 5°). Vermeld ook waarom het tarief geldt. Voor ander werk aan 6% gelden andere regels.',
  'invoices.statement.heat-pump':
    'Warmtepomp aan 6% in een woning van minder dan tien jaar: deze woorden op de factuur zijn een voorwaarde voor het tarief (koninklijk besluit nr. 20, art. 1quater/1, § 2, 5°). Vermeld ook waarom het tarief geldt. Vraag je boekhouder welke woorden passen bij een woning waar nog niemand woonde.',
  'invoices.statement.adapted-home':
    'Woning aangepast voor iemand met een handicap aan 6%: deze woorden op de factuur zijn een voorwaarde voor het tarief (koninklijk besluit nr. 20, tabel A, rubriek XXXII, § 1, 4°). Vermeld ook waarom het tarief geldt.',
  'invoices.statement.disability-housing':
    'Woongebouw voor mensen met een handicap aan 6%: deze woorden op de factuur zijn een voorwaarde voor het tarief (koninklijk besluit nr. 20, tabel A, rubriek XXXIII, § 1, 3°). Vermeld ook waarom het tarief geldt.',
  'invoices.statement.copy':
    'Kopieer de tekst naar de opmerking op de factuur. Vraag bij twijfel je boekhouder.',
  'invoiceVat.title': 'Btw-regeling per lijn',
  'invoiceVat.before':
    'Wat factuur {number} van {date} aan deze klant toont, is al ingevuld. Kijk na of het nog klopt.',
  'invoiceVat.intro':
    'Beantwoord de vragen over de klant, het gebouw en het werk. Flie stelt per lijn een btw-regeling voor; jij bevestigt ze of kiest een andere.',
  'invoiceVat.choose': 'Kies',
  'invoiceVat.customer': 'Wie is de klant?',
  'invoiceVat.customer.returns': 'Doet periodieke btw-aangiften in België',
  'invoiceVat.customer.end-user':
    'Gebruikt, verhuurt of verkoopt de woning en doet geen btw-aangiften',
  'invoiceVat.customer.other': 'Iemand anders, bijvoorbeeld een onderneming zonder btw-aangiften',
  'invoiceVat.customerHelp':
    'Een zelfstandige die alleen aan de eigen privéwoning laat werken, hoort bij de tweede keuze, ook met een btw-nummer. Een vereniging van mede-eigenaars ook. Een kleine onderneming met de vrijstellingsregeling doet geen periodieke aangiften. Een lid van een btw-eenheid die aangiften doet, hoort bij de eerste keuze. Wie er hotel- of vakantielogies aanbiedt, hoort bij de derde.',
  'invoiceVat.job': 'Waaraan wordt er gewerkt?',
  'invoiceVat.job.existing-home': 'Een bestaande woning, of een gebouw dat er een wordt',
  'invoiceVat.job.rebuild': 'Afbraak en heropbouw van een woning, met de verklaring van de klant',
  'invoiceVat.job.rebuild-undeclared': 'Afbraak en heropbouw van een woning, zonder die verklaring',
  'invoiceVat.job.new-home': 'Een nieuwe woning',
  'invoiceVat.job.special':
    'Een school, internaat, rusthuis, opvangtehuis, sociale woning of woning voor mensen met een handicap',
  'invoiceVat.job.other': 'Een ander gebouw, zoals een kantoor of een werkplaats',
  'invoiceVat.special': 'Welk gebouw is het?',
  'invoiceVat.special.school': 'Een school, universiteit of centrum voor leerlingenbegeleiding',
  'invoiceVat.special.social':
    'Een woning van een sociale huisvestingsmaatschappij of een woningfonds',
  'invoiceVat.special.adapted': 'Een huurwoning aangepast voor iemand met een handicap',
  'invoiceVat.special.disability': 'Een woongebouw van een instelling voor mensen met een handicap',
  'invoiceVat.special.public': 'Een woning die een gemeente, provincie of OCMW verhuurt',
  'invoiceVat.special.care':
    'Een rusthuis, assistentiewoningen, internaat, jeugdtehuis, opvangtehuis of psychiatrisch verzorgingstehuis',
  'invoiceVat.special.letting':
    'Een woning van een privé-eigenaar, verhuurd aan een sociaal verhuurkantoor of een overheid',
  'invoiceVat.special.let-care':
    'Een zorggebouw van een privé-eigenaar, verhuurd aan wie het beheert',
  'invoiceVat.specialHelp':
    'Elk van deze gebouwen heeft eigen voorwaarden. Ze verschijnen hier zodra je kiest.',
  'invoiceVat.specialHelp.school':
    'Het gebouw dient vooral voor onderwijs dat van btw is vrijgesteld, wie de werken ook betaalt. Een internaat dat van een school afhangt en zelf als onderwijs vrijgesteld is, hoort ook hier. Laat de klant schriftelijk bevestigen wat het gebouw is en waarvoor het dient: dat beschermt je (circulaire 2018/C/6).',
  'invoiceVat.specialHelp.social':
    'Een privéwoning voor huisvesting in het kader van het sociaal beleid, die de maatschappij of het fonds verhuurt of verkoopt. Je factureert aan een gewestelijke huisvestingsmaatschappij, een erkende maatschappij voor sociale huisvesting, het Vlaams Woningfonds of het Waalse of Brusselse woningfonds. Huurt ze de woning alleen van een privé-eigenaar, kies dan de privé-eigenaar. Laat haar het gebruik schriftelijk bevestigen.',
  'invoiceVat.specialHelp.adapted':
    'Na de werken is de woning specifiek aangepast. Een sociale huisvestingsmaatschappij, provincie, gemeente, OCMW, intercommunale, erkende vzw, stichting van openbaar nut of als sociale onderneming erkende coöperatie verhuurt ze aan iemand met een handicap die steun krijgt van een erkend fonds of agentschap, en je factureert aan die instelling. Voor iemands eigen woning kies je een bestaande of een nieuwe woning.',
  'invoiceVat.specialHelp.disability':
    'Je factureert aan de instelling. De belastingadministratie aanvaardt ook een eigenaar die het gebouw aan haar verhuurt; de vaste vermelding past niet bij een eigenaar, vraag dus je boekhouder. De instelling huisvest op duurzame wijze mensen met een handicap, overdag of ’s nachts, en krijgt daarvoor steun van een erkend fonds of agentschap.',
  'invoiceVat.specialHelp.public':
    'Je factureert aan de provincie, de gemeente, het OCMW, de intercommunale of een gemengde holding met een meerderheid van de overheid, en die verhuurt de privéwoning in het kader van het sociaal beleid, niet als gewone verhuur: kies daarvoor een bestaande of een nieuwe woning. Een OCMW mag ze ook verkopen. Een woning van minstens tien jaar is aan 6%. Laat de klant het gebruik schriftelijk bevestigen.',
  'invoiceVat.specialHelp.care':
    'Je factureert aan wie het tehuis beheert. Een rusthuis, erkende groep assistentiewoningen, jeugdtehuis, opvangtehuis, psychiatrisch verzorgingstehuis of beschut wonen is erkend door de overheid; een internaat hangt af van een school of universiteit; studentenkamers van een privé-eigenaar tellen niet. Factureer je aan een eigenaar die het gebouw aan die beheerder verhuurt, kies dan het zorggebouw van een privé-eigenaar. Een gebouw van minstens tien jaar is aan 6%. Is een internaat zelf als onderwijs vrijgesteld, kies dan de school. Laat de klant het gebruik schriftelijk bevestigen.',
  'invoiceVat.specialHelp.letting':
    'Je factureert aan de eigenaar of, voor kleinere werken, aan de hoofdhuurder. De eigenaar verhuurt de woning, of geeft ze in beheer, aan een sociaal verhuurkantoor, sociale huisvestingsmaatschappij, gemeente, OCMW of andere erkende instelling, die ze verder verhuurt. De termijn eindigt ten vroegste op 31 december van het vijftiende jaar na het jaar waarin de huur of het beheer ingaat (circulaire 2022/C/73) en ligt van bij het begin vast. Een woning van minstens tien jaar is aan 6%. Na afbraak kan formulier 111/2 6% geven: kies dan afbraak en heropbouw.',
  'invoiceVat.specialHelp.let-care':
    'Je factureert aan de eigenaar of, voor kleinere werken, aan de hoofdhuurder. De eigenaar verhuurt het gebouw, of geeft het in beheer, aan wie het uitbaat: een erkend rusthuis, erkende groep assistentiewoningen, jeugdtehuis, opvangtehuis, psychiatrisch verzorgingstehuis of beschut wonen, of een internaat van een school of universiteit. De termijn eindigt ten vroegste op 31 december van het vijftiende jaar na het jaar waarin de huur of het beheer ingaat (circulaire 2022/C/73) en ligt van bij het begin vast. Een gebouw van minstens tien jaar is aan 6%. Voor huisvesting van mensen met een handicap kies je hun instelling.',
  'invoiceVat.notOccupied': 'Er woonde nog niemand, of de werken maken er een nieuw gebouw van',
  'invoiceVat.existingHelp':
    'Een uitbreiding telt alleen als bestaande woning als het oude deel groter blijft dan de helft van de totale oppervlakte en het nieuwe deel niet op zichzelf kan werken. Heropbouw achter een behouden voorgevel is een nieuwe woning. Bij een zware verbouwing moeten de behouden dragende muren samen duidelijk langer zijn dan de nieuwe; anders is het een nieuwe woning.',
  'invoiceVat.rebuildHelp':
    'Kijk je kopie na: formulier 111/1 (eigen woning), 111/2 (sociale verhuur) of 111/5 (verhuur), niet 111/3. De klant diende het in voor de btw opeisbaar werd, en de btw wordt opeisbaar ten laatste op 31 december van het jaar waarin de woning voor het eerst in gebruik is. De nieuwe woning staat op hetzelfde perceel. Voldoet een van meerdere bouwheren niet, dan wordt het bedrag gesplitst. Vermeld de gegevens van de verklaring op de factuur. De bewoonbare oppervlakte is hoogstens 200 m² (niet bij 111/2). Bij 111/1 is het de enige eigen woning van de klant.',
  'invoiceVat.year': 'Jaar waarin de woning voor het eerst bewoond werd',
  'invoiceVat.yearHelp':
    'Vergeleken met {year}, het jaar van deze factuur. De wet spreekt van de eerste factuur voor de werken; de voorbeelden van de belastingadministratie kijken naar elke factuur. Vraag je boekhouder als dat een verschil maakt. Wordt een ander gebouw een woning, neem dan het jaar waarin dat gebouw voor het eerst in gebruik was. Voor gemeenschappelijke delen van een flatgebouw telt het eerst bewoonde appartement.',
  'invoiceVat.yearHelpQuotation':
    'Vergeleken met {year}, dit jaar. Het tarief volgt de factuur, dus in een later jaar kan het anders zijn. Wordt een ander gebouw een woning, neem dan het jaar waarin dat gebouw voor het eerst in gebruik was. Voor gemeenschappelijke delen van een flatgebouw telt het eerst bewoonde appartement.',
  'invoiceVat.use': 'Hoe wordt de woning gebruikt na de werken?',
  'invoiceVat.use.private': 'Alleen of vooral om te wonen',
  'invoiceVat.use.mixed':
    'Voor de helft of meer voor een zaak, of met een aparte eenheid daarvoor, zoals een winkel of kantoor',
  'invoiceVat.workAll': 'Over welk werk gaan de lijnen?',
  'invoiceVat.work': 'Werk op deze lijn',
  'invoiceVat.asAbove': 'Zoals hierboven gekozen',
  'invoiceVat.work.works': 'Werken aan het gebouw',
  'invoiceVat.work.private-part': 'Werken alleen aan het privédeel',
  'invoiceVat.work.business-rooms': 'Werken alleen aan beroepslokalen',
  'invoiceVat.work.heat-pump': 'Warmtepomp, geleverd en geplaatst',
  'invoiceVat.work.fossil-heating': 'Nieuwe of vervangen verwarming op gas, stookolie of steenkool',
  'invoiceVat.work.outside':
    'Tuin, afsluiting, parkeerplaats, of een zwembad of sauna (ook binnen)',
  'invoiceVat.work.cleaning': 'Gewone schoonmaak, zoals ruiten wassen',
  'invoiceVat.work.not-works':
    'Geen werk aan een gebouw: alleen levering, keukentoestellen, lampen, een keuring of een andere dienst',
  'invoiceVat.workHelp': 'Welk werk hoort waar?',
  'invoiceVat.workHelp.fossil':
    'Verwarming op gas, stookolie of steenkool: de ketel met zijn regeling, ingebouwde pomp en warmwaterboiler, de brander, de rookafvoer, de brandstofleiding, de tank of de kachel. Ook een van die delen vervangen of de oude ketel weghalen hoort hier. Voor een losse kachel in een gebouw met een eigen tarief kies je “Geen werk aan een gebouw”. Herstelling, onderhoud, radiatoren en waterleidingen zijn werken aan het gebouw. Eén prijs voor alles samen is aan 21%, dus splits ze.',
  'invoiceVat.workHelp.pump':
    'Warmtepomp: jij levert en plaatst ze, ze deelt haar watercircuit niet met een toestel dat iets anders dan elektriciteit gebruikt, ze doet meer dan een zwembad verwarmen of alleen koelen, en de installateur bevestigt dat het energielabel voldoet. In een woning van minder dan tien jaar zijn radiatoren, leidingen en herstellingen werken aan het gebouw.',
  'invoiceVat.workHelp.outside':
    'Buiten: een terras tegen de woning, het pad van de straat naar de deur en een veranda of pergola die aan de woning vastzit, mogen als werken aan het gebouw tellen. Afsluitingen, poorten, parkeerplaatsen en tuinwerk niet. Gevel, dak, ramen en buitenschilderwerk zijn werken aan het gebouw; een garage bij de woning kan dat ook zijn. Een warmtepomp of zonnepanelen alleen voor een zwembad horen bij het zwembad.',
  'invoiceVat.workHelp.mixed':
    'Een woning met een zaak: zet het privédeel en de beroepslokalen op aparte lijnen.',
  'invoiceVat.workHelp.other':
    'Personeel ter beschikking stellen dat werken uitvoert, telt als werken aan het gebouw.',
  'invoiceVat.suggested': 'Voorstel: {treatment}.',
  'invoiceVat.treatment': 'Btw-regeling',
  'invoiceVat.treatment.normal': '21%, het normale tarief',
  'invoiceVat.treatment.reverse-charge': 'Btw verlegd, de klant is de btw verschuldigd',
  'invoiceVat.treatment.renovation': '6%, woning van minstens tien jaar',
  'invoiceVat.treatment.rebuild': '6%, afbraak en heropbouw',
  'invoiceVat.treatment.heat-pump': '6%, warmtepomp',
  'invoiceVat.treatment.education': '6%, gebouw voor onderwijs',
  'invoiceVat.treatment.social-housing': '6%, woning van een sociale huisvestingsmaatschappij',
  'invoiceVat.treatment.adapted-home': '6%, huurwoning aangepast aan een handicap',
  'invoiceVat.treatment.disability-housing': '6%, instelling voor mensen met een handicap',
  'invoiceVat.treatment.public-housing': '12%, huisvesting van een overheid of tehuis',
  'invoiceVat.treatment.social-letting':
    '12%, privéwoning of zorggebouw verhuurd in het sociaal beleid',
  'invoiceVat.reason.missing':
    'Beantwoord de vragen hierboven voor een voorstel. Het normale tarief is 21%.',
  'invoiceVat.reason.not-works':
    'De verlegging en de lagere tarieven voor werken gelden hier niet.',
  'invoiceVat.reason.reverse-charge':
    'Werken aan een gebouw voor een klant die periodieke aangiften doet (koninklijk besluit nr. 1, art. 20).',
  'invoiceVat.reason.fossil-heating':
    'De lagere tarieven gelden niet voor nieuwe of vervangen verwarming op gas, stookolie of steenkool.',
  'invoiceVat.reason.outside':
    'De lagere tarieven gelden niet voor tuinen, afsluitingen, parkeerplaatsen, zwembaden en sauna’s.',
  'invoiceVat.reason.cleaning': 'De lagere tarieven gelden niet voor gewone schoonmaak.',
  'invoiceVat.reason.business-rooms': 'De lagere tarieven gelden alleen voor huisvesting.',
  'invoiceVat.reason.rebuild':
    'Afbraak en heropbouw met de verklaring van de klant (koninklijk besluit nr. 20, tabel A, rubriek XXXVII).',
  'invoiceVat.reason.customer-other':
    'De lagere tarieven voor een woning gelden alleen voor de eindverbruiker.',
  'invoiceVat.reason.job-other':
    'De lagere tarieven gelden alleen voor een privéwoning en voor de gebouwen met een eigen tarief.',
  'invoiceVat.reason.new-home':
    'Een nieuwe woning heeft geen lager tarief zonder de verklaring voor afbraak en heropbouw, tenzij het een van de gebouwen met een eigen tarief is.',
  'invoiceVat.reason.heat-pump-new-home':
    'Voor een nieuwe woning steunt dit op een circulaire van de belastingadministratie (2026/C/19), bij een aannemingscontract en niet bij een verkoop. Het loopt tot eind 2030.',
  'invoiceVat.reason.split':
    'Alleen het privédeel kan een lager tarief hebben. Splits de prijs: een lijn voor het privédeel en een voor de beroepslokalen.',
  'invoiceVat.reason.renovation':
    'Werken aan een privéwoning die minstens tien kalenderjaren geleden voor het eerst bewoond werd, voor de eindverbruiker (koninklijk besluit nr. 20, tabel A, rubriek XXXI).',
  'invoiceVat.reason.heat-pump':
    'Een warmtepomp in een woning van minder dan tien jaar, als de btw opeisbaar wordt van 2026 tot 2030 (koninklijk besluit nr. 20, art. 1quater/1).',
  'invoiceVat.reason.young-home':
    'De woning werd minder dan tien kalenderjaren geleden voor het eerst bewoond.',
  'invoiceVat.reason.education':
    'Werken aan een gebouw voor onderwijs of leerlingenbegeleiding (koninklijk besluit nr. 20, tabel A, rubriek XL).',
  'invoiceVat.reason.social-housing':
    'Werken aan een woning van een sociale huisvestingsmaatschappij of woningfonds, aan haar of het gefactureerd (koninklijk besluit nr. 20, tabel A, rubriek XXXVI).',
  'invoiceVat.reason.adapted-home':
    'Werken aan een huurwoning aangepast voor iemand met een handicap, gefactureerd aan de instelling die ze verhuurt (koninklijk besluit nr. 20, tabel A, rubriek XXXII).',
  'invoiceVat.reason.disability-housing':
    'Werken aan een woongebouw voor mensen met een handicap, gefactureerd aan de instelling (koninklijk besluit nr. 20, tabel A, rubriek XXXIII).',
  'invoiceVat.reason.public-housing':
    'Huisvesting in het kader van het sociaal beleid, gefactureerd aan de overheid of het tehuis (koninklijk besluit nr. 20, tabel B, rubriek X).',
  'invoiceVat.reason.social-letting':
    'Een privéwoning of zorggebouw verhuurd in het kader van het sociaal beleid, met de papieren van de klant (koninklijk besluit nr. 20, tabel B, rubriek XI).',
  'invoiceVat.reason.school-outside':
    'De belastingadministratie rekent het terrein van een school en wat daar vast staat mee, zoals een speelplaats, een afsluiting of een parking (circulaire 2018/C/6). Een zwembad of sporthal die iemand anders uitbaat en waar de school alleen toegang heeft, telt niet mee.',
  'invoiceVat.reason.split-care':
    'Alleen de lokalen voor het verblijf van de bewoners kunnen een lager tarief hebben. Splits de prijs: een lijn voor die lokalen (kies “Werken alleen aan het privédeel”) en een voor het onthaal, de administratieve kantoren, de vergaderzalen of de werkplaats (kies “Werken alleen aan beroepslokalen”).',
  'invoiceVat.careUse': 'Waarvoor dienen de lokalen van het gebouw na de werken?',
  'invoiceVat.careUse.private':
    'Allemaal voor het verblijf van de bewoners, met de keukens, eetzalen zorglokalen en lokalen voor het zorgpersoneel',
  'invoiceVat.careUse.mixed':
    'Ook voor een onthaal, administratieve kantoren, vergaderzalen of een werkplaats',
  'invoiceVat.reason.split-heating':
    'Alleen het woongedeelte kan een lager tarief hebben. Splits de prijs: de rest is aan 21%. Voor het tarief van het woongedeelte antwoord je hierboven dat het hele gebouw om te wonen dient, en kijk je wat Flie voorstelt. Kies voor verwarming niet “Werken alleen aan het privédeel”: dat verbergt de eigen regels ervan.',
  'invoiceVat.reason.special-fossil':
    'Voor een losse kachel kies je “Geen werk aan een gebouw”: die is aan 21%. De wet sluit verwarming op gas, stookolie of steenkool alleen uit bij renovatie en bij afbraak en heropbouw, niet bij dit gebouw. De belastingadministratie licht het alleen voor die twee toe (circulaire 2025/C/47).',
  'invoiceVat.reason.special-unclear':
    'De teksten die Flie las, geven hierover geen uitsluitsel voor dit gebouw. Het normale tarief is 21%; vraag je boekhouder of een lager tarief geldt.',
  'invoiceVat.noCode.normal': 'Je hebt geen actieve btw-code van 21%.',
  'invoiceVat.noCode.reverse-charge': 'Je hebt geen actieve btw-code van 0%.',
  'invoiceVat.noCode.reduced': 'Je hebt geen actieve btw-code van 6%.',
  'invoiceVat.noCode.twelve': 'Je hebt geen actieve btw-code van 12%.',
  'invoiceVat.addCode': 'Voeg er een toe op de pagina Facturen',
  'invoiceVat.confirmed': '{treatment}, bevestigd op {date}',
  'invoiceVat.confirm': 'Bevestigen voor alle lijnen',
  'invoiceVat.notReady': 'Kies eerst voor elke lijn een regeling en een btw-code.',
  'invoiceVat.saved': 'Btw-regeling bevestigd.',
  'invoiceVat.notStored': 'Flie bewaart de regeling die je bevestigt, niet je antwoorden.',
  'invoiceVat.limits':
    'Regels versie {version}, gelezen door een AI en niet nagekeken door een jurist. Ze gelden voor een Belgische verkoper die btw aanrekent, niet voor de vrijstellingsregeling of een verkoper in het buitenland. Vraag bij twijfel je boekhouder. Ze gelden alleen voor werken in België.',
  'invoiceVat.work.demolition': 'Alleen afbraak, zonder verbouwing',
  'invoiceVat.workHelp.appliances':
    'Zet keukentoestellen en lampen op een aparte lijn, ook als je ze plaatst. Een lamp die je in het plafond inwerkt, kan als werk aan het gebouw tellen.',
  'invoiceVat.workHelp.cleaning':
    'Een gevel reinigen, een schoorsteen vegen en afvoeren ontstoppen zijn werken aan het gebouw.',
  'invoiceVat.reason.demolition':
    'Het tarief van 6% voor renovatie geldt niet voor afbraak alleen.',
  'invoiceVat.earlierYear':
    'Bevestigd in een vorig jaar. Het tarief kan afhangen van het jaar van de factuur, dus beantwoord de vragen en bevestig opnieuw.',
  'invoiceVat.lettingDuty':
    'Dit tarief vraagt papieren van de klant. Voor een nieuw gebouw of een zware verbouwing: een kopie van verklaring 110/1, ondertekend door de klant en door wie het gebouw huurt of beheert, en ingediend voor de btw opeisbaar wordt. Factureer geen 12% voor ze is ingediend. Voor ander werk: een eensluidend verklaard afschrift van het huurcontract. Vermeld op de factuur de datum en het nummer van de verklaring, of de datum van het huurcontract, en het btw-kantoor waar de klant indient. Stuur een kopie van de factuur naar je eigen btw-kantoor, uiterlijk de laatste werkdag van de maand na die van de factuur.',
  'invoiceVat.issueEarlierYear':
    'De btw-regeling werd in een vorig jaar bevestigd en kan veranderd zijn. De factuur toch uitreiken?',
  'quoteVat.title': 'Btw-tarief per lijn',
  'quoteVat.intro':
    'Niet zeker welk tarief je offreert? Beantwoord enkele vragen en Flie stelt per lijn een btw-code voor.',
  'quoteVat.open': 'Toon de vragen',
  'quoteVat.keep': 'Laat de lijn zoals ze is',
  'quoteVat.apply': 'Zet deze btw-codes op de lijnen',
  'quoteVat.applied': 'De lijnen hebben deze btw-codes. Sla de offerte op om ze te bewaren.',
  'quoteVat.notStored':
    'Flie bewaart je antwoorden niet. Het tarief volgt de factuur, dus je bevestigt de btw-regeling daar opnieuw.',
  'invoices.creditNotes': 'Creditnota’s voor deze factuur:',
  'invoices.lines': 'Lijnen',
  'invoices.noLines': 'Nog geen lijnen.',
  'invoices.remove': 'Verwijderen',
  'invoices.removeLine': '{line} verwijderen',
  'invoices.creditWhich': 'Te crediteren lijnen van de factuur',
  'invoices.creditedOn': 'gecrediteerd op {number}',
  'invoices.creditLine': 'Deze lijn crediteren',
  'invoices.creditLineFor': '{line} crediteren',
  'invoices.addLine': 'Lijn toevoegen',
  'invoices.lineKind': 'Wat aanrekenen',
  'invoices.kind.labour': 'Goedgekeurde uren',
  'invoices.kind.material': 'Geboekt materiaal',
  'invoices.kind.fixed': 'Vaste prijs',
  'invoices.kind.progress': 'Vordering op het contract',
  'invoices.kind.other': 'Andere lijn',
  'invoices.week': 'Arbeider en week',
  'invoices.unbilled': '{hours} niet aangerekend',
  'invoices.noWeeks': 'Geen goedgekeurde week met nog aan te rekenen uren op dit project.',
  'invoices.hours': 'Aan te rekenen uren',
  'invoices.hoursHint':
    'Bijvoorbeeld 7,5 of 7:30. Leeg rekent alle nog niet aangerekende uren aan.',
  'invoices.booking': 'Materiaal',
  'invoices.noMaterials': 'Geen geboekt materiaal meer aan te rekenen op dit project.',
  'invoices.share': 'Deel van de contractwaarde',
  'invoices.shareHint': 'Een percentage zoals 30% of een bedrag in euro.',
  'invoices.contractLeft':
    'Contractwaarde {total}; tot nu toe gevorderd {claimed}; resterend {left}.',
  'invoices.noContractValue':
    'Dit project heeft nog geen contractwaarde. Vul ze eerst in op de pagina van het project.',
  'invoices.order': 'Aanvaarde werkbon (optioneel)',
  'invoices.noOrder': 'Geen',
  'invoices.signed': 'ondertekend door de klant',
  'invoices.quantity': 'Hoeveelheid',
  'invoices.unit': 'Eenheid',
  'invoices.description': 'Omschrijving',
  'invoices.hourlyRate': 'Uurtarief in euro',
  'invoices.unitPrice': 'Eenheidsprijs in euro',
  'invoices.tax': 'Btw',
  'invoices.add': 'Lijn toevoegen',
  'invoices.customerDetails': 'Klant en voorwaarden',
  'invoices.reference': 'Referentie van de klant (optioneel)',
  'invoices.note': 'Opmerking op de factuur (optioneel)',
  'invoices.saveDetails': 'Bewaren',
  'invoices.taxNeeded': 'Kies een btw-code. Voeg er eerst een toe op de pagina met facturen.',
  'invoices.priceWrong': 'Typ de prijs in euro, bijvoorbeeld 45 of 45,50.',
  'invoices.weekNeeded': 'Kies een arbeider en week.',
  'invoices.hoursWrong': 'Typ de uren als 7,5 of 7:30.',
  'invoices.bookingNeeded': 'Kies het aan te rekenen materiaal.',
  'invoices.descriptionNeeded': 'Typ een omschrijving.',
  'invoices.shareWrong': 'Typ een percentage zoals 30% of een bedrag in euro.',
  'invoices.quantityWrong': 'Typ een hoeveelheid boven nul, met hoogstens drie decimalen.',
  'invoices.labourOf': 'Arbeid, week van {date}',
  'invoices.progressOf': 'Vorderingsstaat: {share}',
  'invoices.confirmIssue':
    'Deze factuur uitreiken? Ze krijgt het volgende nummer en kan niet meer worden gewijzigd; alleen een creditnota corrigeert ze.',
  'invoices.confirmDiscard': 'Dit ontwerp verwijderen? De lijnen worden weer aanrekenbaar.',
  'invoices.issued': 'Uitgereikt. Flie heeft ze naar niemand verstuurd.',
  'invoices.correctsInvoice': 'Corrigeert factuur {number}.',
  'invoices.earlierDocuments': 'Eerdere facturen voor deze opdracht: {numbers}.',
  'invoices.archiveUntil': 'Bewaard in Flie als je facturenarchief tot {date}.',
  'invoices.archiveOff':
    'Flie is niet je facturenarchief (Instellingen → Keuzes van het bedrijf). Bewaar deze factuur ook in je eigen archief.',
  'invoices.from': 'Van',
  'invoices.to': 'Aan',
  'invoices.vatNumber': 'Btw {number}',
  'invoices.issuedOn': 'Uitgereikt op {date}',
  'invoices.notIssued': 'Niet uitgereikt',
  'invoices.dueOn': 'Te betalen tegen {date}',
  'invoices.termDays': 'Betalingstermijn: {days} dagen',
  'invoices.projectIs': 'Project: {project}',
  'invoices.yourReference': 'Uw referentie: {reference}',
  'invoices.net': 'Netto',
  'invoices.totals': 'Totalen',
  'invoices.totalNet': 'Totaal exclusief btw',
  'invoices.totalTax': 'Btw',
  'invoices.totalGross': 'Totaal inclusief btw',
  'invoices.progressSummary': 'Vordering op het contract',
  'invoices.contractValue': 'Contractwaarde',
  'invoices.claimedBefore': 'Gevorderd op eerdere facturen',
  'invoices.claimedNow': 'Gevorderd op deze factuur',
  'invoices.claimedLeft': 'Nog te vorderen',
  'invoices.payTo': 'Gelieve te betalen op {account}.',
  'invoices.unit.hour': 'u',
  'invoices.unit.lump-sum': 'forfait',
  'invoices.kind.quotation': 'Lijn van een aanvaarde offerte',
  'invoices.quotationLine': 'Offertelijn',
  'invoices.noQuotationLines': 'Geen aanvaarde offerte op dit project.',
  'invoices.quotedStatus':
    'Versie {version}: {quoted} geoffreerd aan {price} per eenheid; {billed} aangerekend; {left} over.',
  'invoices.quotedOtherUnit':
    'Een vroegere versie van deze lijn werd in een andere eenheid aangerekend. Die hoeveelheid telt hier niet mee.',
  'invoices.quotedQuantityHint': 'Leeg rekent de hoeveelheid aan die nog niet werd aangerekend.',
  'invoices.billedBothWays':
    'Dit project rekent zowel een deel van de contractwaarde als regels van een offerte aan. Kijk na of hetzelfde werk niet twee keer aangerekend wordt.',
  'invoices.overQuoted':
    'Dit is {over} meer dan geoffreerd. Je kan het toch aanrekenen; kijk na wat je met de klant afsprak.',
  'invoices.quotedAllBilled':
    'De geoffreerde hoeveelheid is aangerekend. Typ een hoeveelheid om meer aan te rekenen.',
  'invoices.billedOfQuoted': '{billed} aangerekend van {quoted} geoffreerd',
  'invoices.billedOverQuoted': '{billed} aangerekend, meer dan de {quoted} geoffreerd',
  'invoices.quotationLineNeeded': 'Kies de offertelijn om aan te rekenen.',
  'invoices.unit.day': 'dagen',
  'invoices.refused.quotation-not-accepted':
    'Alleen een lijn van een aanvaarde offerte kan worden aangerekend.',
  'invoices.refused.stale-quotation':
    'Er werd een nieuwere versie van deze offerte aanvaard. De pagina toont nu haar lijnen.',
  'invoices.refused.already-billed':
    'Dat staat al op een andere factuur die geen creditnota corrigeerde.',
  'invoices.refused.already-credited': 'Die lijn staat al op een creditnota.',
  'invoices.refused.over-cap':
    'Dat is meer dan er nog aan te rekenen is: goedgekeurde uren of de contractwaarde zouden twee keer worden aangerekend.',
  'invoices.refused.week-not-approved':
    'Die week is niet meer goedgekeurd. Keur ze eerst opnieuw goed bij Uren.',
  'invoices.refused.reversed': 'Die boeking werd teruggedraaid, dus er is niets aan te rekenen.',
  'invoices.refused.order-not-accepted': 'Alleen een aanvaarde werkbon kan worden aangerekend.',
  'invoices.refused.no-contract-value': 'Dit project heeft nog geen contractwaarde.',
  'invoices.refused.tax-code-inactive': 'Die btw-code is uitgeschakeld.',
  'invoices.refused.stale-version':
    'Iemand wijzigde dit intussen. De pagina toont nu de laatste versie.',
  'invoices.refused.issued':
    'Deze factuur is uitgereikt en kan niet meer worden gewijzigd. Corrigeer ze met een creditnota.',
  'invoices.refused.no-lines': 'Voeg eerst minstens één lijn toe.',
  'invoices.refused.seller-missing': 'Vul eerst je gegevens in op de pagina met facturen.',
  'invoices.refused.too-many-lines': 'Een factuur bevat hoogstens 200 lijnen.',
  'invoices.refused.mutation-reused':
    'Dit werd al met andere gegevens verstuurd. Laad de pagina opnieuw en probeer het nog eens.',
  'plan.economicUnemploymentLink':
    'Economische werkloosheid: kennisgevingsdagen, grenzen en de kennisgeving om af te drukken',
  'economic.back': 'Planning',
  'economic.title': 'Economische werkloosheid (PC 124)',
  'economic.intro':
    'Voor het stilleggen van het werk om economische redenen: de laatste dag voor de kennisgeving, de grenzen, de maandelijkse mededeling aan de RVA en een kennisgeving om af te drukken. Uitgerekend op dit toestel uit wat je invult; Flie stuurt niets naar de RVA en bewaart er niets van wanneer je de pagina verlaat. Alleen advies, geen juridisch advies: controleer het met je sociaal secretariaat.',
  'economic.planTitle': 'De geplande schorsing',
  'economic.regime': 'Soort schorsing',
  'economic.full': 'Volledige schorsing (helemaal geen werk)',
  'economic.partial': 'Gedeeltelijke arbeid (sommige dagen zonder werk)',
  'economic.start': 'Eerste dag zonder werk',
  'economic.end': 'Laatste dag van de periode',
  'economic.endBeforeStart': 'De laatste dag ligt vóór de eerste dag.',
  'economic.patternTitle': 'Dagen zonder werk',
  'economic.patternWeekdays': 'Elke week dezelfde weekdagen',
  'economic.patternDates': 'Dagen één voor één gekozen',
  'economic.weekdaysOut': 'Weekdagen zonder werk',
  'economic.pickDay': 'Dag zonder werk',
  'economic.addDay': 'Dag toevoegen',
  'economic.removeDay': '{date} verwijderen',
  'economic.remove': 'Verwijderen',
  'economic.form': 'Hoe de werknemers het horen',
  'economic.formPosting':
    'Een aanplakking: alle arbeiders van de onderneming of van één bouwplaats',
  'economic.formLetter': 'Een geschrift aan elke werknemer (per post aan wie afwezig is)',
  'economic.place': 'Adres van de onderneming of bouwplaats op de aanplakking (optioneel)',
  'economic.noticeTitle': 'Kennisgeving aan de werknemers',
  'economic.count.rva-e21': 'Laatste dag voor de kennisgeving, telling van de RVA',
  'economic.count.weekdays': 'Laatste dag voor de kennisgeving, telling maandag tot vrijdag',
  'economic.count.rva-e21Source':
    'Vier werkdagen, de dag van de kennisgeving inbegrepen, zaterdag een werkdag en zondag niet: infoblad E21 van de RVA, richtlijn, geen wet.',
  'economic.count.weekdaysSource':
    'Vier werkdagen van maandag tot vrijdag, de dag van de kennisgeving inbegrepen: de strengere lezing.',
  'economic.passed':
    'De dag voor de kennisgeving is voorbij voor deze eerste dag. Met een kennisgeving vandaag kan de schorsing ten vroegste beginnen op {date}. Niets wordt geweigerd.',
  'economic.countUnknown':
    'Het koninklijk besluit van 30 juli 2010 vraagt een kennisgeving “ten laatste vier werkdagen op voorhand” en geen wettekst zegt welke dagen werkdagen zijn. Flie weet dus niet welke telling geldt, en je onderneming heeft geen eigen telling vastgelegd. Een kennisgeving uiterlijk op {date} voldoet aan beide tellingen.',
  'economic.skipped': 'Vrije dagen niet als werkdag geteld: {days}.',
  'economic.daysOffNote':
    'Feestdagen en de vrije dagen van de onderneming tellen in geen van beide tellingen als werkdag: het infoblad zegt niet hoe ze tellen, en ze weglaten geeft nooit een latere dag.',
  'economic.chooseCount': 'Leg de telling van je onderneming vast bij Keuzes van het bedrijf',
  'economic.partialNotice': 'Laatste dag voor de kennisgeving: {date}',
  'economic.practical': 'In de praktijk de werkdag ervoor: {date}.',
  'economic.partialSource':
    'Minstens zeven kalenderdagen vooraf, de dag van de kennisgeving en de eerste werkloosheidsdag niet inbegrepen (koninklijk besluit van 30 juli 2010, art. 2; infoblad E21).',
  'economic.rvaTitle': 'De voorafgaande mededeling aan de RVA',
  'economic.rvaPrior':
    'Stuur ze op de dag van de kennisgeving zelf (Arbeidsovereenkomstenwet, art. 51, § 1; infoblad E21: binnen dezelfde termijn als de kennisgeving), dus uiterlijk op {date}. Vermeld de begin- en einddatum, de voorziene regeling, de economische redenen en ofwel de naam, voornamen en het INSZ van de arbeiders, ofwel de betrokken afdelingen. Verbind je er ook toe het werk niet uit te besteden (art. 30quinquies). Flie stuurt niets.',
  'economic.council':
    'Deel dezelfde dag de economische redenen mee aan de ondernemingsraad of, zonder ondernemingsraad, aan de vakbondsafvaardiging (Arbeidsovereenkomstenwet, art. 51, § 2bis).',
  'economic.limitsTitle': 'Grenzen',
  'economic.fullDays': 'De periode loopt {days} kalenderdagen.',
  'economic.fullOver':
    'Boven de grens van vier weken vanaf {date} (de 29ste dag). Voor de dagen na de grens is het normale loon verschuldigd.',
  'economic.workingWeek':
    'Vóór een nieuwe periode is een volledige arbeidsweek nodig: zeven opeenvolgende kalenderdagen (infoblad E21). Een nieuwe periode kan ten vroegste beginnen op {date}.',
  'economic.fullSource':
    'Ten hoogste vier weken (koninklijk besluit van 30 juli 2010, art. 3), geteld als 28 kalenderdagen (infoblad E21).',
  'economic.class.light':
    'Minstens drie arbeidsdagen per week of één arbeidsweek op twee: het besluit legt geen maximum op. De RVA vraagt een einddatum, ten hoogste twaalf maanden later (infoblad E21).',
  'economic.class.heavy':
    'Minder dan drie arbeidsdagen per week of minder dan één arbeidsweek op twee: ten hoogste drie maanden.',
  'economic.class.heavy-short':
    'Minder dan één arbeidsweek op twee, met een gewerkte week van minder dan twee arbeidsdagen: ten hoogste vier weken.',
  'economic.class.no-work':
    'Elke gewone werkdag is zonder werk: dat is een volledige schorsing, met haar vier dagen kennisgeving en grens van vier weken.',
  'economic.class.no-days': 'Er valt geen dag zonder werk in de periode.',
  'economic.lastAllowed': 'De regeling mag lopen tot {date}.',
  'economic.partialOver':
    'Boven de grens vanaf {date}. Voor de dagen na de grens is het normale loon verschuldigd.',
  'economic.rvaTwelve':
    'Voorbij de twaalf maanden van de RVA vanaf {date} (infoblad E21, praktijk van de RVA).',
  'economic.partialLimitSource':
    'Koninklijk besluit van 30 juli 2010, art. 4. Flie gaat uit van maandag tot vrijdag als gewone werkdagen.',
  'economic.unknownReturn':
    'Welke afwezigheden gelden als werkhervatting voor de arbeidsweek (koninklijk besluit van 3 mei 1999, genoemd in infoblad E21): hier niet uitgerekend.',
  'economic.unknownHolidays':
    'Feestdagen en sluitingen binnen de periode: infoblad E21 zegt dat andere schorsingen de periode niet verlengen en dat een collectieve sluiting uitdrukkelijk uit de mededeling kan worden gelaten; al het andere is onbekend.',
  'economic.monthlyTitle': 'De maandelijkse mededeling aan de RVA',
  'economic.monthlyIntro':
    'Meld elke kalendermaand de eerste werkelijke dag zonder werk aan de RVA op die dag of de werkdag erna, of op zijn vroegst de vijfde werkdag ervoor (koninklijk besluit van 14 november 2011, art. 1ter, zoals gewijzigd in 2014). Dat hoeft niet als je die maand voor dezelfde werknemer al weerverlet of een technische stoornis meldde (Arbeidsovereenkomstenwet, art. 51, § 3quater). Op de eerste dag zelf versturen is op tijd, welke dagen ook tellen.',
  'economic.monthlyLine': 'Eerste dag {first}; uiterlijk {next}; op zijn vroegst {earliest}.',
  'economic.noDays': 'Geen dag zonder werk in de periode.',
  'economic.monthlySource':
    'Werkdagen zoals infoblad E21 ze voor deze mededeling telt: alle dagen behalve zondagen, feestdagen, vervangende feestdagen en brugdagen, dus zaterdag telt; Flie gebruikt de feestdagen en de rustdagen van de onderneming uit de kalender. De toepassing van de RVA aanvaardt de mededeling vanaf de zevende kalenderdag ervoor (infoblad E21).',
  'economic.itemsTitle': 'Wat de mededeling bevat (art. 1ter)',
  'economic.item1': 'De werkgever: naam, adres en ondernemingsnummer.',
  'economic.item2': 'De werknemer: naam, voornaam en INSZ.',
  'economic.item3': 'De eerste dag zonder werk in die maand.',
  'economic.item4':
    'Het volledige adres van de plaats waar de werknemer die dag normaal zou gewerkt hebben.',
  'economic.itemsNote':
    'Flie vult geen van deze gegevens in en bewaart ze niet; je verstuurt de mededeling zelf of via je sociaal secretariaat.',
  'economic.moreTitle': 'Ook goed om te weten',
  'economic.controlCard':
    'Een werknemer onder PC 124 houdt de elektronische controlekaart eC3.2 bij, verplicht sinds 1 januari 2025 (koninklijk besluit van 25 november 1991, art. 71; besluiten van 9 juli 2024). Inklokken in Flie is niet de controlekaart.',
  'economic.normalWage':
    'Een ontbrekende of laattijdige kennisgeving of mededeling kan zeven dagen normaal loon kosten, daarna een loon begrensd op de loongrens van de werkloosheidsuitkeringen (Arbeidsovereenkomstenwet, art. 51, § 7; koninklijk besluit van 3 mei 1999, art. 1). Flie toont geen bedrag.',
  'economic.peopleTitle': 'De kennisgeving om af te drukken',
  'economic.peopleIntro':
    'De kennisgeving noemt elke werknemer en zijn dagen zonder werk (koninklijk besluit van 30 juli 2010, art. 5; infoblad E21). De namen blijven op deze pagina: afdrukken stuurt niets en Flie bewaart niets. Er komt geen INSZ op.',
  'economic.pickWorker': 'Werknemer toevoegen',
  'economic.pickWorkerNone': 'Kies een werknemer',
  'economic.typeName': 'Of typ een naam en voornaam',
  'economic.addPerson': 'Naam toevoegen',
  'economic.otherDays': 'Dagen voor {name}, als ze verschillen',
  'economic.removePerson': '{name} verwijderen',
  'economic.print': 'Kennisgeving afdrukken',
  'economic.printNote':
    'Je browser drukt de pagina af; bewaar ze als pdf om ze te houden. Het papier is van de onderneming.',
  'economic.printTitle':
    'Kennisgeving van economische werkloosheid, PC 124 (koninklijk besluit van 30 juli 2010, art. 2)',
  'economic.printPeriod': 'Van {from} tot {to}.',
  'economic.printPlace': 'Aangeplakt in: {place}',
  'economic.printName': 'Naam en voornaam',
  'economic.printDays': 'Dagen zonder werk',
  'economic.printDayCount': '{count} dagen: {days}',
  'economic.printFooter': 'Opgemaakt met Flie; controleer het met je sociaal secretariaat.',
  'economic.enterDates':
    'Vul de eerste en de laatste dag in om de kennisgevingsdagen en grenzen te zien.',
  'economic.companyCount':
    'De telling die je onderneming toepast: haar eigen waarde, vastgelegd op {when} door {name}, niet gevalideerd door Flie.',
  'economic.companyCountAdvice':
    'De telling die je onderneming toepast: haar eigen waarde, vastgelegd op {when} door {name} op advies van haar {advice}, niet gevalideerd door Flie.',
  'econDays.title': 'Economische werkloosheid per arbeider (PC 124)',
  'econDays.intro':
    'Plan dagen “geen werk, economische redenen” voor een arbeider of de ploeg van een werf en zie per arbeider de periodes tegenover hun grenzen, de in Flie geplande dagen per dienstjaar en de checklist voor de maandelijkse melding aan de RVA. Alleen advies: niets wordt geweigerd. Arbeiders zien op hun planning alleen “geen werk”. Flie stuurt niets naar de RVA.',
  'econDays.noticeHelper': 'Kennisgevingsdagen en af te drukken kennisgeving',
  'econDays.yearNav': 'Dienstjaar',
  'econDays.previousYear': 'Vorig dienstjaar',
  'econDays.nextYear': 'Volgend dienstjaar',
  'econDays.serviceYear': 'Dienstjaar {from} – {to}',
  'econDays.markTitle': 'Dagen zonder werk plannen',
  'econDays.worker': 'Arbeider',
  'econDays.chooseWorker': 'Kies een arbeider',
  'econDays.from': 'Eerste dag',
  'econDays.to': 'Laatste dag',
  'econDays.weekdays': 'Weekdagen zonder werk',
  'econDays.daysOffSkipped':
    'Feestdagen en al geplande dagen worden overgeslagen. Een dag met een geplande shift wordt geweigerd tot de shift verplaatst is.',
  'econDays.toPlan': 'Te plannen dagen: {count}',
  'econDays.mark': 'Plannen als geen werk, economische redenen',
  'econDays.tooMany': 'Hoogstens {count} dagen tegelijk.',
  'econDays.marked': '{count} dagen gepland.',
  'econDays.markedSome': '{count} dagen gepland, {failed} niet: {reason}',
  'econDays.who': 'Voor wie',
  'econDays.who.worker': 'Eén arbeider',
  'econDays.who.crew': 'De ploeg van een werf',
  'econDays.crew.days': 'Gekozen dagen: {count}',
  'econDays.crew.legend': 'Ploeg van de werf',
  'econDays.crew.none': 'Niemand is op deze dagen aan deze werf toegewezen.',
  'econDays.crew.member': '{name} ({count} dagen te plannen)',
  'econDays.crew.other': 'Niet geregistreerd als arbeider onder PC 124.',
  'econDays.crew.rule':
    'Elke arbeider wordt gepland op de dagen waarop die aan de werf is toegewezen. Wie op een van die dagen een shift of een andere afwezigheid heeft, krijgt er geen enkele en wordt genoemd, zodat u dat eerst kunt oplossen; de anderen worden gepland.',
  'econDays.crew.mark': '{count} arbeiders plannen als geen werk, economische redenen',
  'econDays.crew.tooMany':
    'Hoogstens {count} dagen voor alle arbeiders samen. Kies minder dagen of arbeiders.',
  'econDays.crew.planned': '{days} dagen gepland voor {workers} arbeiders.',
  'econDays.crew.already': '{count} arbeiders hadden deze dagen al.',
  'econDays.crew.leftOut': 'Niet gepland:',
  'econDays.crew.reason.not-on-site': 'op deze dagen niet aan deze werf toegewezen',
  'econDays.crew.reason.worker-inactive': 'niet meer actief',
  'econDays.crew.reason.overlapping-shift': 'heeft een shift die eerst verplaatst moet worden',
  'econDays.crew.reason.worker-absent': 'is al afwezig',
  'econDays.removed': 'Dag verwijderd.',
  'econDays.removeDay': '{date} verwijderen voor {name}',
  'econDays.countsTitle': 'Tellingen per arbeider',
  'econDays.countLabel':
    'Dagen gepland in Flie, niet de dagen waarvoor Constructiv een vergoeding betaalde. Constructiv telt per werkgever, in een zesdagenweek; Flie rekent om van vijf naar zes dagen. De overeenkomst zegt niet hoe je afrondt.',
  'econDays.statutoryOnly':
    'Hier tellen alleen de wettelijke feestdagen als vrije dagen; de bedrijfskalender is voor beheerders.',
  'econDays.leftOut':
    '{count} werknemers die het bedrijf niet als arbeiders onder PC 124 registreert, zijn weggelaten.',
  'econDays.ifManual':
    'Als deze werknemer een arbeider onder PC 124 is: het bedrijf heeft niet geregistreerd of dat zo is, of zijn paritair comité voor arbeiders.',
  'econDays.yearCount': '{days} economische dagen gepland in Flie in het dienstjaar {from} – {to}.',
  'econDays.band.within': 'Binnen de 24 dagen (overeenkomst 199120/CO/124).',
  'econDays.band.above-24':
    'Boven 24 dagen in de zesdagenweek (meer dan 20 geplande dagen): Constructiv vordert de vergoedingen boven dag 24 terug van de werkgever, en ook de wettelijke vergoeding van €2 per dag voor de eerste 24 dagen. Voor wie geen geldige legitimatiekaart heeft, gaat het om die €2 voor alle weerverlet- en economische dagen, tot dag 60 (overeenkomst 199120/CO/124, art. 12, 14 en 15).',
  'econDays.band.from-36':
    'Vanaf dag 36 in de zesdagenweek (30 geplande dagen): plus €15 per dag (overeenkomst 199120/CO/124).',
  'econDays.band.from-45':
    'Vanaf dag 45 in de zesdagenweek (38 geplande dagen): plus €30 per dag, tot dag 60 (overeenkomst 199120/CO/124).',
  'econDays.band.above-60':
    'Boven 60 dagen in de zesdagenweek (meer dan 50 geplande dagen): wat na dag 60 geldt, is hier niet uitgewerkt.',
  'econDays.periodLine':
    '{first} – {last}: {count} dagen in {weeks} opeenvolgende weken, {days} kalenderdagen',
  'econDays.period.full':
    'Volledige schorsing: hoogstens vier weken, geteld als 28 kalenderdagen (koninklijk besluit van 30 juli 2010, art. 3; infoblad E21).',
  'econDays.dayList': 'Geplande dagen ({count})',
  'econDays.none': 'Geen economische dagen gepland in dit dienstjaar.',
  'econDays.rvaTitle': 'Maandelijkse melding aan de RVA: checklist',
  'econDays.rvaIntro':
    'Per arbeider en maand wat Flie heeft voor de vier gegevens van art. 1ter (koninklijk besluit van 14 november 2011). U stuurt de melding zelf of via uw sociaal secretariaat; Flie stuurt niets en weet niet of ze ontvangen is.',
  'econDays.rvaMonth': '{name}, {month}',
  'econDays.notInFlie': 'niet in Flie',
  'econDays.rvaWorker': 'De arbeider: {name}.',
  'econDays.inszAdminsOnly':
    'Rijksregisternummer (INSZ): alleen beheerders zien of het geregistreerd is.',
  'econDays.inszMissing': 'Rijksregisternummer (INSZ): niet geregistreerd in Flie.',
  'econDays.inszRecorded':
    'Rijksregisternummer (INSZ): geregistreerd, eindigt op …{last4}; Flie toont het nooit volledig.',
  'econDays.rvaFirstDay':
    'Eerste dag zonder werk die maand: {first}; stuur ze die dag of uiterlijk {next} (telling van infoblad E21).',
  'econDays.noSite': 'geen werf toegewezen die dag in Flie; typ het adres in de toepassing.',
  'econDays.rvaNumber': 'Uniek mededelingsnummer van de RVA, getypt door het kantoor: {number}.',
  'econDays.rvaNumberMissing': 'Uniek mededelingsnummer van de RVA: niet getypt.',
  'econDays.rvaFieldsUnknown':
    'De eigen velden van de RVA-toepassing: onbekend. Flie kent ze niet en vult er geen in.',
  'econDays.noticesTitle': 'Kennisgevingen zoals het kantoor ze vermeldt',
  'econDays.noticesIntro':
    'Wat het kantoor vermeldt: de soort, de periode, de vorm, de arbeiders, de dag waarop het zegt de kennisgeving te hebben gedaan en het nummer van de RVA. Flie beweert nooit dat een kennisgeving gedaan of een melding ontvangen is. Beheerders registreren ze.',
  'econDays.noNotices': 'Geen kennisgeving geregistreerd in dit dienstjaar.',
  'econDays.form.posting-site': 'Aanplakking op een werf',
  'econDays.form.posting-company': 'Aanplakking voor het bedrijf',
  'econDays.form.letter': 'Brief per arbeider',
  'econDays.noticeDateStated': 'Kennisgeving gedaan op {date}, volgens het kantoor.',
  'econDays.noticeDateMissing': 'Dag van kennisgeving niet vermeld.',
  'econDays.rvaStated': 'RVA-nummer {number} van {date}, zoals getypt.',
  'econDays.correct': 'Verbeteren',
  'econDays.removeNotice': 'Verwijderen',
  'econDays.recordTitle': 'Een kennisgeving registreren',
  'econDays.correctTitle': 'De kennisgeving verbeteren',
  'econDays.form': 'Vorm',
  'econDays.site': 'Werf',
  'econDays.chooseSite': 'Kies een werf',
  'econDays.noticeWorkers': 'Betrokken arbeiders',
  'econDays.noticeDate': 'Dag van de kennisgeving (volgens het kantoor)',
  'econDays.rvaNumberField': 'Uniek mededelingsnummer van de RVA',
  'econDays.rvaDateField': 'Datum van het RVA-nummer',
  'econDays.statedOnly': 'Typ wat het kantoor vermeldt. Flie controleert het niet bij de RVA.',
  'econDays.saveNotice': 'Kennisgeving registreren',
  'econDays.saveCorrection': 'Verbetering opslaan',
  'econDays.cancel': 'Annuleren',
  'econDays.noticeSaved': 'Kennisgeving opgeslagen.',
  'econDays.noticeRemoved': 'Kennisgeving verwijderd.',
  'choices.groundPlans.title': 'Grondwerken zonder leidingplannen',
  'choices.groundPlans.question':
    'Moet de controle vóór de start melden dat er in Vlaanderen grondwerken gepland zijn zonder plannen die als ontvangen geregistreerd zijn?',
  'choices.groundPlans.on': 'Ja: toon het als advies',
  'choices.groundPlans.off': 'Nee: laat het weg uit de controle',
  'choices.groundPlans.law':
    'In Vlaanderen mogen grondwerken pas starten nadat de KLIP-plannen ontvangen zijn (KLIP-decreet, art. 11, § 2). De melding weglaten verandert niets aan die plicht. Niet gevalideerd door een specialist.',
  'choices.limosaSeen.title': 'Limosa-ontvangstbewijs gezien',
  'choices.limosaSeen.question':
    'Wil je voor elke werknemer die naar België gedetacheerd is de dag registreren waarop je het Limosa-ontvangstbewijs zag?',
  'choices.limosaSeen.on': 'Ja: registreer de dag in het dossier',
  'choices.limosaSeen.off': 'Nee: registreer niets',
  'choices.limosaSeen.recorded': 'Wat er geregistreerd wordt',
  'choices.limosaSeen.what':
    'Eén dag per gedetacheerde werknemer, nooit het ontvangstbewijs of het nummer ervan. Beheerders vullen die in het dossier in. Een ingevulde dag haalt de Limosa-vraag weg uit het dossier, de controle vóór de start en de papieren van de werf, ook voor de werfleider van die werf. De dag staat in de gegevensexport van de werknemer. Kies je later Nee, dan worden de dagen verborgen, niet verwijderd.',
  'choices.limosaSeen.law':
    'Een werknemer die naar België gedetacheerd is, moet het Limosa-ontvangstbewijs tonen vóór de start; kan dat niet, dan meldt het bedrijf waarvoor die werkt zelf de identiteitsgegevens (programmawet (I) van 27 december 2006, art. 141). De dag registreren verandert niets aan die plicht en Flie stuurt niets naar een overheid. Niet gevalideerd door een specialist.',
  'choices.chainCheck.title': 'Vlaamse onderaannemers: verklaring en documenten',
  'choices.chainCheck.question':
    'Moet de controle vóór de start een rechtstreekse onderaannemer in Vlaanderen noemen als er geen dag is ingevuld voor de verklaring of de documenten?',
  'choices.chainCheck.on': 'Ja: toon het als open vraag',
  'choices.chainCheck.off': 'Nee: laat het weg uit de controle',
  'choices.chainCheck.shown': 'Wat er getoond wordt',
  'choices.chainCheck.what':
    'Op een dag met gepland werk op een Vlaamse werf zien beheerders elk bedrijf dat je rechtstreeks op dat project inschakelde en waarvan het contract die dag loopt. De documenten worden alleen genoemd als een aangifte van werken nodig lijkt. Werfleiders en werknemers zien dit niet, en er wordt niets nieuws geregistreerd.',
  'choices.chainCheck.law':
    'Wie in Vlaanderen een aannemer of onderaannemer inschakelt, heeft diens schriftelijke verklaring nodig dat die niemand tewerkstelt die illegaal verblijft, en vraagt bij bouwwerken onder de aangifte van werken ook documenten over werknemers van buiten de EU (wet van 30 april 1999, Vlaams art. 12/4, § 1; besluit van de Vlaamse Regering van 7 december 2018, art. 79/1 tot 79/3). De melding weglaten verandert daar niets aan. Niet gevalideerd door een specialist.',
  'choices.weatherAbsences.title': 'Weer: niet moeten komen of niet kunnen beginnen',
  'choices.weatherAbsences.question':
    'Wilt u registreren wie door het weer een hele dag niet werkte?',
  'choices.weatherAbsences.on': 'Ja: registreer het op de weerpagina van de werf',
  'choices.weatherAbsences.off': 'Nee: registreer alleen werk dat begonnen was en stilviel',
  'choices.weatherAbsences.what':
    'Per werknemer en dag: de werf, het soort weer, de geplande uren, en of de werknemer niet moest komen of aankwam en niet kon beginnen. Nooit een reden over de persoon. De werfleider van de werf en beheerders registreren en zien het, en beheerders zien het in de maandlijst; het gaat niet naar het loonbestand. De dagen staan in de gegevensexport van de werknemer en worden samen met de planning verwijderd. Kiest u later Nee, dan worden de dagen verborgen, niet verwijderd.',
  'choices.weatherAbsences.law':
    'Het verschil kan tellen voor het dagloon en voor tijdelijke werkloosheid (wet van 3 juli 1978, art. 27 en 50; koninklijk besluit van 16 december 1981, art. 1bis). Flie beslist over geen van beide en stuurt niets naar de RVA. Niet gevalideerd door een specialist.',
  'choices.asbestosCheck.title': 'Asbest: vragen voor elk werk',
  'choices.asbestosCheck.question': 'Moeten werkbonnen vragen wat er bekend is over asbest?',
  'choices.asbestosCheck.on': 'Ja: vraag het, en laat de ploeg verdacht materiaal registreren',
  'choices.asbestosCheck.off': 'Nee: niet vragen',
  'choices.asbestosCheck.what':
    'Een pagina per werkbon met wat uw kantoor weet, een vraag en een melding aan de klant om te kopiëren of af te drukken, en verdacht materiaal dat de ploeg vindt, met foto’s. De controle ‘Klaar om te starten’ toont werkbonnen zonder antwoord. Een offerte voor een project met een Vlaamse werf toont twee verboden voor asbestdaken en -gevels. Uitzetten verwijdert niets.',
  'choices.asbestosCheck.law':
    'Codex over het welzijn op het werk, art. VI.3-10; Vlaams Materialendecreet, art. 33/1 en 33/2. Flie beoordeelt geen materiaal, verstuurt niets en legt geen werk stil. Niet gevalideerd door een specialist.',
  'choices.wasteRegister.title': 'Afvalafvoer per werf',
  'choices.wasteRegister.question':
    'Wilt u uw afvalafvoer en de ontvangstbewijzen in Flie bewaren?',
  'choices.wasteRegister.on': 'Ja: registreer ze op de pagina van elke werf',
  'choices.wasteRegister.off': 'Nee: bewaar ze elders',
  'choices.wasteRegister.what':
    'Per container of bestelwagen: de dag, het afval, het gewicht, wie het meenam, waar het heen ging, welk document er is en een foto ervan. Geen werknemer wordt genoemd. De werfleider van de werf en beheerders registreren en zien de lijnen; werknemers niet. Lijnen volgen de termijn die u koos voor beëindigde gegevens en blijven minstens vijf jaar bewaard. Kiest u later Nee, dan worden de lijnen verborgen, niet verwijderd.',
  'choices.wasteRegister.law':
    'Vlaanderen vraagt een afvalproducent een afvalstoffenregister en ontvangstbewijzen van wat werd afgegeven (VLAREMA, art. 7.2.1.1; Materialendecreet, art. 25); Brussel en Wallonië hebben eigen regels. Flie wijst op wat leeg is, maakt geen officieel formulier en verstuurt niets. Niet gevalideerd door een specialist.',
  'safety.kind.diisocyanate-training': 'Opleiding diisocyanaten (PU-schuim, lijm, coating)',
  'safety.level': 'Niveau op het attest',
  'safety.level.none': 'Niet geregistreerd',
  'safety.level.general': 'Algemene opleiding',
  'safety.level.intermediate': 'Middelbare opleiding',
  'safety.level.advanced': 'Gevorderde opleiding',
  'safety.fiveYears':
    'Deze opleiding wordt minstens om de vijf jaar herhaald, dus Flie vult de laatste dag van vijf jaar in. Pas die aan als het attest iets anders zegt. Welk niveau een taak vraagt, is voor uw preventieadviseur. Flie’s lezing van de regel, niet nagekeken door een specialist.',
  'safety.firstAidYear':
    'Hulpverleners volgen elk jaar een bijscholing, of om de twee jaar als uw risicoanalyse en uw preventiedienst dat toelaten (Codex welzijn op het werk, art. I.5-9). Vul de dag in waarop de volgende nodig is.',
  'safety.basicSafetyWhere':
    'Op werven waar een veiligheidscoördinator verplicht is, betekent basisveiligheid een VCA-diploma of een gelijkwaardige opleiding bij een door Constructiv erkend centrum. Elders kan minstens acht uur opleiding in het bedrijf volstaan (cao van 12 mei 2022 van paritair comité 124, art. 4 en 5; vrijstellingen in art. 6).',
  'safety.mayCount':
    'Voor u de opleiding van acht uur plant: heeft deze werknemer een geldig VCA-attest, vijf jaar ervaring in de bouw in de laatste tien jaar, of een vergelijkbare opleiding uit een ander EU-land? Dat kan in de plaats tellen (cao PC 124, art. 6 en 7). Vink dan de vrijstelling aan en bewaar het bewijs.',
  'ready.code.diisocyanate-training':
    '{products} op {site} bevat diisocyanaten en er is geen geldige opleiding diisocyanaten geregistreerd. Wie ermee werkt of toezicht houdt op dat werk, heeft de opleiding nodig: kijk het na voor het werk of geef de taak aan iemand die opgeleid is. Flie’s lezing van de regel, niet nagekeken door een specialist.',
  'ready.code.diisocyanates-unknown':
    'niemand registreerde of {products} diisocyanaten bevat. Kijk op het etiket of het veiligheidsinformatieblad en registreer het antwoord.',
  'inspection.item.product-sheet': 'Veiligheidsinformatieblad',
  'products.title': 'Gevaarlijke producten',
  'products.hint':
    'De producten die uw bedrijf gebruikt en die een veiligheidsinformatieblad hebben. Op de pagina van een werf geeft u aan welke daar gebruikt worden; de werfleider kan de bladen dan openen.',
  'products.add': 'Product toevoegen',
  'products.editing': '{name} wijzigen',
  'products.name': 'Naam van het product',
  'products.supplier': 'Leverancier (optioneel)',
  'products.diisocyanates': 'Bevat diisocyanaten',
  'products.diisocyanates.yes': 'Ja, dat staat op het etiket of blad',
  'products.diisocyanates.no': 'Nee',
  'products.diisocyanates.unknown': 'Nog niet bekend',
  'products.diisocyanatesHint':
    'Vaak in PU-schuim, tweecomponentenlijm en coatings. Lees het op het etiket of in rubriek 3 van het blad; Flie leidt niets af uit de naam. De opleidingsregel geldt vanaf 0,1 gewichtsprocent (REACH, bijlage XVII, punt 74).',
  'products.url': 'Link naar het blad van de leverancier (optioneel)',
  'products.dated': 'Datum op het blad (optioneel)',
  'products.language': 'Taal van het blad',
  'products.language.nl': 'Nederlands',
  'products.language.fr': 'Frans',
  'products.language.de': 'Duits',
  'products.language.en': 'Engels',
  'products.language.other': 'Andere taal',
  'products.notRecorded': 'Niet geregistreerd',
  'products.save': 'Product toevoegen',
  'products.saved': 'Product opgeslagen.',
  'products.list': 'Uw producten',
  'products.none': 'Nog geen product geregistreerd.',
  'products.badge': 'Diisocyanaten',
  'products.file': 'Blad downloaden (pdf)',
  'products.fileOf': 'Veiligheidsinformatieblad van {name} downloaden (pdf)',
  'products.link': 'Blad bij de leverancier',
  'products.linkOf':
    'Veiligheidsinformatieblad van {name} bij de leverancier, in een nieuw tabblad',
  'products.sheetDated': 'Van {date}',
  'products.addFile': 'Blad toevoegen als pdf (hoogstens 5 MB)',
  'products.replaceFile': 'Pdf vervangen',
  'products.fileFor': 'Pdf van het veiligheidsinformatieblad van {name}',
  'products.fileSaved': 'Veiligheidsinformatieblad opgeslagen.',
  'products.change': 'Wijzigen',
  'products.changeOne': '{name} wijzigen',
  'products.remove': 'Verwijderen',
  'products.removeOne': '{name} verwijderen',
  'products.confirmRemove': '{name} met het blad verwijderen, ook van de werven die het gebruiken?',
  'products.removed': 'Product verwijderd.',
  'products.note.noSheet': 'Geen veiligheidsinformatieblad geregistreerd.',
  'products.note.unknown':
    'Kijk op het etiket of het diisocyanaten bevat en registreer het antwoord.',
  'products.note.training':
    'Wie ermee werkt of toezicht houdt op dat werk, heeft een opleiding diisocyanaten nodig, geregistreerd in het Dossier.',
  'products.unchecked':
    'Flie controleert geen blad en geeft geen veiligheidsadvies. Wat het over de opleiding zegt, is zijn eigen lezing van de regel, niet nagekeken door een specialist.',
  'products.refused.https':
    'Gebruik een link die met https:// begint, zonder gebruikersnaam of wachtwoord.',
  'products.refused.future': 'De datum op het blad kan niet na vandaag liggen.',
  'products.refused.size': 'Het bestand is leeg of groter dan 5 MB.',
  'products.refused.type': 'Dit bestand is geen pdf.',
  'products.refused.budget':
    'De opslaglimiet voor foto’s en bestanden is bereikt. Een beheerder kan ze wijzigen bij Instellingen.',
  'products.refused.noStorage':
    'Deze installatie heeft geen bestandsopslag. Registreer in de plaats een link naar het blad.',
  'products.refused.demo': 'In de demo kunnen geen bestanden worden toegevoegd.',
  'products.refused.tooMany': 'De lijst is vol. Verwijder producten die u niet meer gebruikt.',
  'products.refused.stale':
    'Iemand heeft dit product intussen gewijzigd. Open het opnieuw en probeer nog eens.',
  'siteProducts.title': 'Gevaarlijke producten hier',
  'siteProducts.hint':
    'De producten die op deze werf gebruikt worden, met hun veiligheidsinformatiebladen.',
  'siteProducts.none':
    'Geen gevaarlijk product geregistreerd voor deze werf. Dat betekent niet dat er geen is.',
  'siteProducts.toList': 'Uw lijst van gevaarlijke producten',
  'siteProducts.add': 'Product aan deze werf toevoegen',
  'siteProducts.nothingToAdd':
    'Elk product op uw lijst staat hier al. Voeg eerst een nieuw product toe aan de lijst.',
  'siteProducts.product': 'Product',
  'siteProducts.order': 'Gebruikt voor',
  'siteProducts.wholeSite': 'De hele werf',
  'siteProducts.delivery': 'Aangekomen met levering (optioneel)',
  'siteProducts.save': 'Aan deze werf toevoegen',
  'siteProducts.saved': 'Product aan deze werf toegevoegd.',
  'siteProducts.remove': 'Weghalen',
  'siteProducts.removeOne': '{name} van deze werf weghalen',
  'siteProducts.confirmRemove':
    '{name} van deze werf weghalen? Het product en het blad blijven op uw lijst.',
  'siteProducts.removed': 'Product van deze werf weggehaald.',
  'siteProducts.forOrder': 'Voor {title}',
  'siteProducts.orderDone': 'Voor {title}, dat aanvaard is',
  'siteProducts.delivered': 'Geleverd op {date}',
  'siteProducts.archived': 'Deze werf is gearchiveerd, dus er komt niets bij.',
  'siteProducts.tooMany': 'Deze werf heeft al het hoogste aantal producten.',
  'mySheets.title': 'Veiligheidsinformatiebladen voor vandaag',
  'mySheets.none': 'Geen blad geregistreerd: vraag het aan je werfleider voor je het gebruikt.',
  'waste.title': 'Afvalafvoer',
  'waste.hint':
    'Eén lijn per container of bestelwagen. Laat leeg wat u niet weet; het ontvangstbewijs kan later volgen.',
  'waste.missingReceipts': 'Lijnen zonder geregistreerd ontvangstbewijs: {count}.',
  'waste.openInvoices': 'Afvalfacturen van deze werf die bij geen lijn horen:',
  'waste.noReceipt': 'Ontvangstbewijs niet geregistreerd',
  'waste.empty': 'Leeg in het register: {fields}.',
  'waste.name': '{stream}, {date}',
  'waste.none': 'Geen afvoer geregistreerd voor deze werf.',
  'waste.add': 'Afvoer registreren',
  'waste.editing': 'Deze afvoer wijzigen',
  'waste.save': 'Afvoer registreren',
  'waste.saved': 'Afvoer opgeslagen.',
  'waste.change': 'Wijzigen',
  'waste.changeOne': '{name} wijzigen',
  'waste.remove': 'Verwijderen',
  'waste.removeOne': '{name} verwijderen',
  'waste.confirmRemove': '{name} met de foto verwijderen?',
  'waste.removed': 'Afvoer verwijderd.',
  'waste.photo': 'Foto van het ontvangstbewijs',
  'waste.photoOf': 'Foto van het ontvangstbewijs van {name}, in een nieuw tabblad',
  'waste.addPhoto': 'Foto van het ontvangstbewijs toevoegen',
  'waste.replacePhoto': 'Foto vervangen',
  'waste.photoFor': 'Foto van het ontvangstbewijs voor {name}',
  'waste.photoSaved': 'Foto opgeslagen.',
  'waste.keptAt': 'Bewaard: {place}',
  'waste.kilograms': 'Gewicht in kilogram',
  'waste.carrier': 'Wie voerde het af',
  'waste.carrier.collector': 'Een inzamelaar',
  'waste.carrier.own': 'Eigen vervoer',
  'waste.notRecorded': 'Niet geregistreerd',
  'waste.noNames': 'Typ geen naam van een chauffeur of werknemer.',
  'waste.group.what': 'Wat vertrok',
  'waste.group.collector': 'Inzamelaar',
  'waste.group.destination': 'Waar het heen ging',
  'waste.group.paper': 'Ontvangstbewijs',
  'waste.field.removedOn': 'Dag van vertrek',
  'waste.field.stream': 'Soort afval',
  'waste.field.description': 'Omschrijving',
  'waste.field.wasteCode': 'Afvalcode van 6 cijfers, zoals op het document',
  'waste.field.transportMode': 'Wijze van vervoer',
  'waste.field.processing': 'Wat ermee gebeurt',
  'waste.field.documentKind': 'Ontvangen document',
  'waste.field.documentNumber': 'Nummer op het document',
  'waste.field.paperPlace': 'Waar het document bewaard wordt',
  'waste.field.collectorRole': 'De inzamelaar treedt op als',
  'waste.field.collectorName': 'Naam van de inzamelaar',
  'waste.field.collectorAddress': 'Adres van de inzamelaar',
  'waste.field.collectorNumber': 'Ondernemingsnummer van de inzamelaar',
  'waste.field.destinationName': 'Naam van het containerpark of de verwerker',
  'waste.field.destinationAddress': 'Adres van de bestemming',
  'waste.field.destinationNumber': 'Ondernemingsnummer van de bestemming',
  'waste.stream.rubble': 'Steenpuin',
  'waste.stream.wood': 'Hout',
  'waste.stream.metal': 'Metaal',
  'waste.stream.plasterboard': 'Gipsplaten',
  'waste.stream.cellular-concrete': 'Cellenbeton',
  'waste.stream.roofing': 'Bitumineuze dakbedekking',
  'waste.stream.insulation': 'Isolatie',
  'waste.stream.plastic': 'Kunststof',
  'waste.stream.paper': 'Papier en karton',
  'waste.stream.glass': 'Glas',
  'waste.stream.green': 'Groenafval',
  'waste.stream.hazardous': 'Gevaarlijk afval',
  'waste.stream.asbestos': 'Asbest',
  'waste.stream.mixed': 'Gemengd afval',
  'waste.stream.other': 'Ander afval',
  'waste.transportMode.road': 'Weg',
  'waste.transportMode.rail': 'Spoor',
  'waste.transportMode.water': 'Water',
  'waste.processing.landfill': 'Storten',
  'waste.processing.energy-recovery': 'Verbranden met energieterugwinning',
  'waste.processing.incineration': 'Verbranden zonder energieterugwinning',
  'waste.processing.reuse': 'Hergebruik',
  'waste.processing.composting': 'Composteren',
  'waste.processing.recycling': 'Recycleren',
  'waste.processing.sorting': 'Sorteren',
  'waste.processing.storage': 'Opslag',
  'waste.processing.drying': 'Drogen',
  'waste.processing.other': 'Andere',
  'waste.documentKind.receipt': 'Ontvangstbewijs',
  'waste.documentKind.identification-form': 'Identificatieformulier',
  'waste.documentKind.traceability-document': 'Traceerbaarheidsdocument',
  'waste.documentKind.other': 'Ander document',
  'waste.collectorRole.collector': 'Inzamelaar',
  'waste.collectorRole.dealer': 'Handelaar',
  'waste.collectorRole.broker': 'Makelaar',
  'waste.note.brussels-own':
    'Meer dan 500 kg met eigen vervoer in Brussel: bewaar het traceerbaarheidsdocument. Flie’s lezing van Brudalex, art. 1.5, niet nagekeken door een specialist.',
  'waste.note.flemish-2027':
    'Vanaf 1 januari 2027 moet u in Vlaanderen ook glaswol, rotswol en bitumineus dakbedekkings- of afdichtingsmateriaal apart sorteren (VLAREMA, art. 4.3.2, 30° tot 32°).',
  'waste.invoice': 'Factuur voor dit afval',
  'waste.invoices': 'Afvalfacturen van deze werf',
  'waste.invoicesHint':
    'Duid een ontvangen factuur aan als factuur voor het afval van deze werf. Flie toont ze hier tot een lijn ze vermeldt.',
  'waste.link': 'Ontvangen factuur',
  'waste.linkButton': 'Aanduiden als afvalfactuur',
  'waste.linked': 'Factuur aan deze werf gekoppeld.',
  'waste.unlink': 'Loskoppelen',
  'waste.unlinkOne': '{invoice} loskoppelen',
  'waste.unlinked': 'Factuur losgekoppeld.',
  'waste.register': 'Register downloaden',
  'waste.registerHint':
    'Een rekenblad met de kolommen van het Vlaamse afvalstoffenregister. Wat leeg is, vermeldt “Niet geregistreerd”. Vraag uw adviseur of dit volstaat voor uw gewest.',
  'waste.from': 'Van',
  'waste.to': 'Tot en met',
  'waste.download': 'Downloaden ({count})',
  'waste.column.site': 'Werf',
  'waste.column.document': 'Document',
  'waste.column.removedOn': 'datum',
  'waste.column.transportMode': 'wijze van vervoer',
  'waste.column.kilograms': 'hoeveelheid (ton)',
  'waste.column.stream': 'aard van het afval',
  'waste.column.wasteCode': 'afvalcode',
  'waste.column.description': 'omschrijving',
  'waste.column.processing': 'wijze van verwerking',
  'waste.column.collectorRole': 'hoedanigheid van de inzamelaar',
  'waste.column.collectorName': 'naam van de inzamelaar',
  'waste.column.collectorAddress': 'adres van de inzamelaar',
  'waste.column.collectorNumber': 'ondernemingsnummer van de inzamelaar',
  'waste.column.destinationName': 'naam van de bestemming',
  'waste.column.destinationAddress': 'adres van de bestemming',
  'waste.column.destinationNumber': 'ondernemingsnummer van de bestemming',
  'waste.refused.off':
    'Uw bedrijf houdt geen afvalafvoer bij in Flie. Een beheerder kan dat wijzigen bij Bedrijfskeuzes.',
  'waste.refused.archived': 'Deze werf is gearchiveerd, dus er komt geen lijn bij.',
  'waste.refused.tooMany': 'Deze werf heeft het hoogste aantal lijnen bereikt.',
  'waste.refused.future': 'De dag van vertrek kan niet na vandaag liggen.',
  'waste.refused.code': 'Een afvalcode heeft zes cijfers, bijvoorbeeld 17 01 07.',
  'waste.refused.weight': 'Typ het gewicht in hele kilogrammen.',
  'waste.refused.document': 'Kies op welk document het nummer staat.',
  'waste.refused.stale':
    'Iemand heeft deze lijn intussen gewijzigd. Open ze opnieuw en probeer nog eens.',
  'waste.refused.photo': 'Deze foto is niet bruikbaar. Neem ze opnieuw of kies een JPEG of PNG.',
  'waste.refused.noStorage':
    'Deze installatie heeft geen fotoopslag. Registreer waar het document bewaard wordt.',
  'waste.refused.demo': 'In de demo kunnen geen foto’s worden toegevoegd.',
  'choices.economic.title': 'Economische werkloosheid: welke dagen tellen voor de kennisgeving',
  'choices.economic.question':
    'Welke telling van de vier werkdagen past je onderneming toe op de kennisgeving van een volledige schorsing?',
  'choices.economic.unknown': 'Niet vastgelegd: beide tellingen tonen',
  'choices.economic.rva-e21': 'Maandag tot zaterdag, zoals infoblad E21 van de RVA telt',
  'choices.economic.weekdays': 'Maandag tot vrijdag',
  'choices.economic.advice': 'Op advies van (optioneel)',
  'choices.economic.advice.none': 'Niet opgegeven',
  'choices.economic.advice.social-secretariat': 'sociaal secretariaat',
  'choices.economic.advice.accountant': 'boekhouder',
  'choices.economic.advice.lawyer': 'advocaat',
  'choices.economic.advice.other': 'andere adviseur',
  'choices.economic.own':
    'Flie toont dit als de eigen, niet gevalideerde waarde van je onderneming, naast de andere telling. Ze verandert alleen het advies op de pagina economische werkloosheid, weigert niets en wordt nergens heen gestuurd.',
  'choices.economic.law':
    'Het koninklijk besluit van 30 juli 2010, art. 2, vraagt een kennisgeving “ten laatste vier werkdagen op voorhand” en zegt niet welke dagen werkdagen zijn. Infoblad E21 van de RVA telt zaterdag wel en zondag niet; dat is een richtlijn, geen wet. Een schorsing vanaf maandag 11 januari 2027 geeft woensdag 6 januari volgens E21 en dinsdag 5 januari van maandag tot vrijdag.',
  'choices.economic.who': 'Je sociaal secretariaat, boekhouder of advocaat.',
  'choices.economic.link': 'De pagina economische werkloosheid openen',
  'choices.weather.title': 'Weerstilstand: staat uw werk op de lijst van 1981?',
  'choices.weather.question':
    'Staat de normale activiteit van uw bedrijf op de lijst van het koninklijk besluit van 16 december 1981?',
  'choices.weather.unknown': 'Nog niet bekend',
  'choices.weather.yes': 'Ja, ze staat op de lijst',
  'choices.weather.no': 'Nee, ze staat niet op de lijst',
  'choices.weather.law':
    'Het besluit gaat over arbeiders die door slecht weer moeten stoppen nadat ze begonnen zijn. Op de lijst staan bijvoorbeeld grondwerken, funderingen, wegen, metsel- en betonwerk, afbraak, steigerbouw en dakwerken. Schilderen, tegelwerk, pleisterwerk en schrijnwerk staan er niet op. Bij “Nee” laat Flie de verloren uren uit het loonbestand.',
  'choices.weather.who': 'Uw sociaal secretariaat.',
  'choices.workerScreens.energyPhoto':
    'Op werven met energiebewijs vraagt een werkbon om isolatie te fotograferen voor ze bedekt wordt',
  'choices.maintenance.title': 'Ketels en koeling in onderhoud',
  'choices.maintenance.question':
    'Volgt het bedrijf het onderhoud van ketels, warmtepompen en koeling van klanten op in Flie?',
  'choices.maintenance.off': 'Nee: het kantoor volgt het elders op',
  'choices.maintenance.on': 'Ja: beheerders noteren toestellen en beurten in Flie',
  'choices.maintenance.what':
    'Wat op het kenplaatje staat, waar het toestel staat, en per beurt de dag, het werk, de technicus met zijn of haar certificaatnummer, en waar het attest bewaard wordt. Geen kopie van een attest. Uitschakelen verbergt het register en verwijdert niets.',
  'choices.maintenance.law':
    'Voor Vlaanderen toont Flie de termijnen voor centrale stooktoestellen (besluit van 8 december 2006) en de dertig dagen om een beurt te melden. Voor koeling toont het de lekcontroles van Verordening (EU) 2024/573. De ketelregels van Brussel en Wallonië staan niet in Flie. Een specialist heeft dit niet nagekeken.',
  'choices.maintenance.link': 'Register openen',
  'choices.energy.title': 'Bewijs voor de EPB-aangifte',
  'choices.energy.question':
    'Verzamelt het bedrijf in Flie wat zijn ploegen gebruikten dat telt voor de EPB-aangifte?',
  'choices.energy.off': 'Nee: het kantoor verzamelt het elders',
  'choices.energy.on': 'Ja: beheerders houden per project een lijst bij',
  'choices.energy.what':
    'Per project: de onderdelen, een product en dikte, en links naar leveringen, geboekt materiaal, werkfoto’s en offerteregels die Flie al heeft. Uitschakelen verbergt de lijsten en verwijdert niets.',
  'choices.energy.law':
    'In Vlaanderen geven aannemers de verslaggever op eerste verzoek de gegevens van wat echt gebruikt is (Energiedecreet, art. 11.1.11). In Wallonië geeft de aannemer de EPB-verantwoordelijke de nodige documenten en gegevens (decreet van 28 november 2013, art. 20). De bewaarde Brusselse tekst noemt de aannemer niet. Een specialist heeft dit niet nagekeken.',
  'choices.energy.link': 'Projecten & werven openen',
  'maintenance.title': 'Ketels en koeling in onderhoud',
  'maintenance.hint':
    'Toestellen die het bedrijf voor klanten onderhoudt, met de gedane beurten en de dagen die uit de regels in Flie volgen. Dit is advies: het zegt niet dat een toestel veilig of in orde is, en Flie meldt niets aan het gewest.',
  'maintenance.off':
    'Het bedrijf volgt het onderhoud niet op in Flie. Een beheerder kan het inschakelen.',
  'maintenance.back': 'Alle toestellen',
  'maintenance.todo': 'Te doen',
  'maintenance.todo.none': 'Niets te doen voor de genoteerde toestellen.',
  'maintenance.task.service': 'Volledige onderhoudsbeurt',
  'maintenance.task.report': 'De beurt melden aan het gewest',
  'maintenance.task.leak-check': 'Lekcontrole',
  'maintenance.task.recheck': 'Opnieuw controleren na een lekherstelling',
  'maintenance.task.unknown': 'Volgende dag niet bekend',
  'maintenance.by': 'uiterlijk op {date}',
  'maintenance.passed': 'Dag voorbij',
  'maintenance.list': 'Toestellen',
  'maintenance.none': 'Geen toestel genoteerd.',
  'maintenance.ended': 'Niet meer in onderhoud sinds {date}',
  'maintenance.add': 'Een toestel toevoegen',
  'maintenance.edit': 'Deze gegevens wijzigen',
  'maintenance.save': 'Opslaan',
  'maintenance.saved': 'Opgeslagen.',
  'maintenance.emptyHint': 'Laat leeg wat je niet weet. Flie zegt dan dat een dag niet bekend is.',
  'maintenance.kind': 'Soort',
  'maintenance.kind.boiler': 'Centrale verwarmingsketel',
  'maintenance.kind.heat-pump': 'Warmtepomp',
  'maintenance.kind.air-conditioner': 'Airconditioning',
  'maintenance.kind.refrigeration': 'Koelinstallatie',
  'maintenance.label': 'Naam',
  'maintenance.labelHint': 'Bijvoorbeeld het merk en de ruimte. Geen naam van een persoon.',
  'maintenance.site': 'Werf',
  'maintenance.chooseSite': 'Kies een werf',
  'maintenance.siteHint':
    'Het adres van de klant is een werf onder Projecten & werven; het gewest bepaalt welke ketelregels gelden.',
  'maintenance.identifier': 'Serienummer',
  'maintenance.buildYear': 'Bouwjaar',
  'maintenance.fuel': 'Brandstof',
  'maintenance.fuel.gas': 'Gas',
  'maintenance.fuel.liquid': 'Stookolie of andere vloeistof',
  'maintenance.fuel.solid': 'Hout, pellets of andere vaste brandstof',
  'maintenance.power': 'Nominaal vermogen (kW)',
  'maintenance.refrigerant': 'Koelmiddel',
  'maintenance.gasGroup': 'Soort koelmiddel',
  'maintenance.gasGroup.hfc': 'HFK (bijlage I), zoals R-32, R-410A of R-134a',
  'maintenance.gasGroup.hfo': 'HFO (bijlage II, deel 1), zoals R-1234yf of R-1234ze',
  'maintenance.gasGroup.blend': 'Mengsel met beide, zoals R-448A, R-449A of R-454B',
  'maintenance.gasGroup.none': 'Geen van beide, zoals propaan (R-290) of CO₂ (R-744)',
  'maintenance.charge': 'Vulling (kg)',
  'maintenance.co2e': 'CO₂-equivalent op het kenplaatje (ton)',
  'maintenance.sealed': 'Geëtiketteerd als hermetisch gesloten',
  'maintenance.residential': 'In een woongebouw',
  'maintenance.leakDetection': 'Met een lekkagedetectiesysteem',
  'maintenance.endedOn': 'Niet meer in onderhoud sinds (optioneel)',
  'maintenance.unknown': 'Niet bekend',
  'maintenance.yes': 'Ja',
  'maintenance.no': 'Nee',
  'maintenance.number': 'Typ een getal, zoals 24,5.',
  'maintenance.facts': 'Het toestel',
  'maintenance.next': 'Wat uit de regels volgt',
  'maintenance.service.no-rule':
    'Flie heeft geen regel voor ketels op deze werf: het telt alleen dagen als het gewest van de werf als Vlaanderen of Brussel genoteerd is. Ontbreekt het gewest, noteer het dan bij de werf.',
  'maintenance.service.brussels':
    'Brussel vraagt minstens om de twee jaar een periodieke controle van gasketels en gaswaterverwarmers, en elk jaar bij stookolie of vaste brandstof, ongeacht het vermogen (besluit van 21 juni 2018, art. 2.2.1). Ook een controle als een gaswaterverwarmer geplaatst of vervangen wordt en na elk werk aan het verbrandingsdeel. Een gas- of stookolieketel die geplaatst of vervangen wordt, heeft ook een EPB-oplevering nodig binnen een maand na de ingebruikname (art. 2.1.1). Het attest gaat binnen 30 dagen naar Leefmilieu Brussel. De eigenaar laat de controle doen, of de huurder als het schriftelijke huurcontract niets anders zegt. Flie telt een volledige onderhoudsbeurt als periodieke controle en een eerste keuring als EPB-oplevering: noteer ze alleen zo als er een attest is. Gelezen in de versie van november 2024; latere wijzigingen zijn niet nagekeken.',
  'maintenance.service.unknown':
    'De termijn hangt af van de brandstof, en in Vlaanderen ook van het vermogen. Wat hier beslist, is niet genoteerd.',
  'maintenance.service.no-interval':
    'Het Vlaamse besluit noemt geen termijn voor gas of vloeibare brandstof onder 20 kW. De handleiding van de fabrikant misschien wel.',
  'maintenance.service.no-visit':
    'Om de {months} maanden een volledige onderhoudsbeurt. Er is geen beurt of eerste keuring genoteerd, dus is de volgende dag niet bekend.',
  'maintenance.service.due':
    'Om de {months} maanden een volledige onderhoudsbeurt: de volgende op {due}, ten laatste op {latest}. Een latere dag binnen die drie maanden verschuift de volgende niet.',
  'maintenance.service.dueBrussels':
    'Om de {months} maanden een periodieke controle: de volgende uiterlijk op {due}. Brussel geeft geen extra maanden.',
  'maintenance.service.fromInspection':
    'Geteld vanaf de eerste keuring, want er is geen volledige beurt genoteerd.',
  'maintenance.service.source':
    'Vlaams besluit van 8 december 2006, art. 8 en 15. De klant moet het laten doen; de termijn hangt af van wat hier genoteerd is.',
  'maintenance.leak.unknown':
    'Of en hoe vaak lekcontroles nodig zijn, valt niet te zeggen: de soort koelmiddel, het CO₂-equivalent of de vulling, de afdichting of het gebouw is niet genoteerd, of de aandelen van een mengsel beslissen.',
  'maintenance.leak.none':
    'Met wat genoteerd is, vraagt Verordening (EU) 2024/573 geen periodieke lekcontrole.',
  'maintenance.leak.due': 'Om de {months} maanden een lekcontrole: de volgende uiterlijk op {due}.',
  'maintenance.leak.no-visit':
    'Om de {months} maanden een lekcontrole. Er is geen controle of installatie genoteerd, dus is de volgende dag niet bekend.',
  'maintenance.leak.recheck':
    'Er is een lek hersteld: gecertificeerd personeel controleert opnieuw uiterlijk op {date}, en niet voor 24 draaiuren.',
  'maintenance.leak.flanders':
    'Vlaanderen vraagt meer (VLAREM II, art. 5.16.3.3 en 6.8.1.2) vanaf 5 ton CO₂-equivalent gefluoreerd gas, of 10 ton als het toestel het etiket hermetisch afgesloten draagt. Maatregelen om een lek te vinden en te dichten binnen 14 dagen; niet bijvullen vóór de herstelling en een lekcontrole; een nieuwe controle binnen een maand, maar niet op de dag van de herstelling. Lekverlies hoogstens 5% per kalenderjaar. Meer dan 10% twee jaar na elkaar: buiten bedrijf binnen 12 maanden, en binnen 14 dagen schriftelijk melden aan de afdeling milieuhandhaving. Het koeltechnisch bedrijf waarschuwt de eigenaar schriftelijk als het verlies te hoog is (VLAREL, art. 53/7). Airco boven 70 kW: om de vijf jaar een keuring. Deze Vlaamse teksten verwijzen nog naar de vroegere EU-verordening 517/2014.',
  'maintenance.leak.brussels':
    'Brussel vraagt meer (besluit van 29 november 2018) vanaf 5 ton CO₂-equivalent gefluoreerd gas, vanaf 3 kg koelmiddel van veiligheidsgroep A2L, A2, B2L, B2, A3 of B3, zoals R-32, propaan of ammoniak, of met meer dan 10 kW compressorvermogen op één circuit. Elke maand een visuele controle, en elk jaar een lekcontrole en onderhoud (art. 5). Herstel een lek zo snel mogelijk, bij HFK’s binnen 14 dagen; controleer meteen na de herstelling en bij HFK’s nog eens binnen een maand, maar niet op de dag van de herstelling (art. 6). HFK-verlies hoogstens 5% per kalenderjaar. Meer dan 10% twee jaar na elkaar: buiten dienst en ontmanteld binnen 12 maanden, tenzij Leefmilieu Brussel een afwijking geeft (art. 4). De vergunning kan meer opleggen. Een nieuwe warmtepomp in een verwarmingssysteem heeft ook een EPB-oplevering nodig binnen een maand na de ingebruikname (besluit van 21 juni 2018, art. 2.1.1). Airco boven 12 kW heeft minstens om de 15 jaar een EPB-diagnose nodig, boven 100 kW om de 5 jaar (art. 3.1.1). Dit zijn de drempels van 2018; latere wijzigingen zijn niet nagekeken.',
  'maintenance.leak.wallonia':
    'Wallonië kan meer vragen dan deze EU-verordening. Flie heeft de Waalse regels voor koeling niet: vraag het aan de Waalse administratie.',
  'maintenance.leak.source':
    'Verordening (EU) 2024/573, art. 4 en 5. Registers worden minstens vijf jaar bewaard (art. 7).',
  'maintenance.loss.year':
    'Relatief lekverlies in {year}: {percent} ({added} bijgevuld op een vulling van {charge}).',
  'maintenance.loss.atLeast':
    'Relatief lekverlies in {year}: minstens {percent} ({added} bijgevuld op een vulling van {charge}). Bij een bijvulling ontbreekt de hoeveelheid.',
  'maintenance.loss.noCharge':
    'Er is bijgevuld in {year}, maar het lekverlies is niet te berekenen: de vulling van het toestel is niet genoteerd.',
  'maintenance.loss.perhaps':
    'Meer dan 5% in {years}. Of die grens hier geldt, hangt af van het soort koelmiddel, het CO₂-equivalent of de afdichting, en dat is niet genoteerd of niet zeker.',
  'maintenance.loss.over5':
    'Meer dan 5% in {years}, het hoogste verlies per kalenderjaar. Het koeltechnisch bedrijf laat dat de eigenaar of beheerder schriftelijk weten en stelt maatregelen voor.',
  'maintenance.loss.over5Brussels': 'Meer dan 5% in {years}, het hoogste verlies per kalenderjaar.',
  'maintenance.loss.twice':
    'Meer dan 10% in {years}, twee kalenderjaren na elkaar: de eigenaar neemt de installatie buiten bedrijf binnen 12 maanden na de vaststelling, en meldt het binnen 14 dagen schriftelijk aan de afdeling milieuhandhaving. Die afdeling kan op gemotiveerde aanvraag een afwijking toestaan.',
  'maintenance.loss.twiceBrussels':
    'Meer dan 10% in {years}, twee kalenderjaren na elkaar: de installatie gaat binnen 12 maanden buiten dienst en wordt ontmanteld, tenzij Leefmilieu Brussel een afwijking geeft. De 12 maanden lopen vanaf de bijvulling die in het tweede jaar boven 10% uitkwam.',
  'maintenance.loss.over100':
    'Meer dan 100% verlies in {years} bij een vulling boven 30 kg: ook dat meldt de eigenaar binnen 14 dagen schriftelijk aan de afdeling milieuhandhaving.',
  'maintenance.loss.source':
    'Alle bijvullingen van het kalenderjaar gedeeld door de nominale vulling (VLAREM II, art. 1.1.2; gids van Leefmilieu Brussel van 6 maart 2025). Telt alleen wat in Flie genoteerd is. Koelmiddel dat voor een herstelling is afgetapt en teruggezet, is geen lek: tel het niet mee. Heeft het toestel meer kringen, reken dan per kring.',
  'maintenance.plan': 'Een werkbon plannen',
  'maintenance.plan.title': '{task}: {name}',
  'maintenance.planned': 'Werkbon gemaakt voor {date}.',
  'maintenance.openSite': 'Werf openen',
  'maintenance.visits': 'Beurten',
  'maintenance.visits.none': 'Geen beurt genoteerd.',
  'maintenance.visit.add': 'Een beurt noteren',
  'maintenance.visit.save': 'Beurt noteren',
  'maintenance.visit.saved': 'Beurt genoteerd.',
  'maintenance.visit.kind': 'Wat er gedaan is',
  'maintenance.visit.kind.first-inspection': 'Keuring voor de eerste ingebruikname',
  'maintenance.visit.kind.full-service': 'Volledige onderhoudsbeurt',
  'maintenance.visit.kind.partial-service': 'Gedeeltelijk onderhoud of herstelling',
  'maintenance.visit.kind.installed': 'Geïnstalleerd of eerste vulling',
  'maintenance.visit.kind.leak-check': 'Lekcontrole',
  'maintenance.visit.kind.leak-repair': 'Lek hersteld',
  'maintenance.visit.kind.refrigerant-added': 'Koelmiddel bijgevuld',
  'maintenance.visit.kind.refrigerant-recovered': 'Koelmiddel teruggewonnen',
  'maintenance.visit.kind.taken-out': 'Buiten dienst gesteld',
  'maintenance.visit.doneOn': 'Gedaan op',
  'maintenance.visit.worker': 'Technicus',
  'maintenance.visit.workerNumber': 'Erkennings- of certificaatnummer van de technicus',
  'maintenance.visit.companyNumber': 'Erkennings- of certificaatnummer van het bedrijf',
  'maintenance.visit.reference': 'Waar het attest of verslag bewaard wordt',
  'maintenance.visit.quantity': 'Hoeveelheid (kg)',
  'maintenance.visit.reason': 'Reden',
  'maintenance.visit.gasOrigin': 'Herkomst van het koelmiddel',
  'maintenance.visit.gasOrigin.new': 'Nieuw',
  'maintenance.visit.gasOrigin.recycled': 'Gerecycleerd',
  'maintenance.visit.gasOrigin.reclaimed': 'Geregenereerd',
  'maintenance.visit.gasSource':
    'Naam, adres en certificaatnummer van wie het recycleerde of regenereerde',
  'maintenance.visit.findings': 'Wat er gecontroleerd, vastgesteld of gedaan is',
  'maintenance.visit.parts': 'Gebruikte onderdelen',
  'maintenance.visit.reportBy':
    'Wie deze beurt deed, meldt ze uiterlijk op {date} aan het Vlaams Energie- en Klimaatagentschap, in de webtoepassing daarvan. Flie verstuurt ze niet.',
  'maintenance.visit.reportByBrussels':
    'Bezorg het attest van deze beurt uiterlijk op {date} aan Leefmilieu Brussel: via EPB-Desk, of per e-mail bij vaste brandstof. Flie verstuurt het niet.',
  'maintenance.visit.markReported': 'Vandaag gemeld',
  'maintenance.visit.reported': 'Genoteerd als gemeld op {date}',
  'maintenance.visit.undoReported': 'Toch niet gemeld',
  'maintenance.visit.copy': 'Kopie voor de eigenaar afdrukken',
  'maintenance.visit.copyMissing': 'Niet genoteerd voor de kopie van de eigenaar: {fields}.',
  'maintenance.remove': 'Verwijderen',
  'maintenance.removeVisit': '{name}, {date} verwijderen',
  'maintenance.confirmRemoveVisit':
    'Deze beurt verwijderen? Doe dit alleen voor een regel die per vergissing genoteerd is.',
  'maintenance.removeAppliance': 'Dit toestel verwijderen',
  'maintenance.confirmRemove':
    '{name} en de beurten verwijderen? Doe dit alleen voor een toestel dat per vergissing genoteerd is; vul anders in sinds wanneer je het niet meer onderhoudt. Koelmiddelgegevens worden minstens vijf jaar bewaard.',
  'maintenance.gone': 'Dit toestel staat niet in het register.',
  'maintenance.copy.title': 'Kopie voor de eigenaar of beheerder van de installatie',
  'maintenance.copy.company': 'Bedrijf',
  'maintenance.copy.missing': 'Niet genoteerd: met de hand invullen',
  'maintenance.copy.loss': 'Relatief lekverlies dit kalenderjaar, tot en met deze beurt',
  'maintenance.copy.note':
    'Gemaakt met wat het bedrijf noteerde. Het relatief lekverlies telt alleen de bijvullingen die in Flie staan, en rekent met de genoteerde vulling.',
  'maintenance.error.future': 'Kies vandaag of een eerdere dag.',
  'maintenance.error.kind':
    'Een toestel met beurten blijft een ketel, of blijft koeling. Verwijder eerst de beurten.',
  'maintenance.error.full': 'Deze lijst is vol. Verwijder regels die je niet meer nodig hebt.',
  'energy.title': 'Bewijs voor de EPB-aangifte',
  'energy.open': 'Bewijs voor de EPB-aangifte',
  'energy.back': 'Projecten & werven',
  'energy.intro':
    'Wat je ploegen echt gebruikten op dit project, verzameld tijdens het werk, voor de bouwheer of de verslaggever. Flie berekent geen energieprestatie, en deze lijst bewijst niet dat aan een eis voldaan is.',
  'energy.off': 'Het bedrijf verzamelt geen EPB-bewijs in Flie. Een beheerder kan het inschakelen.',
  'energy.start': 'Er is een EPB-verslaggever betrokken',
  'energy.startHint':
    'Begin de lijst als de bouwheer zegt dat er een aangifte volgt. Flie beslist niet of er een nodig is.',
  'energy.parts': 'Wat je ploegen doen op dit project',
  'energy.part.insulation': 'Isolatie',
  'energy.part.glazing': 'Ramen en beglazing',
  'energy.part.heating': 'Verwarming',
  'energy.part.hot-water': 'Sanitair warm water',
  'energy.part.ventilation': 'Ventilatie',
  'energy.part.sun-shading': 'Zonwering',
  'energy.part.solar-water-heater': 'Zonneboiler',
  'energy.part.solar-panels': 'Zonnepanelen',
  'energy.part.lighting': 'Verlichting',
  'energy.product': 'Product: merk en type',
  'energy.thickness': 'Dikte (mm)',
  'energy.evidence': 'Waaruit het blijkt',
  'energy.evidenceNone': 'Nog niets gelinkt',
  'energy.linkFor': 'Een gegeven linken aan {part}',
  'energy.choose': 'Kies…',
  'energy.noRecords':
    'Flie heeft voor dit project nog geen levering, geboekt materiaal, werkfoto of aanvaarde offerteregel.',
  'energy.unlink': 'Loskoppelen',
  'energy.unlinkOne': '{name} loskoppelen',
  'energy.gone': 'Een gelinkt gegeven dat Flie niet meer heeft',
  'energy.kind.delivery': 'Leveringen',
  'energy.kind.material': 'Geboekt materiaal',
  'energy.kind.photo': 'Werkfoto’s',
  'energy.kind.quotation': 'Aanvaarde offerteregels',
  'energy.one.delivery': 'Geleverd',
  'energy.one.material': 'Geboekt',
  'energy.one.photo': 'Foto',
  'energy.one.quotation': 'Geoffreerd, geen bewijs van gebruik',
  'energy.askedOn': 'Gevraagd op (optioneel)',
  'energy.givenOn': 'Bezorgd op (optioneel)',
  'energy.save': 'Opslaan',
  'energy.saved': 'Opgeslagen.',
  'energy.unsaved': 'Sla je wijzigingen op voor je afdrukt.',
  'energy.stale':
    'Iemand wijzigde deze lijst intussen. Ze is opnieuw gelezen; doe je wijziging nog eens.',
  'energy.remove': 'De lijst verwijderen',
  'energy.confirmRemove':
    'Deze lijst verwijderen? De gelinkte leveringen, materialen, foto’s en offertes blijven waar ze zijn.',
  'energy.removed': 'Lijst verwijderd.',
  'energy.print': 'Afdrukken of opslaan als pdf',
  'energy.preview': 'Voor de verslaggever',
  'energy.sheetTitle': 'Wat gebruikt is op {project}',
  'energy.sheetMade': 'Opgemaakt door {company} op {date}',
  'energy.notRecorded': 'niet genoteerd',
  'energy.noProduct': 'Product niet genoteerd',
  'energy.sheetNote':
    'Dit blad geeft weer wat het bedrijf noteerde. Het berekent geen energieprestatie en bewijst niet dat aan een eis voldaan is. De technische fiches die hier staan, zijn bestanden in Flie; stuur ze apart mee.',
  'energy.photoAlt': 'Foto van {name}, {date}',
  'energy.siteHint':
    'Wat het kantoor voor het hele project bijhoudt over wat echt gebruikt is. Is er nog niets gelinkt, neem dan bij de werkbon een foto van het product en het etiket zolang het zichtbaar is, en laat het aan het kantoor weten. Deze lijst bewijst niet dat aan een eis is voldaan.',
  'energy.siteNone': 'Het kantoor houdt voor het project van deze werf geen lijst bij.',
  'energy.photoTip':
    'Tip: fotografeer isolatie en het etiket voor ze bedekt wordt. Geen regel in Flie vraagt het, maar nadien ziet niemand het nog.',
  'energy.workerPhoto': 'Dekt dit werk isolatie af? Fotografeer ze eerst, met het etiket.',
  'sickPay.title': 'Terugbetaling gewaarborgd loon: laatste dag om het attest te sturen',
  'sickPay.intro':
    'Een klein bouwbedrijf (PC 124, minder dan 20 werknemers volgens de RSZ) kan 94,81% van het gewaarborgd maandloon van een zieke arbeider terugkrijgen, als het attest op tijd bij de patronale vereveningsdienst is.',
  'sickPay.notKept':
    'Niets van wat u hier typt, wordt verstuurd of bewaard. Het is weg zodra u de pagina verlaat.',
  'sickPay.tooLarge':
    'Uw bedrijf registreerde 20 of meer werknemers als belangrijkheidscode bij de RSZ. De overeenkomst geldt dan niet, dus voor deze terugbetaling hoeft u geen attest te sturen.',
  'sickPay.sizeUnknown':
    'De terugbetaling bestaat alleen voor bedrijven met minder dan 20 werknemers volgens hun belangrijkheidscode bij de RSZ. Die van u is niet geregistreerd: vraag ze na bij uw sociaal secretariaat.',
  'sickPay.settings': 'Registreer uw grootteklasse en vereveningsdienst bij Bedrijfskeuzes',
  'sickPay.absence': 'De afwezigheid',
  'sickPay.first': 'Eerste dag van de ziekte',
  'sickPay.case': 'Wat hebt u?',
  'sickPay.case.certificate': 'Een medisch attest',
  'sickPay.case.specialist': 'Een attest van een ziekenhuisarts of een specialist',
  'sickPay.case.one-day': 'Eén dag, zonder attest',
  'sickPay.when': 'Wanneer versturen',
  'sickPay.safe': 'Verstuur het uiterlijk op {date}. Die dag is veilig.',
  'sickPay.latest':
    'In de ruimste lezing van de overeenkomst is de laatste dag {date}. Reken daar niet op.',
  'sickPay.passed': 'Weekenddagen en feestdagen ertussen: {days}.',
  'sickPay.whyDays':
    'De overeenkomst zegt niet of de eerste dag of een zaterdag als werkdag telt. De veilige dag telt beide; de laatste dag geen van beide. Zondagen en feestdagen tellen hier nooit. De eigen vrije dagen van uw bedrijf tellen wel.',
  'sickPay.whyMonth':
    'Met zo’n attest is de termijn één maand vanaf de eerste dag. De veilige dag is de dag voor de maand om is.',
  'sickPay.oneDayNote':
    'Sinds 1 januari 2026 heeft een werknemer twee keer per kalenderjaar geen attest nodig voor de eerste ziektedag (wet van 3 juli 1978, art. 31). Een bedrijf dat op 1 januari minder dan 50 werknemers had, kan daarvan afwijken in een cao of het arbeidsreglement. Wie ziek wordt tijdens zijn jaarlijkse vakantie, heeft altijd een attest nodig (art. 31/2). Wordt iemand binnen acht weken na de vorige ziekte weer ziek, dan is het gewaarborgd loon niet opnieuw verschuldigd, behalve voor wat van de 14 dagen overblijft of als een attest een andere ziekte of een ander ongeval bewijst (art. 52, § 2). De overeenkomst spreekt nog van drie meldingen per jaar, en of afwezigheden van één dag nog worden terugbetaald, zou in april 2024 worden bekeken. Vraag beide na bij uw dienst.',
  'sickPay.sizeBefore':
    'Uw grootteklasse is geregistreerd vanaf {date}, na deze eerste dag. De klasse op de eerste ziektedag telt.',
  'sickPay.safeOver':
    'De veilige dag is voorbij. Verstuur het vandaag en vraag uw dienst of het nog op tijd is.',
  'sickPay.latestOver':
    'Beide dagen zijn voorbij. Bel uw dienst: alleen die kan zeggen of ze het attest nog aanvaardt.',
  'sickPay.calendar': 'Zet de veilige dag in mijn agenda (.ics)',
  'sickPay.calendarNote': 'Het agendabestand noemt niemand en vermeldt geen ziekte.',
  'sickPay.calendarSummary': 'Document naar de vereveningsdienst sturen',
  'sickPay.calendarText':
    'Herinnering gemaakt met Flie. Verstuur het vandaag en bewaar de bevestiging.',
  'sickPay.noticeTitle': 'De melding voor één dag zonder attest',
  'sickPay.noticeIntro':
    'De melding gebeurt schriftelijk. Kopieer de tekst en vul zelf het rijksregisternummer van de werknemer in: Flie vraagt er niet om. Uw dienst kan een eigen formulier hebben.',
  'sickPay.name': 'Naam van de werknemer',
  'sickPay.time': 'De hoeveelste keer dit kalenderjaar',
  'sickPay.time.first': 'Eerste keer',
  'sickPay.time.second': 'Tweede keer',
  'sickPay.text': 'Tekst om te kopiëren',
  'sickPay.noticeText':
    'Melding van een ziekteperiode van één dag, zonder medisch attest\n(cao van 20 april 2023, 179607/CO/124, art. 6, § 4)\n\nWerkgever: {company}\nWerknemer: {name}\nRijksregisternummer: …\nZiektedag: {date}\nDit kalenderjaar: {time}',
  'sickPay.copy': 'Kopieer de tekst',
  'sickPay.copied': 'Gekopieerd. Flie bewaart geen kopie.',
  'sickPay.copyFailed': 'Kopiëren lukte niet. Selecteer de tekst en kopieer die zelf.',
  'sickPay.where': 'Waarheen en wat u nakijkt',
  'sickPay.office': 'Uw vereveningsdienst: {office}',
  'sickPay.officeUnknown':
    'Uw vereveningsdienst is niet geregistreerd. Werkgevers die er geen kozen, kunnen aansluiten bij de eigen dienst van Constructiv.',
  'sickPay.officeLink': 'Open de pagina van de dienst',
  'sickPay.sender.unknown':
    'Wie het attest verstuurt, is niet geregistreerd. Meestal doet het bedrijf dat zelf, niet het sociaal secretariaat.',
  'sickPay.sender.company': 'Uw bedrijf verstuurt het attest zelf.',
  'sickPay.sender.secretariat':
    'Uw sociaal secretariaat verstuurt het: geef het attest meteen door.',
  'sickPay.checks': 'Kijk zelf na',
  'sickPay.check.joined': 'Het bedrijf was al vóór deze ziekte aangesloten bij de dienst.',
  'sickPay.check.contributions':
    'De bijdragen voor de RSZ en Constructiv zijn betaald en er zijn geen sociale schulden op de dag van de terugbetaling.',
  'sickPay.check.unaltered':
    'Op het attest is niets gewijzigd of geschrapt. Is dat wel zo, vraag dan een duplicaat.',
  'sickPay.check.extensions':
    'Elke verlenging of herval heeft een eigen attest, en ook dat is verstuurd.',
  'sickPay.check.confirmed': 'U kreeg een bevestiging van de dienst en bewaart die.',
  'sickPay.june':
    'Van dienst veranderen? Zeg op ten laatste op 30 juni. De verandering gaat in op 1 januari.',
  'sickPay.source':
    'Cao van 20 april 2023 (179607/CO/124), algemeen verbindend verklaard bij koninklijk besluit van 21 juli 2023. Alleen advies: Flie verstuurt niets en zegt niet dat u recht hebt op een terugbetaling. Niet gevalideerd door een specialist.',
  'choices.sickPay.title': 'Terugbetaling gewaarborgd loon (PC 124)',
  'choices.sickPay.question': 'Wat is de belangrijkheidscode van uw bedrijf bij de RSZ?',
  'choices.sickPay.size.unknown': 'Niet bekend',
  'choices.sickPay.size.below-20': 'Minder dan 20 werknemers',
  'choices.sickPay.size.20-or-more': '20 of meer werknemers',
  'choices.sickPay.sizeOn': 'Klasse bekend vanaf',
  'choices.sickPay.office': 'Patronale vereveningsdienst',
  'choices.sickPay.url': 'Webpagina van de dienst',
  'choices.sickPay.urlHint': 'Begint met https://. Dit wordt een link op de pagina.',
  'choices.sickPay.sender': 'Wie verstuurt de attesten?',
  'choices.sickPay.sender.unknown': 'Niet geregistreerd',
  'choices.sickPay.sender.company': 'Wij versturen ze zelf',
  'choices.sickPay.sender.social-secretariat': 'Ons sociaal secretariaat',
  'choices.sickPay.law':
    'De terugbetaling bestaat voor bedrijven van PC 124 met minder dan 20 werknemers volgens de belangrijkheidscode van de RSZ op de eerste ziektedag, die vooraf aangesloten zijn bij een vereveningsdienst (cao 179607/CO/124, art. 1 en 4). Deze gegevens gaan alleen over uw bedrijf. Flie bewaart niets over een zieke werknemer.',
  'choices.sickPay.who': 'Uw sociaal secretariaat voor de grootteklasse, en uw vereveningsdienst.',
  'choices.sickPay.link': 'Open de pagina met de laatste dag om te versturen',
  'choices.partTime.title': 'Deeltijdse werknemers: bericht en afwijkingen',
  'choices.partTime.question': 'Wilt u deeltijdse werkroosters opvolgen in Flie?',
  'choices.partTime.on': 'Ja: registreer wie deeltijds werkt en toon berichtdagen en afwijkingen',
  'choices.partTime.off': 'Nee',
  'choices.partTime.days': 'Werkdagen vooraf voor een variabel werkrooster',
  'choices.partTime.daysHint':
    'Neem het aantal over uit uw arbeidsreglement. De wet zegt zeven; een algemeen verbindend verklaarde cao kan tot drie gaan.',
  'choices.partTime.agreement': 'Cao die de zeven dagen verkort (nummer)',
  'choices.partTime.short':
    'Voor minder dan zeven dagen is een algemeen verbindend verklaarde cao nodig. Vul het nummer in, of vraag het uw sociaal secretariaat.',
  'choices.partTime.app':
    'Noemt uw arbeidsreglement Flie als de manier waarop werknemers hun rooster krijgen?',
  'choices.partTime.app.unknown': 'Niet bekend',
  'choices.partTime.app.yes': 'Ja',
  'choices.partTime.app.no': 'Nee: wij geven een gedateerd bericht op papier',
  'choices.partTime.what':
    'Per tewerkstelling: deeltijds met een vast of variabel rooster, de wekelijkse uren en de referteperiode. Alleen beheerders registreren en zien het. Het staat in de gegevensexport van de werknemer en wordt samen met de tewerkstelling verwijderd. Kiest u later Nee, dan wordt het verborgen, niet verwijderd.',
  'choices.partTime.law':
    'Een variabel werkrooster wordt minstens zeven werkdagen vooraf schriftelijk meegedeeld (wet van 8 april 1965, art. 6, § 1, 1°), en afwijkingen op een deeltijds rooster worden opgetekend (programmawet van 22 december 1989, art. 160 tot 164). Flie geeft alleen advies en weigert geen planning. Niet gevalideerd door een specialist.',
  'choices.partTime.link': 'Open de pagina Deeltijds',
  'choices.teamWork.title': 'Ploegverband op de werf (vrijstelling bedrijfsvoorheffing)',
  'choices.teamWork.question': 'Wilt u in Flie bevestigen wie op de werf in ploegverband werkte?',
  'choices.teamWork.on': 'Ja: bevestig ploegen en maak de maandlijst',
  'choices.teamWork.off': 'Nee',
  'choices.teamWork.what':
    'Per werf en dag: wie samenwerkte, aan welke taak, hoeveel uur, of iemand student of leerling is, wie het bevestigde en wanneer. Geen loon en geen belasting. Alleen beheerders registreren en zien het. Het staat in de gegevensexport van de werknemer en wordt samen met de goedgekeurde uren van die week verwijderd. Kiest u later Nee, dan wordt het verborgen, niet verwijderd.',
  'choices.teamWork.law':
    'Een werkgever met ploegen van minstens twee personen op de werf mag een deel van de bedrijfsvoorheffing behouden, en houdt een lijst bij per maand en werknemer (WIB 1992, art. 275/5, § 5; koninklijk besluit, bijlage IIIter, V/3). Gelijktijdig op de werf zijn bewijst geen ploegverband (hof van beroep Antwerpen, 6 mei 2025). Flie maakt een ontwerp, beslist niets en berekent geen bedrag. Niet gevalideerd door een specialist.',
  'choices.teamWork.who': 'Uw loonsecretariaat en uw boekhouder.',
  'choices.teamWork.link': 'Open de pagina Ploegverband op de werf',
  'partTime.back': 'Uren',
  'partTime.title': 'Deeltijdse werknemers',
  'partTime.intro':
    'Wat het contract zegt, of een variabel rooster op tijd gepubliceerd is, en waar de geregistreerde uren van de planning afwijken.',
  'partTime.off': 'Uw bedrijf volgt deeltijdse roosters niet op in Flie.',
  'partTime.settings': 'Wijzig dit bij Keuzes van het bedrijf',
  'partTime.terms': 'Wie deeltijds werkt',
  'partTime.termsHint':
    'Neem dit over uit de arbeidsovereenkomst. Zonder dit verschijnt er niets voor de werknemer.',
  'partTime.nobody': 'In deze periode staat niemand als deeltijds genoteerd.',
  'partTime.clear': 'Verwijderen',
  'partTime.clearOne': 'Verwijder het deeltijdse contract van {name}',
  'partTime.worker': 'Werknemer',
  'partTime.choose': 'Kies een werknemer',
  'partTime.schedule': 'Rooster in het contract',
  'partTime.schedule.fixed': 'Vast rooster',
  'partTime.schedule.variable': 'Variabel rooster',
  'partTime.hours': 'Uren per week',
  'partTime.hoursHint': 'Bijvoorbeeld 24 of 19:20. Hoogstens 40.',
  'partTime.months': 'Maanden waarover de uren gemiddeld worden (niet verplicht)',
  'partTime.monthsHint': 'Zoals uw arbeidsreglement of een cao zegt. Hoogstens 12.',
  'partTime.save': 'Bewaren',
  'partTime.saved': 'Bewaard voor {name}.',
  'partTime.cleared': 'Verwijderd voor {name}.',
  'partTime.badHours': 'Typ de uren per week als 24, 24,5 of 24:30, hoogstens 40.',
  'partTime.badPeriod': 'Kies een periode van hoogstens 31 dagen die eindigt na het begin.',
  'partTime.described': '{schedule}, {hours} uur per week.',
  'partTime.average': 'Gemiddeld over {months} maanden.',
  'partTime.period': 'Periode',
  'partTime.from': 'Van',
  'partTime.to': 'Tot en met',
  'partTime.show': 'Toon rooster en uren van',
  'partTime.given': 'Is het rooster op tijd bezorgd?',
  'partTime.rule':
    'Termijn: {days} volle werkdagen voor de shift, maandag tot vrijdag. Feestdagen en uw vrije dagen tellen niet mee. Dit is een voorzichtige telling.',
  'partTime.ruleAgreement':
    'Termijn: {days} volle werkdagen voor de shift, maandag tot vrijdag, volgens de cao die u noteerde ({agreement}). Feestdagen en uw vrije dagen tellen niet mee. Dit is een voorzichtige telling.',
  'partTime.app.yes':
    'U noteerde dat uw arbeidsreglement Flie noemt als de manier waarop werknemers hun rooster krijgen.',
  'partTime.app.no':
    'U noteerde dat uw arbeidsreglement Flie niet noemt. De planning publiceren is geen kennisgeving: geef het gedateerde bericht hieronder.',
  'partTime.app.unknown':
    'Ga na of uw arbeidsreglement Flie noemt als de manier waarop werknemers hun rooster krijgen. Zo niet, geef het gedateerde bericht hieronder.',
  'partTime.history':
    'Oudere gepubliceerde planningen zijn verwijderd. De eerste data hier kunnen later zijn dan de echte.',
  'partTime.lastDay': 'Laatste dag voor de kennisgeving: {date}',
  'partTime.step.planned': 'Gepubliceerd op {date}: {hours}.',
  'partTime.step.changed': 'Gewijzigd op {date} naar {hours}.',
  'partTime.step.cancelled': 'Van de planning gehaald op {date}.',
  'partTime.late': 'Na de laatste dag voor de kennisgeving.',
  'partTime.lateNote':
    'Een werknemer mag uren weigeren die niet op tijd zijn aangekondigd. Schrapt u uren te laat, dan worden ze volgens de FOD Werkgelegenheid toch betaald. Vraag het uw sociaal secretariaat.',
  'partTime.noPlan': 'Geen gepubliceerde planning in deze periode.',
  'partTime.printNotice': 'Druk het gedateerde bericht af',
  'partTime.deviations': 'Waar de uren van de planning afwijken',
  'partTime.compare': 'Gepland: {planned}. Geregistreerd: {recorded}.',
  'partTime.nothing': 'niets',
  'partTime.noDeviations': 'Geen afwijkingen in deze periode.',
  'partTime.kind.same': 'Zelfde uren als gepland.',
  'partTime.kind.differs': 'Een ander aantal werkperiodes dan gepland.',
  'partTime.kind.not-planned': 'Gewerkt zonder gepubliceerde uren.',
  'partTime.kind.not-recorded': 'Geen uren geregistreerd. Was de werknemer afwezig?',
  'partTime.kind.running': 'Nog aan het werk, of geen einde geregistreerd.',
  'partTime.startLater': '{minutes} minuten later begonnen.',
  'partTime.startEarlier': '{minutes} minuten vroeger begonnen.',
  'partTime.endLater': '{minutes} minuten later gestopt.',
  'partTime.endEarlier': '{minutes} minuten vroeger gestopt.',
  'partTime.origin.later': 'Een registratie kwam later in Flie aan dan het moment zelf.',
  'partTime.origin.correction':
    'Een registratie is bij een controle toegevoegd, niet op het moment zelf.',
  'partTime.voided': 'Registraties die bij een controle geschrapt zijn: {count}.',
  'partTime.printPeriod': 'Druk het overzicht van deze periode af',
  'partTime.form': 'Papieren document of tijdregistratie?',
  'partTime.formIntro':
    'Elke afwijking van het rooster moet op een controledocument staan. Een tijdregistratie mag het document vervangen als dit alles klopt. Sinds 1 januari 2024 kan ook een aanwezigheidsregistratie volgens art. 24 van de programmawet van 26 december 2022 het vervangen, maar alleen als de gegevens in de databank van de RSZ staan. Ga het na met uw adviseur.',
  'partTime.condition.times': 'Het noemt de werknemer en toont per dag begin, einde en pauzes.',
  'partTime.condition.moment': 'Elke registratie gebeurt op het moment zelf.',
  'partTime.condition.consult': 'De werknemer en de inspecteur kunnen het inkijken.',
  'partTime.condition.kept': 'Het wordt bewaard zolang de wet vraagt: ongeveer vijf jaar.',
  'partTime.condition.union': 'De vakbondsafvaardiging kan het controleren, als u er een hebt.',
  'partTime.keepNone':
    'Voor tijdregistraties is in Flie geen bewaartermijn ingesteld. Stel minstens zes jaar in om boven de wettelijke termijn te blijven.',
  'partTime.keepShort':
    'Flie verwijdert tijdregistraties na {years} jaar. Stel minstens zes jaar in om boven de wettelijke termijn te blijven.',
  'partTime.keepPlans':
    'Flie verwijdert oude planningen na {years} jaar en kan de afwijkingen ervan dan niet meer tonen. Stel ook voor planningen minstens zes jaar in, of druk het dossier op tijd af.',
  'partTime.keepLink': 'Open Instellingen',
  'partTime.printBlank': 'Druk een leeg controledocument af',
  'partTime.source':
    'Arbeidsreglementenwet van 8 april 1965, art. 6; programmawet van 22 december 1989, art. 157 tot 169. Niet nagekeken door een specialist. Flie weigert geen planning en beoordeelt de kennisgeving niet.',
  'partTime.print.noticeTitle': 'Kennisgeving van het werkrooster',
  'partTime.print.head': '{company}. Voor {name}. Datum van dit bericht: {date}.',
  'partTime.print.date': 'Datum',
  'partTime.print.hours': 'Werkuren',
  'partTime.print.sign': 'Handtekening van de werkgever: ____________________',
  'partTime.print.periodTitle': 'Deeltijds rooster en geregistreerde uren',
  'partTime.print.periodHead':
    '{company}. Werknemer: {name}. Periode: {from} tot en met {to}. Afgedrukt op {date}.',
  'partTime.print.planned': 'Gepland',
  'partTime.print.recorded': 'Geregistreerd',
  'partTime.print.breaks': 'Pauzes',
  'partTime.print.difference': 'Afwijking',
  'partTime.print.periodFoot':
    'Gepland: de laatste planning die voor het begin van de dag gepubliceerd was. Gemaakt met Flie uit de eigen gegevens van het bedrijf.',
  'partTime.print.blankTitle': 'Afwijkingen van het deeltijdse rooster',
  'partTime.print.blankHead': 'Werkgever: {company}. Werknemer: ____________________',
  'partTime.print.start': 'Begin',
  'partTime.print.end': 'Einde',
  'partTime.print.signature': 'Handtekening werknemer',
  'partTime.print.blankFoot':
    'Noteer elke afwijking op het moment zelf. De werknemer tekent bij elke regel.',
  'planPartTime.title': 'Deeltijdse werknemers met een variabel rooster',
  'planPartTime.before': '{name}, {date}: publiceer uiterlijk op {last} om op tijd te verwittigen.',
  'planPartTime.late':
    '{name}, {date}: de laatste dag voor de kennisgeving was {last}. De werknemer mag deze wijziging weigeren.',
  'planPartTime.note': 'U kunt nog altijd publiceren. Termijnen en afwijkingen:',
  'teamWork.title': 'Ploegwerk op de werf',
  'teamWork.intro':
    'Geef aan wie op een werf samenwerkte en aan welke taak. Flie maakt dan de maandlijst voor uw loonadministratie.',
  'teamWork.draft':
    'Ontwerp, geen bewijs. Tegelijk op een werf zijn toont geen ploegwerk aan. Uw loonadministratie beslist over de vrijstelling, vult de lonen aan en doet de aangifte.',
  'teamWork.off': 'Uw bedrijf bevestigt ploegwerk niet in Flie.',
  'teamWork.open': 'Werkten zij als ploeg?',
  'teamWork.openHint':
    'Alleen goedgekeurde weken staan hier. Pas namen en minuten aan als de dag anders was.',
  'teamWork.noneOpen': 'Niets meer te beantwoorden voor deze maand.',
  'teamWork.alone': 'Alleen op een werf volgens Flie: {count}',
  'teamWork.aloneHint':
    'Beantwoord deze alleen als iemand zonder uren in Flie bij de ploeg hoorde.',
  'teamWork.answerTitle': '{date}, {site}',
  'teamWork.minutes': 'Minuten in de ploeg (hoogstens {max})',
  'teamWork.isLearner': 'Student, of leerling in alternerende opleiding',
  'teamWork.partner': 'Hoorde iemand zonder uren in Flie bij de ploeg?',
  'teamWork.partner.nobody': 'Nee',
  'teamWork.partner.manager': 'Ja: de zaakvoerder werkte mee',
  'teamWork.partner.subcontractor': 'Ja: een werknemer van een onderaannemer',
  'teamWork.whichTask': 'Welke taak deden zij samen?',
  'teamWork.outcome.team': 'Zij werkten als ploeg',
  'teamWork.outcome.separate': 'Aparte taken',
  'teamWork.outcome.unsure': 'Niet zeker',
  'teamWork.needs':
    'Voor een ploeg: minstens twee personen, minuten binnen de goedgekeurde tijd, en de taak.',
  'teamWork.answers': 'Uw antwoorden',
  'teamWork.noAnswers': 'Nog geen antwoorden voor deze maand.',
  'teamWork.task': 'Ploeg: {task}',
  'teamWork.member': '{name}, {hours} uur',
  'teamWork.learner': 'student of leerling',
  'teamWork.employer.agency': 'uitzendkracht',
  'teamWork.employer.other': 'ander bedrijf',
  'teamWork.confirmed': 'Beantwoord door {name} op {date}',
  'teamWork.removeOne': 'Verwijder het antwoord voor {date}, {site}',
  'teamWork.removed': 'Antwoord voor {date}, {site} verwijderd.',
  'teamWork.saved.team': 'Ploeg genoteerd voor {date}, {site}.',
  'teamWork.saved.separate': 'Genoteerd als aparte taken voor {date}, {site}.',
  'teamWork.saved.unsure':
    'Genoteerd als niet zeker voor {date}, {site}. Deze uren tellen niet mee.',
  'teamWork.verdict.unclear':
    'Niet meegeteld: de enige tweede persoon werkt voor een ander bedrijf of een uitzendkantoor. Vraag het uw loonadministratie.',
  'teamWork.verdict.too-small':
    'Niet meegeteld: een student of leerling telt niet als een van de twee.',
  'teamWork.verdict.changed':
    'Niet meegeteld: de goedgekeurde uren zijn gewijzigd of de week is heropend. Verwijder dit antwoord en geef het opnieuw na goedkeuring.',
  'teamWork.notApproved': 'De week van een werknemer is niet meer goedgekeurd. Keur ze eerst goed.',
  'teamWork.moreThanWorked': 'De minuten zijn meer dan de goedgekeurde tijd op deze werf.',
  'teamWork.noTime': 'Een werknemer heeft die dag geen goedgekeurde tijd op deze werf.',
  'teamWork.list': 'De maandlijst',
  'teamWork.listHint':
    'Alleen bevestigde ploeguren tellen. De toets: minstens een derde van de arbeidstijd van de maand in ploeg op de werf. Volgens de wet tellen ook uren zonder werk waarvoor u loon betaalt; Flie kent die niet, en ze kunnen de uitkomst veranderen.',
  'teamWork.hours': 'Ploeg op de werf: {team} uur van {total} geregistreerde uren',
  'teamWork.third': 'Minstens een derde van de geregistreerde uren.',
  'teamWork.belowThird': 'Minder dan een derde van de geregistreerde uren.',
  'teamWork.unconfirmed': 'Samen op een werf, niet bevestigd: {hours} uur. Niet meegeteld.',
  'teamWork.unclearHours':
    'Ploeg met een onduidelijke tweede persoon: {hours} uur. Niet meegeteld.',
  'teamWork.waiting': 'Wacht op goedkeuring: {hours} uur. Niet opgenomen.',
  'teamWork.noTimeMonth': 'Geen geregistreerde uren in deze maand.',
  'teamWork.download': 'Download de ontwerplijst (CSV)',
  'teamWork.downloadNote':
    'De kolommen voor betaalde uren zonder werk, loon, voorheffing en uurloon zijn leeg voor uw loonadministratie. De betaalde uren zonder werk staan in twee kolommen: die waarin de werknemer op een werf zou hebben gewerkt, en alle samen. De lijst vraagt ook de volledige identiteit van elke werknemer.',
  'teamWork.sites': 'Bewijs per werf',
  'teamWork.proof.declared': 'Aangifte van werken: {reference}',
  'teamWork.proof.notRequired': 'Genoteerd als niet verplicht: {reason}',
  'teamWork.proof.none': 'Geen bewijs genoteerd. Voeg de aangifte toe op de pagina van de werf.',
  'teamWork.statement.title': 'Verklaring voor het uitzendkantoor',
  'teamWork.statement.hint':
    'Het uitzendkantoor vraagt de vrijstelling voor zijn uitzendkrachten zelf. Na het werk heeft het een verklaring van u nodig, voordat het de vrijstelling in zijn aangifte toepast. Er staat alleen ploegwerk op dat u hierboven bevestigde. Vink uit wat er niet op hoort.',
  'teamWork.statement.warning':
    'Onderteken alleen wat u kunt bewijzen, zoals wie met wie aan welke taak werkte, en bewaar dat bewijs. U hebt ook een schriftelijke overeenkomst met het uitzendkantoor over de vrijstelling nodig. Daarin moet staan wie de schade betaalt als u ploegwerk verklaarde en het niet kunt bewijzen. Flie gaat niet na of die overeenkomst bestaat.',
  'teamWork.statement.line': '{date}, {name}, {site}: {hours} uur, {task}',
  'teamWork.statement.unclear':
    'Niet aangevinkt: zonder de uitzendkracht telde deze ploeg minder dan twee eigen mensen. Geen enkele tekst zegt of dat meetelt. Vraag het uw loonadministratie of het uitzendkantoor voordat u het aanvinkt.',
  'teamWork.statement.nothing':
    'Geen bevestigd ploegwerk van uitzendkrachten van dit kantoor in deze maand.',
  'teamWork.statement.waiting':
    'Uren in weken die niet goedgekeurd zijn, staan er niet op: {names}.',
  'teamWork.statement.noProof':
    'Voor deze werven is geen werfmelding geregistreerd, en ook geen reden waarom ze niet nodig is: {sites}. Het uitzendkantoor heeft dat bewijs per werf nodig.',
  'teamWork.statement.none': 'geen werfmelding vermeld',
  'teamWork.statement.paper':
    'Verklaring over in ploegverband verrichte werken in onroerende staat op locatie',
  'teamWork.statement.between': 'Van {company} aan {agency}, voor {month}.',
  'teamWork.statement.declares':
    '{company} stelt vast dat deze uitzendkrachten de onderstaande werken daadwerkelijk bij ons in ploegverband hebben verricht, als werken in onroerende staat op locatie in de zin van art. 275/5, § 5 van het Wetboek van de inkomstenbelastingen 1992. De prestaties zijn uitgevoerd.',
  'teamWork.statement.date': 'Datum',
  'teamWork.statement.worker': 'Uitzendkracht',
  'teamWork.statement.site': 'Werf',
  'teamWork.statement.task': 'Gezamenlijke taak',
  'teamWork.statement.hours': 'Uren',
  'teamWork.statement.total':
    '{name}: {team} uur in ploegverband op locatie, van {total} uur die deze maand bij ons via dit uitzendkantoor geregistreerd zijn.',
  'teamWork.statement.totalWaiting':
    'Een deel van de uren van deze maand is nog niet goedgekeurd en telt niet mee.',
  'teamWork.statement.proof':
    '{company} bevestigt dat zij in de mogelijkheid is om het bewijs te leveren dat voor deze prestaties aan de toepassingsvoorwaarden van het in ploegverband werken in onroerende staat op locatie is voldaan.',
  'teamWork.statement.made': 'Opgemaakt op {date}.',
  'teamWork.statement.sign': 'Naam en handtekening voor {company}:',
  'teamWork.statement.source':
    'WIB 92, art. 275/5, § 5; KB/WIB 92, art. 95 4/2, voor lonen vanaf 1 januari 2025. Het besluit legt geen vorm op en noemt geen handtekening; Flie voegt er een toe. De circulaire van de fiscus uit 2021 rekent het derde van de uren per bedrijf waar de uitzendkracht werkt, dus het totaal hier geldt alleen voor uw bedrijf. Gelezen door AI; geen jurist keek het na. Flie bewaart en verstuurt geen verklaring.',
  'teamWork.agency':
    'Voor uitzendkrachten vraagt het uitzendkantoor de vrijstelling. Zij staan niet in deze lijst; de verklaring die het kantoor nodig heeft, verschijnt op deze pagina zodra er in de maand uitzendkrachten zijn.',
  'teamWork.source':
    'WIB 92, art. 275/5, § 5; KB/WIB 92, bijlage IIIter, V/3; hof van beroep Antwerpen, 6 mei 2025, 2023/AR/1570. Niet nagekeken door een specialist. Het minimumuurloon van € 17,64 geldt voor 2026 en mag niet voor 2027 dienen: dat bedrag wordt op 1 januari aangepast aan de gezondheidsindex van september en is nog niet gepubliceerd.',
  'choices.customerPayments.title': 'Betalingen van klanten',
  'choices.customerPayments.question':
    'Volgt het bedrijf in Flie op wat klanten betaalden en welke herinneringen verstuurd zijn?',
  'choices.customerPayments.off': 'Nee: de boekhouding volgt het elders op',
  'choices.customerPayments.on': 'Ja: beheerders noteren betalingen en herinneringen per factuur',
  'choices.customerPayments.what':
    'Per verstuurde factuur de dag en het bedrag van elke betaling, de herinneringen, het soort klant en of de klant de factuur betwist. Betalingen van een particulier zijn persoonsgegevens. Ze blijven even lang bewaard als de betalingen aan onderaannemers. Uitschakelen verbergt alles en verwijdert niets.',
  'choices.customerPayments.law':
    'Een particulier krijgt na een eerste, gratis herinnering minstens veertien kalenderdagen voor er kosten mogen worden gevraagd (art. XIX.2 WER). Flie toont die termijn en berekent rente en kosten alleen als je erom vraagt. Een specialist heeft dit niet nagekeken.',
  'choices.customerPayments.link': 'Betaalde en late facturen openen',
  'choices.bankruptcy.title': 'Dossiers bij een faillissement',
  'choices.bankruptcy.question':
    'Houdt het bedrijf in Flie een dossier bij wanneer een klant of onderaannemer failliet gaat?',
  'choices.bankruptcy.off': 'Nee: het kantoor of de advocaat volgt het elders op',
  'choices.bankruptcy.on': 'Ja: beheerders houden de dagen en de openstaande bedragen bij',
  'choices.bankruptcy.what':
    'De naam van de failliete partij, de dagen uit het vonnis, de curator, wat er nog openstaat en wanneer het kantoor de aangifte deed. Bij een eenmanszaak zijn dat persoonsgegevens. Een afgesloten dossier blijft even lang bewaard als betalingen. Uitschakelen verbergt alles en verwijdert niets.',
  'choices.bankruptcy.law':
    'Een schuldeiser geeft de schuldvordering aan ten laatste op de dag die het vonnis bepaalt (art. XX.155 WER). Flie doet geen aangifte en zegt niets over voorrang, schuldvergelijking of het stilleggen van het werk. Een specialist heeft dit niet nagekeken.',
  'choices.bankruptcy.link': 'Dossiers openen',
  'officePaper.print': 'Afdrukken',
  'officePaper.copy': 'Tekst kopiëren',
  'officePaper.copied': 'Gekopieerd',
  'officePaper.copyFailed': 'Kopiëren lukte niet. Selecteer de tekst zelf.',
  'officeReminder.late': '{count} klantfacturen zijn te laat betaald',
  'officeReminder.late.one': '1 klantfactuur is te laat betaald',
  'officeReminder.supplier': '{count} leveranciersfacturen zijn deze week of eerder te betalen',
  'officeReminder.supplier.one': '1 leveranciersfactuur is deze week of eerder te betalen',
  'officeReminder.ask': '{count} offertes zonder antwoord om vandaag naar te vragen',
  'officeReminder.ask.one': '1 offerte zonder antwoord om vandaag naar te vragen',
  'officeReminder.claim': 'Faillissement: geef je schuldvordering aan ten laatste op {day}',
  'officeReminder.claimPassed': 'Faillissement: de laatste dag voor je aangifte was {day}',
  'customerPayments.title': 'Betaalde en late facturen',
  'customerPayments.hint':
    'Wat klanten betaalden op verstuurde facturen, wat te laat is en welke herinneringen je verstuurde.',
  'customerPayments.off':
    'Dit bedrijf volgt betalingen van klanten niet op in Flie. Een beheerder kan het inschakelen bij',
  'customerPayments.never':
    'Je noteert zelf wat er gebeurde, of bevestigt het uit een bankbestand. Flie leest geen bankrekening en verstuurt geen herinnering. Rente en kosten berekent het alleen als je erom vraagt.',
  'customerPayments.truncated': 'Alleen de nieuwste 1.000 facturen staan hier.',
  'customerPayments.group.late-more': 'Meer dan 60 dagen te laat',
  'customerPayments.group.late-60': '31 tot 60 dagen te laat',
  'customerPayments.group.late-30': '1 tot 30 dagen te laat',
  'customerPayments.group.not-due': 'Nog niet vervallen',
  'customerPayments.group.no-day': 'Zonder vervaldag',
  'customerPayments.group.disputed': 'Betwist door de klant',
  'customerPayments.group.held': 'Alleen ingehouden geld',
  'customerPayments.group.overpaid': 'Te veel betaald',
  'customerPayments.group.settled': 'Betaald',
  'customerPayments.noDayHint':
    'Een onderneming betaalt binnen 30 dagen na ontvangst van de factuur als jullie niets afspraken, of na de levering of het werk als dat later kwam. Afspreken kan tot 60 dagen (wet van 2 augustus 2002, art. 4).',
  'customerPayments.total': 'Samen {amount}',
  'customerPayments.stillOpen': '{amount} open',
  'customerPayments.held': '{amount} hiervan is ingehouden tot de vrijgave.',
  'customerPayments.over': '{amount} te veel',
  'customerPayments.settled': 'Betaald',
  'customerPayments.issued': 'verstuurd op {day}',
  'customerPayments.due': 'vervalt op {day}',
  'customerPayments.noDay': 'zonder vervaldag',
  'customerPayments.gross': '{amount} met btw',
  'customerPayments.credited': '{amount} op creditnota',
  'customerPayments.reminded': 'Herinneringen verstuurd: {count}, laatst op {day}.',
  'customerPayments.termRuns': 'De termijn van de eerste herinnering loopt tot en met {day}.',
  'customerPayments.termOver': 'De termijn van de eerste herinnering liep tot en met {day}.',
  'customerPayments.open': 'Betaling of herinnering',
  'customerPayments.openNamed': 'Betaling of herinnering voor {number}',
  'customerPayments.record': 'Noteren',
  'customerPayments.kind': 'Wat',
  'customerPayments.kind.payment': 'Betaling van de klant',
  'customerPayments.kind.withheld': 'Deel dat de klant aan de RSZ of de fiscus betaalde',
  'customerPayments.kind.refund': 'Terugbetaling aan de klant',
  'customerPayments.kind.reminder': 'Herinnering verstuurd',
  'customerPayments.withheldHint':
    'Dit deel telt mee als betaald: de klant betaalde het voor jou aan de dienst.',
  'customerPayments.day': 'Dag',
  'customerPayments.amount': 'Bedrag in euro',
  'customerPayments.channel': 'Verstuurd',
  'customerPayments.channel.post': 'met de post',
  'customerPayments.channel.electronic': 'elektronisch',
  'customerPayments.save': 'Bewaren',
  'customerPayments.saved': 'Bewaard.',
  'customerPayments.entries': 'Al genoteerd',
  'customerPayments.remove': 'Verwijderen',
  'customerPayments.removeNamed': 'Verwijderen: {entry}',
  'customerPayments.confirmRemove': 'Dit verwijderen? {entry}',
  'customerPayments.removed': 'Verwijderd.',
  'customerPayments.customer': 'De klant',
  'customerPayments.customerKind': 'Soort klant',
  'customerPayments.customer.unknown': 'Nog niet gekozen',
  'customerPayments.customer.consumer': 'Particulier',
  'customerPayments.customer.business': 'Onderneming',
  'customerPayments.customer.authority': 'Overheid',
  'customerPayments.disputedSince': 'Betwist sinds',
  'customerPayments.letter': 'Tekst van de herinnering',
  'customerPayments.letterHint':
    'Kijk de tekst na en verstuur hem zelf. De termijn rekent met een brief die vandaag gepost wordt. Noteer daarna hierboven dat je de herinnering verstuurde. Mail je ze vanuit Flie, dan wordt dat vanzelf genoteerd.',
  'customerPayments.clause': 'Schadebeding in je voorwaarden: bedrag en rente (optioneel)',
  'customerPayments.clauseHint':
    'Hebben je voorwaarden een schadebeding, dan is de eerste herinnering aan een particulier pas volledig met het bedrag dat je eist als hij niet op tijd betaalt. Ze noemt ook het werk en de vervaldag: vul aan wat ontbreekt (art. XIX.2, § 3). Art. XIX.4 beperkt het bedrag; vraag bij twijfel je adviseur. Flie bewaart niet wat je hier typt.',
  'customerPayments.letterUnknown':
    'Kies eerst het soort klant. Tot dan volgt de tekst de regels voor een particulier.',
  'customerPayments.letterDisputed':
    'De klant betwist deze factuur. Los dat eerst op; Flie stelt geen herinnering voor.',
  'customerPayments.none': 'Er zijn nog geen verstuurde facturen.',
  'customerPayments.kept':
    'Betalingen en herinneringen verdwijnen {years} jaar na de factuur en de laatste notitie. De factuur zelf blijft.',
  'customerPayments.source':
    'Wetboek van economisch recht, art. I.1, 9° en XIX.2 tot XIX.4; wet van 2 augustus 2002, art. 4. Niet nagekeken door een specialist.',
  'customerPayments.failed': 'Dat lukte niet. Probeer opnieuw.',
  'customerPayments.error.switched-off': 'Betalingen van klanten staan uit bij Bedrijfskeuzes.',
  'customerPayments.error.stale-version':
    'Iemand anders wijzigde dit intussen. Kijk na en probeer opnieuw.',
  'customerPayments.error.too-many-records': 'Deze factuur heeft het hoogste aantal notities.',
  'customerPayments.error.not-after-today': 'De dag mag niet na vandaag vallen.',
  'customerPayments.error.before-invoice': 'De dag valt voor de factuur.',
  'customerPayments.doc.number': 'Ondernemingsnummer {number}',
  'customerPayments.doc.subject': 'Herinnering voor factuur {number}',
  'customerPayments.doc.open':
    'Op onze factuur {number} staat nog {amount} open. Misschien is ze aan je aandacht ontsnapt.',
  'customerPayments.doc.work': 'Werk: {project}',
  'customerPayments.doc.issued': 'Datum van de factuur: {day}',
  'customerPayments.doc.due': 'Vervaldag: {day}',
  'customerPayments.doc.gross': 'Bedrag van de factuur: {amount}',
  'customerPayments.doc.paid': 'Al betaald of gecrediteerd: {amount}',
  'customerPayments.doc.held': 'Ingehouden tot de vrijgave, nu niet gevraagd: {amount}',
  'customerPayments.doc.left': 'Nog te betalen: {amount}',
  'customerPayments.doc.reference': 'Je referentie: {reference}',
  'customerPayments.doc.earlier': 'Eerdere herinnering: {days}.',
  'customerPayments.doc.term': 'Je hebt tot en met {day} om te betalen.',
  'customerPayments.doc.clause':
    'Betaal je niet binnen die termijn, dan vragen we volgens onze voorwaarden ook: {clause}. Voor het einde van die termijn vragen we geen kosten, rente of vergoeding.',
  'customerPayments.doc.now': 'We vragen je dit bedrag nu te betalen.',
  'customerPayments.doc.account': 'Rekening: {account}, met vermelding van {number}.',
  'customerPayments.doc.noCosts':
    'Deze herinnering is gratis. We rekenen er geen rente en geen kosten in aan.',
  'customerPayments.doc.crossed':
    'Betaalde je intussen al, of ben je het niet eens met de factuur? Laat het ons weten.',
  'customerPayments.doc.sign': 'Met vriendelijke groeten,\n{company}',
  'followUps.title': 'Offertes zonder antwoord',
  'followUps.hint':
    'Naar welke offertes je vandaag kunt vragen, tot wanneer een prijs geldt en waarom een offerte verloren ging.',
  'followUps.group.ask': 'Vandaag navragen',
  'followUps.group.expired': 'De prijs geldt niet meer',
  'followUps.group.waiting': 'Wacht op antwoord',
  'followUps.group.lost': 'Geweigerd',
  'followUps.version': 'versie {number}',
  'followUps.sent': 'verstuurd op {day}',
  'followUps.refused': 'geweigerd op {day}',
  'followUps.holds': 'prijs geldt tot en met {day}',
  'followUps.ask': 'navragen op {day}',
  'followUps.open': 'Opvolgen',
  'followUps.openNamed': 'Opvolgen: {title}',
  'followUps.validUntil': 'De prijs geldt tot en met',
  'followUps.askAgainOn': 'Opnieuw navragen op',
  'followUps.askIn': 'Over {days} dagen',
  'followUps.holdsFor': 'Prijs geldt tot {days} dagen na verzending',
  'followUps.lostHint':
    'Bedragen zijn inclusief btw en tellen de nieuwste versie van elke offerte.',
  'followUps.reason': 'Waarom ging ze verloren?',
  'followUps.reason.none': 'Geen reden opgegeven',
  'followUps.reason.price': 'Prijs',
  'followUps.reason.timing': 'Planning',
  'followUps.reason.other-contractor': 'Andere aannemer gekozen',
  'followUps.reason.postponed': 'Werk uitgesteld',
  'followUps.reason.cancelled': 'Werk gaat niet door',
  'followUps.reason.no-answer': 'Nooit antwoord gekregen',
  'followUps.reason.other': 'Iets anders',
  'followUps.save': 'Bewaren',
  'followUps.saved': 'Bewaard.',
  'followUps.message': 'Vraag aan de klant',
  'followUps.messageHint':
    'Kopieer de tekst naar een mail of bericht. Flie verstuurt niets vanzelf.',
  'followUps.none': 'Geen offertes die op antwoord wachten.',
  'followUps.stale': 'Iemand anders wijzigde dit intussen. Open het opnieuw.',
  'followUps.failed': 'Dat lukte niet. Probeer opnieuw.',
  'followUps.doc.greeting': 'Beste,',
  'followUps.doc.question':
    'Op {day} stuurden we je onze offerte “{title}”. Heb je ze kunnen bekijken?',
  'followUps.doc.holds': 'De prijs geldt tot en met {day}.',
  'followUps.doc.noLonger':
    'De prijs gold tot en met {day}. Heb je nog interesse, dan kijken we hem graag na.',
  'followUps.doc.answer':
    'Heb je vragen of wil je iets aanpassen? Laat het ons weten. Ook een “nee” helpt ons bij de planning.',
  'toPay.title': 'Leveranciersfacturen te betalen',
  'toPay.hint': 'Wat je nog moet betalen, op vervaldag, met de laatste controle ernaast.',
  'toPay.never':
    'Flie betaalt niets en zegt nooit dat een betaling mag. Het kan een bestand met overschrijvingen maken dat jij bij je bank ondertekent. Noteer hier welke factuur je betaalde.',
  'toPay.group.overdue': 'Vervallen',
  'toPay.group.week': 'Deze week',
  'toPay.group.later': 'Later',
  'toPay.group.no-day': 'Zonder vervaldag',
  'toPay.group.credit': 'Creditnota’s om te verrekenen',
  'toPay.group.settled': 'Betaald',
  'toPay.noDayHint':
    'Geen afspraak over de betaling? Tussen ondernemingen betaal je dan binnen 30 dagen na ontvangst van de factuur, of na de levering of het werk als dat later kwam. Betaal je later, dan kan de leverancier rente en € 40 vragen, ook zonder aanmaning (wet van 2 augustus 2002, art. 4 tot 6).',
  'toPay.total': 'Samen {amount}',
  'toPay.stillOpen': '{amount} open',
  'toPay.gross': '{amount} met btw',
  'toPay.obligation':
    'De laatste controle meldde een inhoudingsplicht. Open “Voor je betaalt” voor de bedragen.',
  'toPay.notApproved': 'Nog niet goedgekeurd tegenover de bestelling.',
  'toPay.paid': 'Betaald',
  'toPay.paidNamed': '{number} is betaald',
  'toPay.source': 'Betaald met',
  'toPay.source.payment': 'Betaling van {day}, {amount} nog niet gekoppeld',
  'toPay.source.credit': 'Creditnota {number}, {amount} over',
  'toPay.source.day': 'Een betaling die niet in Flie staat',
  'toPay.paidOn': 'Betaald op',
  'toPay.amount': 'Bedrag voor deze factuur, in euro',
  'toPay.amountHint': 'Met btw, en met wat je inhield voor RSZ of fiscus.',
  'toPay.save': 'Koppelen',
  'toPay.saved': 'Gekoppeld.',
  'toPay.by.payment': '{amount} met de betaling van {day}',
  'toPay.by.day': '{amount} betaald op {day}',
  'toPay.by.credit': '{amount} met creditnota {number}',
  'toPay.by.cancelled': 'De betaling van {day} is later geschrapt en telt niet mee',
  'toPay.undo': 'Ontkoppelen',
  'toPay.undoNamed': 'Ontkoppelen: {link}',
  'toPay.confirmUndo': 'Dit ontkoppelen? {link}',
  'toPay.undone': 'Ontkoppeld.',
  'toPay.none': 'Er zijn nog geen leveranciersfacturen genoteerd.',
  'toPay.failed': 'Dat lukte niet. Probeer opnieuw.',
  'toPay.error.over-payment': 'Dat is meer dan er van die betaling over is.',
  'toPay.error.over-credit-note': 'Dat is meer dan er op de creditnota over is.',
  'toPay.error.over-invoice': 'Dat is meer dan er op de factuur open staat.',
  'toPay.error.already-settled': 'Iemand anders koppelde dit intussen. Laad de pagina opnieuw.',
  'toPay.error.other-company': 'Dat hoort bij een ander bedrijf.',
  'toPay.error.future': 'De dag mag niet na vandaag vallen.',
  'interest.missing.commercial':
    'Flie kent de rentevoet voor te late betaling tussen ondernemingen vanaf {day} nog niet. Vul de officiële rentevoet in; het hele bedrijf gebruikt die dan.',
  'interest.missing.legal':
    'Flie kent de wettelijke rentevoet vanaf {day} nog niet. Vul de officiële rentevoet in; het hele bedrijf gebruikt die dan.',
  'interest.official': 'Zoek hem op bij de FOD Financiën',
  'interest.rate': 'Rentevoet vanaf {day}, in % per jaar',
  'interest.save': 'Rentevoet opslaan',
  'interest.failed': 'Dat lukte niet. Probeer opnieuw.',
  'lateClaim.title': 'Rente en kosten',
  'lateClaim.open': 'Rente en kosten berekenen',
  'lateClaim.lastDay': 'Laatste dag om te betalen',
  'lateClaim.lastDayHint':
    'Deze factuur heeft geen vervaldag. Zonder afspraak betaalt een onderneming of overheid binnen 30 dagen na ontvangst van de factuur, of na het werk als dat later kwam. Flie bewaart deze dag niet.',
  'lateClaim.rate': 'Rente in jullie voorwaarden, in % per jaar (niet verplicht)',
  'lateClaim.rateHint.business': 'Laat het leeg om de officiële rentevoet te gebruiken.',
  'lateClaim.rateHint.consumer':
    'Een particulier is alleen verschuldigd wat in jullie voorwaarden staat, hoogstens de officiële rentevoet tussen ondernemingen.',
  'lateClaim.compensation': 'Vaste vergoeding in jullie voorwaarden, in euro (niet verplicht)',
  'lateClaim.compensationHint':
    'Hoogstens € 20 bij een open bedrag tot € 150; € 30 plus 10% van het deel tussen € 150 en € 500; € 65 plus 5% van het deel boven € 500, en nooit meer dan € 2.000. Flie verlaagt wat daarboven ligt.',
  'lateClaim.fromReminder':
    'Ons bedrijf is een kmo en laat de rente lopen vanaf de dag na de herinnering',
  'lateClaim.wrong': 'Vul een bedrag of percentage in, bijvoorbeeld 100 of 8,5.',
  'lateClaim.failed': 'De rentevoeten konden niet geladen worden. Laad de pagina opnieuw.',
  'lateClaim.line': 'Rente van {rate}% op {amount}, {from} tot en met {until} ({days} dagen)',
  'lateClaim.line.one': 'Rente van {rate}% op {amount}, {from} (1 dag)',
  'lateClaim.costs.business': 'Vast bedrag voor invorderingskosten',
  'lateClaim.costs.consumer': 'Vaste vergoeding volgens onze voorwaarden',
  'lateClaim.total': '{extra} erbovenop, vandaag samen {total}',
  'lateClaim.rateLowered':
    'De rente in jullie voorwaarden ligt boven het maximum voor een particulier. Flie rekende met de officiële rentevoet.',
  'lateClaim.costsLowered':
    'De vergoeding in jullie voorwaarden ligt boven het maximum voor dit bedrag. Flie rekende met het maximum.',
  'lateClaim.check.business':
    'Ga eerst na dat jullie deden wat het contract vraagt en dat de klant geen geldige reden voor de vertraging heeft. Een vergoeding in jullie voorwaarden en hogere kosten, zoals die van een advocaat, zijn hier niet meegeteld.',
  'lateClaim.check.consumer':
    'Je mag dit alleen vragen als het in jullie voorwaarden staat, als die de klant een gelijkwaardig recht tegenover jullie geven en als de eerste herinnering volledig was. Vraag bij twijfel raad aan je adviseur.',
  'lateClaim.check.authority':
    'Bij overheidsopdrachten komt de termijn om je vorderingsstaat na te kijken vóór de betaaltermijn. De laatste dag om te betalen kan dus later zijn dan op de factuur staat.',
  'lateClaim.counted':
    'Enkelvoudige rente, 365 dagen per jaar, vanaf de dag na de laatste dag om te betalen. De dag van een betaling telt nog mee. Een betaling verlaagt eerst de factuur; ingehouden geld en creditnota’s brengen geen rente op. De factuur zelf verandert niet en Flie bewaart hier niets van.',
  'lateClaim.source':
    'Wet van 2 augustus 2002, art. 5 en 6; Wetboek van economisch recht, art. XIX.2 en XIX.4; rentevoeten van de FOD Financiën. Een AI-lezing van de officiële teksten; geen jurist keek ze na.',
  'lateClaim.state.unknown-customer':
    'Kies hierboven wat voor klant dit is. De regels verschillen, dus Flie berekent nog niets.',
  'lateClaim.state.disputed': 'De klant betwist deze factuur. Los dat eerst op.',
  'lateClaim.state.no-day': 'Vul de laatste dag om te betalen in.',
  'lateClaim.state.not-late':
    'Er is niets te laat betaald. Er is dus geen rente en er zijn geen kosten.',
  'lateClaim.state.no-reminder':
    'Stuur na de vervaldag een eerste, gratis herinnering en noteer die hierboven. Pas na de termijn daarvan mag je een particulier rente of kosten vragen.',
  'lateClaim.state.term-runs':
    'De termijn van de eerste herinnering loopt tot en met {day}. Tot dan mag je geen rente en geen kosten vragen.',
  'lateClaim.state.no-terms':
    'Vul in wat jullie voorwaarden bij te late betaling vragen. Staat daar niets over in, vraag dan je adviseur wat je kunt eisen.',
  'lateClaim.letter': 'Tekst van de brief',
  'lateClaim.mail': 'Deze brief versturen per e-mail',
  'lateClaim.doc.subject': 'Te late betaling van factuur {number}',
  'lateClaim.doc.open':
    'Factuur {number} moest uiterlijk op {day} betaald zijn. Er staat nog {amount} open.',
  'lateClaim.doc.late':
    'Factuur {number} moest uiterlijk op {day} betaald zijn. Ze is na die dag betaald.',
  'lateClaim.doc.reminded':
    'We stuurden je op {day} een eerste herinnering, en de termijn daarvan is voorbij.',
  'lateClaim.doc.basis.business':
    'We vragen daarom rente en een vast bedrag voor invorderingskosten (wet van 2 augustus 2002, art. 5 en 6).',
  'lateClaim.doc.basis.consumer':
    'We vragen daarom wat onze voorwaarden bij te late betaling bepalen, binnen de grenzen van art. XIX.4 van het Wetboek van economisch recht.',
  'lateClaim.doc.total': 'Te betalen op {day}: {amount}',
  'lateClaim.doc.runs': 'De rente loopt door tot de dag dat je betaalt.',
  'held.interest': '{amount} rente van {rate}%, {from} tot en met {until}',
  'held.doc.interest':
    'De vijftien dagen zijn voorbij. Tot en met {day} is er ook {amount} rente verschuldigd tegen de wettelijke rentevoet, en die loopt door tot de vrijgave.',
  'bankFile.title': 'Betalingen uit een bankbestand',
  'bankFile.hint':
    'Open het afschriftbestand van je bank en zie voor welke factuur elke betaling is.',
  'bankFile.choose': 'Afschriftbestand van je bank',
  'bankFile.chooseHint':
    'Een CODA-bestand of een camt.053-bestand (XML). Je maakt het in je online bankieren, of vraag het je bank. Een CSV-bestand kan ook, als je de kolommen controleert.',
  'bankFile.private':
    'Het bestand blijft op dit toestel en is weg als je de pagina verlaat. Flie toont geen rekeningnummers en bewaart er geen. Alleen een betaling die je noteert wordt bewaard, met dag en bedrag.',
  'bankFile.payments': 'Geld dat binnenkwam',
  'bankFile.found': 'Betalingen in het bestand: {count}. Volledig genoteerd: {done}.',
  'bankFile.skipped':
    'Weggelaten, omdat de bank ze nog niet boekte of een betaling terugdraaide: {count}.',
  'bankFile.none': 'Volgens dit bestand kwam er geen geld binnen.',
  'bankFile.noName': 'geen naam',
  'bankFile.noText': 'Geen mededeling',
  'bankFile.invoice': 'Voor factuur',
  'bankFile.pick': 'Niet voor een factuur, of kies er een',
  'bankFile.option': '{number} · {name} · {amount} open',
  'bankFile.match.number': 'De mededeling noemt deze factuur.',
  'bankFile.match.amount-and-name': 'Zelfde bedrag en zelfde naam. Kijk het na.',
  'bankFile.match.amount': 'Alleen het bedrag is hetzelfde. Kijk het na.',
  'bankFile.match.name': 'Alleen de naam is dezelfde. Kijk het na.',
  'bankFile.amount': 'Bedrag voor deze factuur, in euro',
  'bankFile.rest': '{amount} van deze betaling is nog niet genoteerd.',
  'bankFile.record': 'Noteren',
  'bankFile.recordNamed': 'Betaling noteren: {payment}',
  'bankFile.recorded': '{amount} genoteerd bij {number}',
  'bankFile.typed': 'Misschien typte iemand deze betaling al in: zie {number}.',
  'bankFile.reused': 'Iemand noteerde deze betaling intussen. De lijst is weer bijgewerkt.',
  'bankFile.problem.not-a-statement':
    'Dit is geen CODA-, camt.053- of CSV-bestand met kolomnamen. Vraag je bank om een van deze.',
  'bankFile.problem.damaged':
    'Het bestand is niet volledig of de totalen kloppen niet. Download het opnieuw bij je bank.',
  'bankFile.problem.not-euro': 'De rekening in dit bestand is niet in euro.',
  'bankFile.problem.too-large': 'Het bestand is groter dan 10 MB. Download een kortere periode.',
  'bankCsv.title': 'Welke kolom is wat?',
  'bankCsv.hint':
    'Elke bank maakt haar CSV-bestand op haar eigen manier. Flie koos kolommen op basis van hun naam. Controleer ze met de betalingen hieronder.',
  'bankCsv.column.day': 'Dag',
  'bankCsv.column.amount': 'Ontvangen bedrag',
  'bankCsv.column.payer': 'Naam van de betaler',
  'bankCsv.column.text': 'Mededeling',
  'bankCsv.column.moreText': 'Tweede mededeling',
  'bankCsv.column.currency': 'Munt',
  'bankCsv.column.status': 'Status',
  'bankCsv.noColumn': 'Niet in het bestand',
  'bankCsv.nameless': 'Kolom {number}',
  'bankCsv.preview': 'Ontvangen betalingen met deze kolommen: {count}. De eerste:',
  'bankCsv.unsigned':
    'Deze kolom heeft geen negatieve bedragen. Staat er ook geld in dat buitenging, ga dan niet verder: kies de kolom met alleen ontvangen geld, of gebruik een CODA- of camt.053-bestand.',
  'bankCsv.noCurrency': 'Zonder kolom met de munt leest Flie elk bedrag als euro.',
  'bankCsv.confirm': 'De kolommen kloppen',
  'bankCsv.problem.columns': 'Kies de kolommen met de dag en het bedrag.',
  'bankCsv.problem.csv-day': 'Flie kan “{value}” niet als dag lezen. Kies een andere kolom.',
  'bankCsv.problem.csv-amount':
    'Flie weet niet welk bedrag “{value}” is. Kies een andere kolom, of gebruik een CODA- of camt.053-bestand.',
  'paymentFile.title': 'Betaalbestand voor de bank',
  'paymentFile.hint':
    'Vink de facturen aan die je wilt betalen en maak één bestand met alle overschrijvingen.',
  'paymentFile.never':
    'Flie betaalt niets en verstuurt niets. Jij laadt het bestand op bij je bank, kijkt het daar na en ondertekent het. Flie zegt niet dat een betaling mag.',
  'paymentFile.from': 'Betaald van',
  'paymentFile.payerName': 'Naam van jullie rekening',
  'paymentFile.payerIban': 'Jullie rekeningnummer (IBAN)',
  'paymentFile.payOn': 'Betalen op',
  'paymentFile.invoices': 'Facturen',
  'paymentFile.read': 'Rekeningnummers lezen uit de factuurbestanden van de leveranciers',
  'paymentFile.readHint':
    'De XML-bestanden die je ontving, bijvoorbeeld via Peppol. Ze blijven op dit toestel. Je kunt de nummers ook typen.',
  'paymentFile.readDone': 'Rekeningnummers gelezen uit {found} van {count} bestanden.',
  'paymentFile.fraud':
    'Flie bewaart geen rekeningnummers. Is een nummer nieuw of anders dan vroeger? Bel de leverancier op een nummer dat je al kent. Oplichters sturen facturen met hun eigen rekening.',
  'paymentFile.iban': 'Rekeningnummer van de leverancier (IBAN)',
  'paymentFile.amount': 'Bedrag in euro',
  'paymentFile.withhold':
    'De laatste controle meldde een inhoudingsplicht. Vul alleen in wat naar de leverancier gaat; de rest betaal je zelf aan RSZ of fiscus.',
  'paymentFile.message': 'Mededeling',
  'paymentFile.messageHint':
    'Een gestructureerde mededeling zoals +++090/9337/55493+++, of het factuurnummer.',
  'paymentFile.problem.name': 'De leverancier heeft geen naam die de bank kan lezen.',
  'paymentFile.problem.iban': 'Dit rekeningnummer is niet volledig of niet juist.',
  'paymentFile.problem.amount': 'Vul een bedrag in boven nul en niet meer dan er open staat.',
  'paymentFile.problem.message':
    'Vul een mededeling in. Een gestructureerde mededeling moet precies zijn zoals op de factuur.',
  'paymentFile.none': 'Geen leveranciersfacturen te betalen.',
  'paymentFile.total': 'Facturen: {count}, samen {amount}',
  'paymentFile.make': 'Bestand maken',
  'paymentFile.after':
    'Het bestand komt bij je downloads en bevat rekeningnummers: verwijder het zodra de bank het heeft. Heeft de bank betaald, noteer dan de betaling zoals anders. Tot dan blijven de facturen open.',
  'paymentFile.made':
    'Bestand gemaakt met {count} overschrijvingen. Laad het op bij je bank en onderteken het daar.',
  'paymentFile.failed': 'Het bestand is niet gemaakt. Controleer je verbinding en probeer opnieuw.',
  'paymentFile.filed': 'Zit al in een betaalbestand voor {day}: {amount}',
  'paymentFile.forget': 'Dat bestand is niet gebruikt',
  'paymentFile.confirmForget':
    'Gaf niemand dit bestand aan de bank? Flie vergeet het dan voor alle facturen erin.',
  'paymentFile.forgotten': 'Vergeten. De facturen kunnen in een nieuw bestand.',
  'paymentFile.confirmTwice':
    'Zit al in een vroeger bestand: {numbers}. Heeft de bank dat bestand, dan betaal je twee keer. Toch een nieuw bestand maken?',
  'bankruptcy.title': 'Faillissement van een klant of onderaannemer',
  'bankruptcy.hint': 'Wat er nog openstaat en ten laatste wanneer je je schuldvordering aangeeft.',
  'bankruptcy.off':
    'Dit bedrijf houdt geen dossiers over faillissementen bij in Flie. Een beheerder kan het inschakelen bij',
  'bankruptcy.never':
    'Flie doet geen aangifte. Dat doe je zelf in het register van de rechtbank. Vraag je advocaat naar voorrang, schuldvergelijking en het stilleggen van het werk.',
  'bankruptcy.list': 'Dossiers',
  'bankruptcy.none': 'Geen dossiers.',
  'bankruptcy.kept':
    'Een dossier verdwijnt {years} jaar na het afsluiten. Een open dossier blijft.',
  'bankruptcy.add': 'Een dossier beginnen',
  'bankruptcy.change': 'Dossier wijzigen',
  'bankruptcy.partyKind': 'Wie ging failliet?',
  'bankruptcy.party.customer': 'Klant',
  'bankruptcy.party.subcontractor': 'Onderaannemer',
  'bankruptcy.partyName': 'Naam',
  'bankruptcy.companyNumber': 'Ondernemingsnummer',
  'bankruptcy.judgmentOn': 'Dag van het vonnis',
  'bankruptcy.claimBy': 'Aangifte ten laatste op',
  'bankruptcy.claimByHint': 'Neem de laatste dag over uit het vonnis. Flie rekent hem niet uit.',
  'bankruptcy.enteredOn': 'Aangifte gedaan op',
  'bankruptcy.closedOn': 'Dossier afgesloten op',
  'bankruptcy.court': 'Rechtbank',
  'bankruptcy.trustee': 'Curator en adres',
  'bankruptcy.reference': 'Nummer van de aangifte',
  'bankruptcy.lines': 'Wat staat er nog open?',
  'bankruptcy.line': 'Regel {number}',
  'bankruptcy.lineKind': 'Soort',
  'bankruptcy.kind.invoice': 'Factuur',
  'bankruptcy.kind.work': 'Werk zonder factuur',
  'bankruptcy.kind.material': 'Materiaal van ons op de werf',
  'bankruptcy.kind.other': 'Iets anders',
  'bankruptcy.ownGoods':
    'Is dit materiaal nog van jou? Met een aangifte krijg je het niet terug. Een rechtsvordering om het terug te vorderen moet ingesteld zijn voor de curator het eerste proces-verbaal van verificatie van de schuldvorderingen neerlegt, anders vervalt dat recht (art. XX.194). Die dag staat in het vonnis en kan kort na de aangifte vallen. Bel nu je advocaat.',
  'bankruptcy.description': 'Omschrijving',
  'bankruptcy.amount': 'Bedrag in euro',
  'bankruptcy.removeLine': 'Regel verwijderen',
  'bankruptcy.removeLineNamed': 'Regel {number} verwijderen',
  'bankruptcy.addLine': 'Regel toevoegen',
  'bankruptcy.addInvoices': 'Facturen van deze klant toevoegen ({count})',
  'bankruptcy.invoicesOpen': 'Met wat er volgens Betaalde en late facturen nog openstaat.',
  'bankruptcy.invoicesFull':
    'Met het volle bedrag: Flie volgt betalingen van klanten hier niet op. Trek af wat al betaald is.',
  'bankruptcy.invoiceLine': 'Factuur {number}',
  'bankruptcy.addRemarks': 'Open klachten over het werk van deze onderaannemer toevoegen ({count})',
  'bankruptcy.addRemarksHint':
    'Ze komen erbij zonder bedrag: vul in wat het herstel je kost, of laat het weg.',
  'bankruptcy.remarkLine': 'klacht van {day}: {text}',
  'bankruptcy.remarks.subcontractor':
    'Open klachten over het werk van deze onderaannemer: {count}. Wijzig het dossier om ze toe te voegen.',
  'bankruptcy.remarks.customer':
    'Open klachten op de projecten van deze klant: {count}. Ze staan niet in de aangifte. Vermeld ze aan je advocaat.',
  'bankruptcy.save': 'Bewaren',
  'bankruptcy.saved': 'Bewaard.',
  'bankruptcy.edit': 'Wijzigen',
  'bankruptcy.remove': 'Verwijderen',
  'bankruptcy.confirmRemove': 'Het dossier van {name} verwijderen?',
  'bankruptcy.removed': 'Verwijderd.',
  'bankruptcy.paper': 'Overzicht voor de aangifte',
  'bankruptcy.state.closed': 'Afgesloten op {day}',
  'bankruptcy.state.entered': 'Aangifte gedaan op {day}',
  'bankruptcy.state.no-day': 'Laatste dag nog invullen',
  'bankruptcy.state.open': 'Aangifte ten laatste op {day}',
  'bankruptcy.state.passed': 'De laatste dag was {day}',
  'bankruptcy.judged': 'vonnis van {day}',
  'bankruptcy.total': 'Samen {amount}',
  'bankruptcy.totalWithout': 'Samen {amount}, regels zonder bedrag: {count}',
  'bankruptcy.noAmount': 'nog geen bedrag',
  'bankruptcy.late':
    'Een late aangifte deelt alleen nog in wat niet verdeeld is, op eigen kosten. Dat recht eindigt zodra de schuldeisers opgeroepen worden voor de slotvergadering, en in de regel ten laatste één jaar na het vonnis, rond {day}. Bel je advocaat nu.',
  'bankruptcy.lateOver':
    'Eén jaar na het vonnis eindigt in de regel het recht op een late aangifte. Dat was rond {day}. Er zijn enkele uitzonderingen, bijvoorbeeld als een andere rechtbank over je vordering besliste. Bel je advocaat.',
  'bankruptcy.source':
    'Wetboek van economisch recht, art. XX.155, § 1, XX.156, XX.165, tweede tot vierde lid, en XX.194. Niet nagekeken door een specialist.',
  'bankruptcy.vat':
    'Btw op een factuur die je klant niet meer betaalt, kun je soms terugvragen. Bij een faillissement ontstaat dat recht op de dag van het vonnis (koninklijk besluit nr. 4, art. 3). Vraag je boekhouder wat je daarvoor moet doen.',
  'bankruptcy.doc.title': 'Schuldvordering in het faillissement van {name}',
  'bankruptcy.doc.creditor': 'Schuldeiser',
  'bankruptcy.doc.ownNumber': 'Ondernemingsnummer van de schuldeiser',
  'bankruptcy.doc.partyNumber': 'Ondernemingsnummer van de gefailleerde',
  'bankruptcy.doc.toComplete': '[aan te vullen]',
  'bankruptcy.doc.attach':
    'Voeg bij de aangifte: de facturen, de bestelling of offerte, en bewijs van het werk en de leveringen.',
  'bankruptcy.doc.state':
    'Vermeld in de aangifte ook je zetel of woonplaats, en elk voorrecht, elke hypotheek of zekerheid. Zonder die gegevens kan de curator de vordering verwerpen of als gewone vordering behandelen (art. XX.156). Staat een particulier persoonlijk borg, noem dan naam en adres in de aangifte of binnen drie maanden na het vonnis, anders is die bevrijd.',
  'bankruptcy.failed': 'Dat lukte niet. Kijk de velden na en probeer opnieuw.',
  'bankruptcy.error.switched-off': 'Dossiers bij een faillissement staan uit bij Bedrijfskeuzes.',
  'bankruptcy.error.stale-version':
    'Iemand anders wijzigde dit dossier intussen. Het is opnieuw geladen.',
  'bankruptcy.error.too-many-records': 'Er zijn 500 dossiers, het hoogste aantal.',
  'bankruptcy.error.not-after-today': 'Deze dag mag niet na vandaag vallen.',
  'bankruptcy.error.before-judgment': 'Een dag valt voor het vonnis.',
  'bankruptcy.error.company-number': 'Dat ondernemingsnummer klopt niet.',
  // After handover (BC64, BC65, BC68, BC76).
  'paper.print': 'Afdrukken',
  'records.error.off':
    'Het bedrijf houdt dit niet bij in Flie. Een beheerder kan het aanzetten bij Instellingen, Bedrijfskeuzes.',
  'records.error.full': 'De lijst is vol. Verwijder eerst iets ouds.',
  'records.error.future': 'Deze dag kan niet in de toekomst liggen.',
  'records.error.order': 'De dagen staan niet in de juiste volgorde.',
  'records.error.required': 'Er ontbreekt iets. Kijk het formulier na.',
  'records.unknown': 'Niet bekend',
  'records.remove': 'Verwijderen',
  'records.saved': 'Bewaard.',
  'records.removed': 'Verwijderd.',
  'certificates.endsOn': 'Laatste dag van de garantie',
  'acceptance.title': 'Oplevering en waarborgtermijnen',
  'acceptance.hint':
    'Noteer wanneer het werk is opgeleverd. Flie rekent uit wat daaruit volgt, als advies, en beslist niets.',
  'acceptance.dates': 'Datums',
  'acceptance.public':
    'Dit is een overheidsopdracht: de opleveringen staan bij de overheidsopdracht en worden hier getoond.',
  'acceptance.takeOver': 'Datums overnemen uit de lijst van de wet-Breyne',
  'acceptance.contractOn': 'Dag waarop het contract is getekend',
  'acceptance.contractHint':
    'Contracten vanaf 1 september 2027 volgen het nieuwe Burgerlijk Wetboek.',
  'acceptance.count': 'Opleveringen in het contract',
  'acceptance.count.one': 'Eén oplevering',
  'acceptance.count.two': 'Voorlopige en definitieve',
  'acceptance.provisional': 'Voorlopige oplevering',
  'acceptance.final': 'Definitieve oplevering',
  'acceptance.single': 'Oplevering',
  'acceptance.reserved': 'Waren er opmerkingen?',
  'acceptance.reserved.no': 'Nee, aanvaard zonder voorbehoud',
  'acceptance.reserved.yes': 'Ja, aanvaard met voorbehoud',
  'acceptance.reservations': 'Opmerkingen',
  'acceptance.reservationsHint': 'Beschrijf het werk, geen personen.',
  'acceptance.guarantee': 'Einde van de waarborg in het contract',
  'acceptance.guaranteeHint': 'Neem die over uit het contract. Flie raadt ze niet.',
  'acceptance.follows': 'Wat daaruit volgt',
  'acceptance.law':
    'Bronnen: oud Burgerlijk Wetboek, art. 1792 en 2270; Burgerlijk Wetboek, art. 7.4.56 en 7.4.57, voor contracten vanaf 1 september 2027; voor overheidsopdrachten het koninklijk besluit van 14 januari 2013, art. 84; wet-Breyne, art. 9. Advies, niet nagekeken door een specialist.',
  'acceptance.paper': 'Verslag van oplevering',
  'acceptance.paperHint':
    'Druk het af, vul het in op de werf en teken het met de klant. De open opleverpunten van het project staan erop.',
  'acceptance.paperKind': 'Soort oplevering',
  'acceptance.until': 'tot en met {date}',
  'acceptance.state.ended': 'Voorbij',
  'acceptance.state.soon': 'Loopt bijna af',
  'acceptance.tenYears': 'Tienjarige aansprakelijkheid voor de stabiliteit',
  'acceptance.breyne': 'Definitieve oplevering volgens de wet-Breyne',
  'acceptance.breyneFrom': 'Niet vóór {date}: een jaar na de voorlopige',
  'acceptance.warranty': 'Garantie: {name}',
  'acceptance.ten.noDay': 'Noteer een oplevering om te zien tot wanneer.',
  'acceptance.ten.contract': 'Noteer de dag van het contract: die bepaalt welke wet geldt.',
  'acceptance.ten.notYet': 'Loopt vanaf de definitieve oplevering, die niet genoteerd is.',
  'acceptance.ten.old':
    'Tot {until}, geteld vanaf {from} op {start}. Het oud Burgerlijk Wetboek zegt niet vanaf welke oplevering: vraag het je adviseur.',
  'acceptance.ten.new':
    'Gebreken die blijken tot {until}, geteld vanaf {from} op {start}. Een vordering kan tot {claim}.',
  'acceptance.ten.public':
    'Tot {until}, geteld vanaf de voorlopige oplevering op {start}, als het koninklijk besluit van 14 januari 2013 geldt (art. 84, § 2) en je opdrachtdocumenten niets anders bepalen.',
  'acceptance.ten.publicNew':
    'Het nieuwe Burgerlijk Wetboek telt vanaf de definitieve oplevering, het koninklijk besluit vanaf de voorlopige. Vraag je adviseur welke dag telt.',
  'acceptance.ten.from.provisional': 'de voorlopige oplevering',
  'acceptance.ten.from.final': 'de definitieve oplevering',
  'acceptance.ten.from.single': 'de oplevering',
  'acceptance.confirmRemove': 'De genoteerde datums van dit project verwijderen?',
  'acceptance.doc.provisional': 'Verslag van voorlopige oplevering',
  'acceptance.doc.final': 'Verslag van definitieve oplevering',
  'acceptance.doc.single': 'Verslag van oplevering',
  'acceptance.doc.contractor': 'Aannemer: {name}',
  'acceptance.doc.client': 'Opdrachtgever: {name}',
  'acceptance.doc.works': 'Werken: {name}',
  'acceptance.doc.contract': 'Contract van: {date}',
  'acceptance.doc.visit': 'De partijen bezochten de werken samen op {date}.',
  'acceptance.doc.without': 'De opdrachtgever aanvaardt de werken zonder voorbehoud.',
  'acceptance.doc.with': 'De opdrachtgever aanvaardt de werken met dit voorbehoud:',
  'acceptance.doc.refused': 'De opdrachtgever weigert de oplevering, omdat: {reason}',
  'acceptance.doc.repairBy': 'De aannemer werkt de opmerkingen weg tegen: {date}',
  'acceptance.doc.signClient': 'Handtekening van de opdrachtgever',
  'acceptance.doc.signContractor': 'Handtekening van de aannemer',
  'acceptanceRecords.title': 'Verslagen van oplevering',
  'acceptanceRecords.hint':
    'Voor alle werken samen, of per fase of gebouw. Een verslag verandert achteraf niet; verwijder een fout verslag en maak een nieuw. Flie geeft er geen juridisch gevolg aan.',
  'acceptanceRecords.none': 'Nog geen verslag.',
  'acceptanceRecords.whole': 'Alle werken samen',
  'acceptanceRecords.record': 'Bewaard verslag van oplevering',
  'acceptanceRecords.open': 'Toon het verslag',
  'acceptanceRecords.use': 'Gebruik deze dag hierboven',
  'acceptanceRecords.outcome': 'Resultaat',
  'acceptanceRecords.outcome.without': 'Aanvaard',
  'acceptanceRecords.outcome.with': 'Aanvaard met voorbehoud',
  'acceptanceRecords.outcome.refused': 'Geweigerd',
  'acceptanceRecords.says.without': 'De opdrachtgever aanvaardt de werken zonder voorbehoud.',
  'acceptanceRecords.says.with': 'De opdrachtgever aanvaardt de werken met dit voorbehoud:',
  'acceptanceRecords.says.refused': 'De opdrachtgever weigert de oplevering, omdat:',
  'acceptanceRecords.paper': 'op papier getekend, zoals het kantoor het noteerde',
  'acceptanceRecords.screen': 'op het scherm getekend',
  'acceptanceRecords.signedAt': 'Getekend op {time}.',
  'acceptanceRecords.digest': 'Controlecode: {digest}',
  'acceptanceRecords.day': 'Dag van het gezamenlijke bezoek: {date}',
  'acceptanceRecords.visit': 'Dag van het gezamenlijke bezoek',
  'acceptanceRecords.new': 'Maak een verslag',
  'acceptanceRecords.part': 'Fase of gebouw',
  'acceptanceRecords.partHint': 'Laat leeg voor alle werken samen.',
  'acceptanceRecords.reason': 'Reden van de weigering',
  'acceptanceRecords.snags': 'Open opleverpunten voor het verslag',
  'acceptanceRecords.toSign': 'Teken op dit scherm',
  'acceptanceRecords.fromPaper': 'Bewaar: op papier getekend',
  'acceptanceRecords.noKey':
    'Tekenen op het scherm vraagt de sleutel die persoonsgegevens versleutelt. De beheerder van de installatie stelt die in.',
  'acceptanceRecords.check': 'Lees dit samen en teken dan',
  'acceptanceRecords.name': 'Naam',
  'acceptanceRecords.privacy':
    'Het bedrijf bewaart beide namen en handtekeningen versleuteld bij dit project, als bewijs van de oplevering. Een beheerder kan ze verwijderen.',
  'acceptanceRecords.missing': 'Beide namen en beide handtekeningen zijn nodig.',
  'acceptanceRecords.back': 'Terug naar het formulier',
  'acceptanceRecords.confirmRemove':
    'Dit verslag met de handtekeningen verwijderen? Dit kan niet ongedaan worden gemaakt.',
  'afterSales.title': 'Klachten en herstellingen',
  'afterSales.hint': 'Wat klanten na de oplevering melden, wat er dan gebeurt en tegen wanneer.',
  'afterSales.off': 'Het bedrijf houdt klachten en herstellingen niet bij in Flie.',
  'afterSales.list': 'Meldingen',
  'afterSales.show': 'Toon',
  'afterSales.show.open': 'Open',
  'afterSales.show.closed': 'Gesloten',
  'afterSales.show.all': 'Alle',
  'afterSales.late': 'Te laat',
  'afterSales.none': 'Niets te tonen.',
  'afterSales.kept':
    'Een gesloten melding wordt na {years} jaar verwijderd, met de foto’s. Een open melding blijft.',
  'afterSales.add': 'Melding noteren',
  'afterSales.reported': 'gemeld op {date}',
  'afterSales.repeat': 'Opnieuw gemeld',
  'afterSales.site': 'Werf',
  'afterSales.site.none': 'Niet in Flie: typ het adres',
  'afterSales.site.archived': '{name} (gearchiveerd)',
  'afterSales.place': 'Adres van het werk',
  'afterSales.reportedOn': 'Gemeld op',
  'afterSales.reportedBy': 'Gemeld door',
  'afterSales.description': 'Wat er mis is',
  'afterSales.descriptionHint': 'Beschrijf het werk, geen personen.',
  'afterSales.basis': 'Wie betaalt',
  'afterSales.basisHint': 'Je eigen beslissing: Flie zegt niet of een waarborg geldt.',
  'afterSales.basis.undecided': 'Nog niet beslist',
  'afterSales.basis.guarantee': 'Onder waarborg',
  'afterSales.basis.paid': 'De klant betaalt',
  'afterSales.state': 'Status',
  'afterSales.state.new': 'Nieuw',
  'afterSales.state.planned': 'Gepland',
  'afterSales.state.waiting': 'Wacht op iemand',
  'afterSales.state.done': 'Opgelost',
  'afterSales.state.refused': 'Geweigerd',
  'afterSales.closedOn': 'Gesloten op',
  'afterSales.nextStep': 'Volgende stap',
  'afterSales.nextBy': 'Volgende stap tegen',
  'afterSales.refusal': 'Waarom geweigerd',
  'afterSales.repeatOf': 'Hetzelfde gebrek als',
  'afterSales.repeat.none': 'Een eerste melding',
  'afterSales.employer': 'Betrokken onderaannemer',
  'afterSales.employer.none': 'Geen',
  'afterSales.supplier': 'Betrokken leverancier',
  'afterSales.supplierReference': 'Dossiernummer bij de leverancier',
  'afterSales.gone': 'Deze melding bestaat niet meer.',
  'afterSales.guarantee': 'Waarborg',
  'afterSales.guaranteeHint':
    'Dit zijn de dagen die bij het project genoteerd staan. Of een waarborg geldt, hangt af van het gebrek en het contract: vraag bij twijfel je adviseur.',
  'afterSales.fact.contract-within':
    'Gemeld vóór het einde van de waarborg in het contract ({date}).',
  'afterSales.fact.contract-after': 'Gemeld na het einde van de waarborg in het contract ({date}).',
  'afterSales.fact.ten-within':
    'Gemeld binnen tien jaar na de laatste genoteerde oplevering ({date}). Dat telt voor gebreken die de stabiliteit bedreigen.',
  'afterSales.fact.ten-after':
    'Gemeld meer dan tien jaar na de laatste genoteerde oplevering ({date}).',
  'afterSales.fact.nothing': 'Voor dit werk staat geen oplevering of waarborgtermijn genoteerd.',
  'afterSales.repeats': 'Meldingen van hetzelfde gebrek',
  'afterSales.facts': 'Gegevens',
  'afterSales.photos': 'Foto’s',
  'afterSales.photosHint': 'Hoogstens {count}. Toon het gebrek, geen personen.',
  'afterSales.photoAlt': 'Foto {number}',
  'afterSales.confirmPhoto': 'Deze foto verwijderen?',
  'afterSales.repair': 'Herstelling',
  'afterSales.repairNoSite': 'Kies hierboven een werf om de herstelling in Flie te plannen.',
  'afterSales.archived': 'Deze werf is gearchiveerd. Zet ze terug om er werk te plannen.',
  'afterSales.restore': 'Werf terugzetten',
  'afterSales.confirmRestore':
    'Deze werf terugzetten? Er kunnen dan weer medewerkers gepland worden.',
  'afterSales.error.archived': 'De werf of het project is gearchiveerd. Zet die eerst terug.',
  'afterSales.make': 'Maken uit deze melding',
  'afterSales.make.visit': 'Een bezoek aan de klant',
  'afterSales.make.order': 'Een werkbon',
  'afterSales.make.snag': 'Een opleverpunt',
  'afterSales.makeOn': 'Dag',
  'afterSales.makeIt': 'Maken',
  'afterSales.made.visit': 'Er is een bezoek gepland. Zie de pagina van de werf.',
  'afterSales.made.order': 'Er is een werkbon. Zie de pagina van de werf.',
  'afterSales.made.snag': 'Er is een opleverpunt genoteerd. Zie de pagina van de werf.',
  'afterSales.workTitle': 'Herstelling: {text}',
  'afterSales.snagPlace': 'Gemeld na oplevering',
  'afterSales.papers': 'Papieren',
  'afterSales.paper': 'Papier',
  'afterSales.paper.receipt': 'Ontvangstbevestiging voor de klant',
  'afterSales.paper.report': 'Bezoekverslag om te tekenen',
  'afterSales.paper.letter': 'Brief aan de onderaannemer of leverancier',
  'afterSales.removeTitle': 'Deze melding verwijderen',
  'afterSales.removeHint':
    'De foto’s gaan mee weg. Een bezoek, werkbon of opleverpunt dat ervan gemaakt is, blijft.',
  'afterSales.confirmRemove': 'Deze melding en de foto’s verwijderen?',
  'afterSales.doc.to': 'Aan: {name}',
  'afterSales.doc.customer': 'Klant: {name}',
  'afterSales.doc.place': 'Plaats: {place}',
  'afterSales.doc.reported': 'Gemeld op: {date}',
  'afterSales.doc.reference': 'Je referentie: {reference}',
  'afterSales.doc.received':
    'We hebben je melding ontvangen. Deze bevestiging zegt niet wie verantwoordelijk is of wie betaalt.',
  'afterSales.doc.next': 'Volgende stap: {step}, tegen {date}.',
  'afterSales.doc.found': 'Vastgesteld ter plaatse: {text}',
  'afterSales.doc.done': 'Uitgevoerd werk: {text}',
  'afterSales.doc.left': 'Nog te doen: {text}',
  'afterSales.doc.signCustomer': 'Handtekening van de klant',
  'afterSales.doc.signCompany': 'Handtekening van het bedrijf',
  'afterSales.doc.passOn':
    'De klant heeft ons dit gebrek gemeld. Het gaat over jouw werk of product. Bekijk het en laat ons tegen {date} weten wat je zult doen. We behouden al onze rechten voor.',
  'held.title': 'Ingehouden geld en waarborgen',
  'held.hint':
    'Wat anderen van je bedrijf inhouden, wat jij van onderaannemers inhoudt, en wanneer je het kunt terugvragen.',
  'held.list': 'Bedragen',
  'held.project': 'Project',
  'held.project.all': 'Alle projecten',
  'held.project.choose': 'Kies een project',
  'held.side': 'Wiens geld',
  'held.side.ours': 'Ingehouden van ons bedrijf',
  'held.side.theirs': 'Ingehouden van een onderaannemer',
  'held.sum': 'Nog ingehouden: {amount}',
  'held.none': 'Niets genoteerd.',
  'held.publicHint':
    'De borgtocht van een overheidsopdracht blijft bij de overheidsopdracht, op de kaart van het project.',
  'held.add': 'Bedrag noteren',
  'held.party': 'Andere partij',
  'held.partyHint': 'Wie het geld inhoudt, of van wie jij het inhoudt.',
  'held.form': 'Vorm',
  'held.form.money': 'Ingehouden geld',
  'held.form.bank-guarantee': 'Bankwaarborg',
  'held.form.insurance': 'Borgtochtverzekering',
  'held.form.deposit': 'Geld in bewaring',
  'held.amount': 'Bedrag in euro',
  'held.amountWrong': 'Typ een bedrag zoals 1250,50.',
  'held.invoice': 'Ingehouden van factuur',
  'held.invoiceHint':
    'De uitgereikte factuur die niet volledig betaald is. Flie laat dit bedrag dan weg uit een herinnering.',
  'held.invoice.none': 'Geen factuur',
  'held.fromInvoice': 'Ingehouden van factuur {number}',
  'held.rule': 'Wanneer het vrijkomt',
  'held.rule.contract': 'Zoals het contract zegt',
  'held.rule.breyne': 'Wet-Breyne: de helft bij elke oplevering',
  'held.ruleHint':
    'Voor een aannemer die voor deze werken aan de erkenningseisen voldoet en een woning bouwt of verkoopt aan een particulier (wet-Breyne, art. 12). Anders geldt een voltooiingswaarborg.',
  'held.condition': 'Voorwaarde in het contract',
  'held.conditionHint': 'Bijvoorbeeld: de helft bij de voorlopige oplevering.',
  'held.conditionIs': 'Voorwaarde: {text}',
  'held.reference': 'Referentie',
  'held.heldOn': 'Ingehouden sinds',
  'held.endsOn': 'Waarborg loopt af op',
  'held.endsOnHint': 'Alleen als het document een laatste dag noemt.',
  'held.ends': 'Loopt af op {date}',
  'held.left': 'Nog ingehouden: {left} van {total}',
  'held.canAsk': 'Je kunt {amount} terugvragen ({part}, genoteerd op {date}).',
  'held.breyneHint':
    'KB van 21 oktober 1971, art. 3: de koper geeft elke helft vrij binnen vijftien dagen na de aanvraag. Daarna is interest verschuldigd; de wettelijke rentevoet telt, en Flie toont ze bij elke late aanvraag. Niet nagekeken door een specialist.',
  'held.releases': 'Aanvragen tot vrijgave',
  'held.releases.none': 'Geen aanvraag genoteerd.',
  'held.part': 'Voor',
  'held.part.provisional': 'voorlopige oplevering',
  'held.part.final': 'definitieve oplevering',
  'held.part.other': 'een andere reden',
  'held.askedOn': 'Gevraagd op',
  'held.asked': 'gevraagd op {date}',
  'held.released': 'vrijgegeven op {date}',
  'held.releaseBy': 'verwacht tegen {date}',
  'held.late': 'De vijftien dagen liepen af op {date} zonder vrijgave.',
  'held.addRelease': 'Aanvraag noteren',
  'held.releasedToday': 'Vandaag vrijgegeven',
  'held.confirmRelease': 'Deze aanvraag verwijderen?',
  'held.letter': 'Aanvraag tot vrijgave van de waarborg',
  'held.letterHint':
    'Druk ze af, kijk ze na en verstuur ze zelf. Noteer hierboven de dag van verzending.',
  'held.change': 'Gegevens wijzigen',
  'held.remove': 'Dit bedrag verwijderen',
  'held.confirmRemove': 'Dit bedrag en de aanvragen verwijderen?',
  'held.error.above': 'De aanvragen samen zijn hoger dan het ingehouden bedrag.',
  'held.error.below': 'Het bedrag kan niet lager zijn dan wat al gevraagd is.',
  'held.doc.to': 'Aan: {name}',
  'held.doc.works': 'Werken: {name}',
  'held.doc.reference': 'Referentie: {reference}',
  'held.doc.invoice': 'Factuur: {number}',
  'held.doc.ask': 'We vragen je {amount} van de waarborg vrij te geven.',
  'held.doc.ask.provisional':
    'De voorlopige oplevering vond plaats op {date}. We vragen je {amount} van de waarborg vrij te geven.',
  'held.doc.ask.final':
    'De definitieve oplevering vond plaats op {date}. We vragen je {amount} van de waarborg vrij te geven.',
  'held.doc.breyne':
    'Volgens artikel 3 van het koninklijk besluit van 21 oktober 1971 geef je deze vrijgave door aan de Deposito- en Consignatiekas binnen vijftien dagen na deze aanvraag.',
  'held.doc.contract': 'Het contract zegt: {text}',
  'contracts.title': 'Onderhoudscontracten',
  'contracts.hint':
    'Welk contract vanzelf verlengt, en tegen wanneer je de klant verwittigt. Flie verstuurt en verlengt niets.',
  'contracts.list': 'Contracten',
  'contracts.none': 'Geen contract genoteerd.',
  'contracts.add': 'Contract noteren',
  'contracts.site': 'Werf',
  'contracts.site.choose': 'Kies een werf',
  'contracts.label': 'Waarover het gaat',
  'contracts.labelHint': 'Bijvoorbeeld: jaarlijks onderhoud van de ketel.',
  'contracts.reference': 'Contractnummer',
  'contracts.customer': 'Klant',
  'contracts.kind': 'Soort klant',
  'contracts.kindHint':
    'De regels over herinnering en opzegging van art. VI.91 (Wetboek van economisch recht) beschermen consumenten. Tussen ondernemingen wordt een beding dat stilzwijgend verlengt zonder redelijke opzegtermijn vermoed onrechtmatig te zijn (art. VI.91/5, 2°). Vraag voor een vereniging van mede-eigenaars uw adviseur welke regels gelden.',
  'contracts.kind.consumer': 'Consument',
  'contracts.kind.business': 'Onderneming',
  'contracts.startsOn': 'Begint op',
  'contracts.endsOn': 'Loopt af op',
  'contracts.endsOnHint': 'Leeg voor een contract zonder einddatum.',
  'contracts.renewal': 'Verlengt vanzelf met zoveel maanden',
  'contracts.renewalHint': 'Leeg als het niet vanzelf verlengt.',
  'contracts.objectBy': 'Laatste dag waarop de klant de verlenging kan weigeren',
  'contracts.objectByHint': 'Neem die over uit het contract. Flie raadt ze niet.',
  'contracts.remindedOn': 'Klant verwittigd op',
  'contracts.notice': 'Opzegtermijn na een verlenging, in maanden',
  'contracts.endedOn': 'Stopgezet op',
  'contracts.endedOnHint': 'Alleen als het contract definitief is gestopt.',
  'contracts.billingMonths': 'Facturatie om de … maanden',
  'contracts.billingHint':
    'Geteld vanaf het begin van het contract. Laat leeg als je hier geen facturen maakt.',
  'contracts.price': 'Prijs per periode, zonder btw',
  'contracts.invoices': 'Facturen per periode',
  'contracts.invoices.noPrice':
    'Vul hieronder in hoe vaak je factureert en de prijs van één periode. Dan kun je hier de facturen maken.',
  'contracts.invoices.hint':
    'De laatste twaalf periodes en de volgende. Flie maakt een ontwerp; jij kijkt het na en reikt het uit.',
  'contracts.invoices.noProject':
    'Een factuur hoort bij een project. Zet deze werf eerst onder een project.',
  'contracts.invoices.noCustomer': 'Vul eerst de klant in.',
  'contracts.invoices.short': 'Het contract stopt voor deze periode om is: kijk de prijs na.',
  'contracts.invoices.period': '{from} tot en met {to}',
  'contracts.invoices.draft': 'Ontwerp',
  'contracts.invoices.open': 'Geen factuur',
  'contracts.invoices.make': 'Ontwerp maken',
  'contracts.invoices.makeFor': 'Ontwerp maken voor {period}',
  'contracts.invoices.prepare': 'Factuur maken',
  'contracts.invoices.taxHint': 'Eén periode kost {price} zonder btw.',
  'draftInvoice.tax': 'Btw-tarief',
  'draftInvoice.chooseTax': 'Kies een btw-tarief',
  'draftInvoice.customer': 'Klant op de factuur',
  'contracts.next.none': 'Geen einddatum genoteerd',
  'contracts.next.remind': 'Verwittig de klant tegen {date}',
  'contracts.next.object': 'De klant kan weigeren tot {date}',
  'contracts.next.ends': 'Loopt af op {date}',
  'contracts.next.renewed': 'Liep af op {date}: noteer de verlenging of het einde',
  'contracts.next.stopped': 'Stopgezet op {date}',
  'contracts.advice.unknown':
    'Noteer de soort klant en de laatste dag om te weigeren om te zien of een verwittiging nodig is.',
  'contracts.advice.duty':
    'Verwittig deze consument uiterlijk op {date}, op papier of per e-mail: vijftien dagen vóór de laatste dag om te weigeren (Wetboek van economisch recht, art. VI.91, § 1/1).',
  'contracts.advice.unclear':
    'De plicht om een consument te verwittigen begint op 1 mei 2027. De wet zegt niet of ze deze verlenging al omvat. Verwittigen tegen {date} is de voorzichtige keuze; vraag het je adviseur.',
  'contracts.advice.not-yet':
    'Een verwittiging is nog niet verplicht: die plicht begint op 1 mei 2027. Verwittigen tegen {date} blijft een goede gewoonte.',
  'contracts.advice.dayOff':
    'Die dag valt in het weekend of op een feestdag, dus verstuur het vroeger.',
  'contracts.advice.sent': 'Verwittigd op {date}.',
  'contracts.advice.sentLate': 'Verwittigd op {date}, na die dag.',
  'contracts.advice.notice':
    'Na een verlenging is de opzegtermijn van een consument hoogstens twee maanden (art. VI.91, § 2). Dit contract vraagt meer.',
  'contracts.advice.clause':
    'In een contract met een consument staat het beding over de verlenging vetgedrukt, in een kader los van de tekst, op de voorkant van de eerste bladzijde (art. VI.91, § 1). Niet nagekeken door een specialist.',
  'contracts.remindedToday': 'Klant vandaag verwittigd',
  'contracts.renewed': 'Verlengd: nieuw einde {date}',
  'contracts.appliances': 'Toestellen op deze werf',
  'contracts.appliances.none': 'Hier is geen toestel genoteerd.',
  'contracts.papers': 'Papieren over de verlenging',
  'contracts.papersHint':
    'Ontwerpen op basis van de genoteerde gegevens. Kijk ze na, vul ze aan en verstuur ze zelf.',
  'contracts.paper': 'Papier',
  'contracts.paper.letter': 'Verwittiging aan de klant',
  'contracts.paper.clause': 'Beding voor de eerste bladzijde',
  'contracts.doc.title': 'Je contract wordt verlengd',
  'contracts.doc.about': 'Contract: {label}, nummer {reference}',
  'contracts.doc.renews':
    'Dit contract loopt af op {end}. Het wordt dan stilzwijgend verlengd met {months} maanden, tenzij je je op tijd verzet.',
  'contracts.doc.object': 'Je kunt je verzetten tot uiterlijk {object}, op deze manier: {how}',
  'contracts.doc.after':
    'Na de verlenging kun je het contract op elk moment zonder vergoeding opzeggen, met de opzegtermijn uit het contract: {notice} maanden, en nooit meer dan twee.',
  'contracts.change': 'Gegevens wijzigen',
  'contracts.remove': 'Dit contract verwijderen',
  'contracts.confirmRemove': 'Dit contract uit Flie verwijderen?',
  'handoverReminder.title': 'Na de oplevering',
  'handoverReminder.afterSales': 'Open klachten en herstellingen: {count}',
  'handoverReminder.afterSalesLate':
    'Open klachten en herstellingen: {count}, waarvan te laat: {late}',
  'handoverReminder.guarantee': '{project}: de waarborg in het contract loopt af op {date}',
  'handoverReminder.warranty': '{project}: garantie {name} loopt af op {date}',
  'handoverReminder.held': 'Ingehouden bedragen die aandacht vragen: {count}',
  'choices.afterSales.title': 'Klachten en herstellingen na oplevering',
  'choices.afterSales.question':
    'Houdt het bedrijf klachten en herstellingen van klanten bij in Flie?',
  'choices.afterSales.off': 'Nee: het kantoor volgt ze elders op',
  'choices.afterSales.on': 'Ja: beheerders noteren ze in Flie',
  'choices.afterSales.what':
    'Wat er mis is en waar, wie het meldde, foto’s, de volgende stap, en de betrokken onderaannemer of leverancier. Alleen beheerders zien het.',
  'choices.afterSales.law':
    'Geen enkele gelezen tekst vraagt een bedrijf zo’n dossier bij te houden. Het bevat persoonsgegevens, dus beslist het bedrijf.',
  'choices.afterSales.link': 'Klachten en herstellingen openen',
  'choices.afterSales.years': 'Jaren dat een gesloten melding blijft',
  'choices.afterSales.yearsHint':
    'Van 1 tot 11. Oudere gesloten meldingen worden ’s nachts met hun foto’s verwijderd, ook als dit uit staat.',
  'office.empty': 'Niet ingevuld',
  'office.number': 'Dit is geen getal dat Flie kan lezen.',
  'office.change': 'Wijzigen',
  'office.changeOne': '{name} wijzigen',
  'office.remove': 'Verwijderen',
  'office.removeOne': '{name} verwijderen',
  'office.confirmRemove': '{name} verwijderen? Dit kan niet ongedaan worden gemaakt.',
  'office.saved': 'Opgeslagen.',
  'office.removed': 'Verwijderd.',
  'office.print': 'Afdrukken',
  'office.dayOff': 'Een weekenddag of feestdag: kijk na hoe uw contract die telt.',
  'office.error.switched-off':
    'Uw bedrijf houdt dit niet bij in Flie. Zet het aan bij Keuzes van het bedrijf.',
  'office.error.stale-version':
    'Iemand anders heeft dit intussen gewijzigd. Het formulier toont nu de huidige versie.',
  'office.error.too-many-records': 'De lijst is vol. Verwijder regels die u niet meer nodig hebt.',
  'office.error.too-many-photos': 'Een dossier bevat hoogstens 20 foto’s.',
  'office.error.already-recorded': 'Dit is al genoteerd.',
  'office.error.unknown': 'Iets wat u koos, bestaat niet meer. Laad de pagina opnieuw.',
  'office.error.order': 'De dagen staan in de verkeerde volgorde.',
  'office.error.not-after-today': 'Een dag die al voorbij is, kan niet na vandaag liggen.',
  'office.error.not-allowed': 'Huurgegevens horen alleen bij iets dat gehuurd of geleaset is.',
  'office.error.one-of': 'Kies één plaats: een werf of een voertuig.',
  'office.error.date': 'Deze dag bestaat niet.',
  'office.error.storage-budget': 'De opslagruimte voor foto’s is vol.',
  'office.error.demo-disabled': 'De demo bewaart geen foto’s.',
  'office.reminder': 'Het kantoor heeft data om na te kijken:',
  'office.due.papers': 'Bedrijfspapieren die aflopen of opgezegd moeten worden: {count}',
  'office.due.tasks': 'Jaarlijkse taken die niet afgevinkt zijn: {count}',
  'office.due.tools': 'Gereedschap met een einde van huur of een keuringsdag: {count}',
  'office.due.damage': 'Schadedossiers waarop de verzekeraar wacht: {count}',
  'companyPapers.title': 'Bedrijfspapieren',
  'companyPapers.hint':
    'Verzekeringen, huur, erkenning en contracten, met de dag waarop ze eindigen en de laatste dag om op te zeggen. Typ de dagen over van het papier: Flie berekent geen termijn.',
  'companyPapers.add': 'Papier toevoegen',
  'companyPapers.changing': 'Papier wijzigen',
  'companyPapers.renewing': 'Nieuw papier toevoegen',
  'companyPapers.renews':
    'Neemt over van: {name}. Het oude papier blijft in de lijst van vroegere papieren.',
  'companyPapers.kind': 'Soort papier',
  'companyPapers.kind.insurance': 'Verzekering',
  'companyPapers.kind.lease': 'Huur of leasing',
  'companyPapers.kind.recognition': 'Erkenning of registratie',
  'companyPapers.kind.contract': 'Contract',
  'companyPapers.kind.permit': 'Vergunning',
  'companyPapers.kind.other': 'Andere',
  'companyPapers.name': 'Naam',
  'companyPapers.otherParty': 'Verzekeraar, verhuurder of overheid',
  'companyPapers.otherPartyHint': 'Het bedrijf of de dienst, niet de naam van een persoon.',
  'companyPapers.reference': 'Polis- of contractnummer',
  'companyPapers.startsOn': 'Begint op',
  'companyPapers.endsOn': 'Eindigt op',
  'companyPapers.endsOnHint': 'Laat leeg als er geen einde is.',
  'companyPapers.noticeBy': 'Laatste dag om op te zeggen',
  'companyPapers.noticeByHint': 'Zoals het papier zegt.',
  'companyPapers.keptAt': 'Waar het papier ligt',
  'companyPapers.sentTo': 'Kopie gestuurd naar',
  'companyPapers.sentOn': 'Kopie gestuurd op',
  'companyPapers.closedOn': 'Afgesloten op',
  'companyPapers.closedOnHint':
    'Als het stopgezet is of niet meer nodig is. Flie herinnert er dan niet meer aan.',
  'companyPapers.list': 'Papieren',
  'companyPapers.none': 'Geen papieren.',
  'companyPapers.past': 'Afgesloten of vernieuwde papieren: {count}',
  'companyPapers.renew': 'Vernieuwen',
  'companyPapers.mark.closed': 'Afgesloten',
  'companyPapers.mark.renewed': 'Vernieuwd',
  'companyPapers.mark.ended': 'Afgelopen',
  'companyPapers.mark.noticePassed': 'Opzegdag voorbij',
  'companyPapers.mark.noticeSoon': 'Opzegdag nadert',
  'companyPapers.mark.endsSoon': 'Eindigt binnenkort',
  'companyPapers.noEnd': 'geen einde',
  'companyPapers.endsShown': 'eindigt op {date}',
  'companyPapers.noticeShown': 'opzeggen tegen {date}',
  'companyPapers.keptShown': 'ligt: {place}',
  'companyPapers.sentShown': 'Kopie gestuurd naar {to} op {date}',
  'companyPapers.sentToHint': 'Het bedrijf of kantoor volstaat; geen privéadres.',
  'companyPapers.sentNoDay': 'Kopie gestuurd naar {to}',
  'companyPapers.hadOld': 'Had het vorige papier: {to}. Nog geen kopie van dit papier genoteerd.',
  'companyPapers.sentToday': 'Vandaag gestuurd',
  'companyPapers.sentTodayTo': 'Kopie vandaag gestuurd naar {to}',
  'companyPapers.addCopy': 'Kopie noteren',
  'companyPapers.removeCopy': 'De kopie naar {to} verwijderen',
  'companyPapers.copies': 'Wie een kopie van uw verzekering vraagt',
  'companyPapers.copies.tenYear':
    'Woningen met tienjarige aansprakelijkheid: het attest gaat naar de klant en de architect voor het werk begint.',
  'companyPapers.copies.public':
    'Overheidswerken: bewijs van verzekering binnen 30 dagen na het sluiten van de opdracht, en binnen 15 dagen als de aanbesteder erom vraagt.',
  'companyPapers.copies.source':
    'Wet van 31 mei 2017, art. 12; koninklijk besluit van 14 januari 2013, art. 24. Niet nagekeken door een specialist.',
  'officeYear.title': 'Het kantoorjaar',
  'officeYear.hint':
    'Wat elk jaar terugkomt. Vink een regel af als die klaar is, met de dag en waar het bewijs ligt.',
  'officeYear.early': '{count} van je eigen regels voor {year} moeten binnenkort klaar zijn.',
  'officeYear.early.one': '1 van je eigen regels voor {year} moet binnenkort klaar zijn.',
  'officeYear.list': 'Regels voor {year}',
  'officeYear.before': 'Terug naar {year}',
  'officeYear.after': 'Naar {year}',
  'officeYear.line.replacement-days': 'Vervangingsdagen voor feestdagen',
  'officeYear.note.replacement-days':
    'Voor de feestdagen van volgend jaar die op een zondag of vrije dag vallen. Uw cao of loonkantoor zegt hoe.',
  'officeYear.line.training-plan': 'Opleidingsplan',
  'officeYear.note.training-plan':
    'Niet elk bedrijf heeft er een nodig. Vraag uw loonkantoor of dat voor u geldt en tegen wanneer.',
  'officeYear.line.action-plan': 'Jaarlijks actieplan preventie voor volgend jaar',
  'officeYear.note.action-plan':
    'Wat het bedrijf volgend jaar aan veiligheid doet. Sommige kleine werkgevers moeten dit niet: vraag uw preventieadviseur.',
  'officeYear.line.prevention-report': 'Jaarverslag over preventie',
  'officeYear.note.prevention-report':
    'Over het jaar ervoor, klaar voor een inspecteur. Sommige kleine werkgevers moeten dit niet: vraag uw preventieadviseur.',
  'officeYear.source':
    'Codex over het welzijn op het werk, art. I.2-9 en I.2-22. Flie weet niet welke regels voor uw bedrijf verplicht zijn. Niet nagekeken door een specialist.',
  'officeYear.where': 'Kalender openen',
  'officeYear.done': 'Klaar',
  'officeYear.not-needed': 'Niet nodig',
  'officeYear.open': 'Te doen',
  'officeYear.tick': 'Afvinken',
  'officeYear.tickOne': '{name} afvinken',
  'officeYear.untick': 'Ongedaan maken',
  'officeYear.untickOne': 'Het vinkje van {name} weghalen',
  'officeYear.outcome': 'Resultaat',
  'officeYear.doneOn': 'Op',
  'officeYear.proof': 'Waar het bewijs ligt',
  'officeYear.proofHint': 'Een map of plaats, niet het bewijs zelf.',
  'officeYear.add': 'Eigen jaarlijkse regel toevoegen',
  'officeYear.changing': 'Uw regel wijzigen',
  'officeYear.name': 'Wat te doen',
  'officeYear.dueDay': 'Dag van de maand',
  'officeYear.dueMonth': 'Maand',
  'officeYear.dueHint': 'Vul de dag en de maand in, of geen van beide.',
  'officeYear.firstYear': 'Eerste jaar',
  'officeYear.lastYear': 'Laatste jaar',
  'officeYear.noDay': 'Geen dag ingevuld',
  'officeYear.dueShown': 'Tegen {date}',
  'tools.title': 'Gereedschap en gehuurde machines',
  'tools.hint':
    'Wat het bedrijf bezit of huurt, waar het is, en wanneer het teruggaat of gekeurd wordt.',
  'tools.add': 'Gereedschap of machine toevoegen',
  'tools.changing': 'Wijzigen of verplaatsen',
  'tools.ownHint':
    'Bij iets van het bedrijf zelf worden de huurvelden niet bewaard. Typ geen naam van een persoon.',
  'tools.kind': 'Soort',
  'tools.kind.machine': 'Machine',
  'tools.kind.tool': 'Gereedschap',
  'tools.kind.scaffold': 'Stelling',
  'tools.kind.container': 'Container of werfkeet',
  'tools.kind.other': 'Andere',
  'tools.name': 'Naam',
  'tools.identifier': 'Serie- of vlootnummer',
  'tools.site': 'Op werf',
  'tools.placeHint': 'Een werf of een voertuig, niet allebei.',
  'tools.vehicle': 'In voertuig',
  'tools.placedOn': 'Daar sinds',
  'tools.place': 'Waar',
  'tools.noPlace': 'geen werf of voertuig',
  'tools.ownership': 'Eigen of gehuurd',
  'tools.ownership.own': 'Van ons',
  'tools.ownership.hired': 'Gehuurd',
  'tools.ownership.leased': 'Geleaset',
  'tools.owner': 'Gehuurd bij',
  'tools.hiredOn': 'Huur begint op',
  'tools.hireEndsOn': 'Huur eindigt op',
  'tools.dayCost': 'Kostprijs per dag, zonder btw',
  'tools.goneOn': 'Weg sinds',
  'tools.goneHint': 'De dag waarop het terugging, verkocht of afgevoerd werd.',
  'tools.nextInspectionOn': 'Volgende keuring tegen',
  'tools.inspectionHint': 'De dag die het laatste verslag noemt. Flie berekent er geen.',
  'tools.conformity': 'Verklaring van overeenstemming',
  'tools.conformity.yes': 'Verklaring op kantoor',
  'tools.conformity.no': 'Geen verklaring',
  'tools.conformity.unknown': 'Verklaring niet nagekeken',
  'tools.conformityPlace': 'Waar de verklaring ligt',
  'tools.onHire': 'Nog gehuurd',
  'tools.nothingHired': 'Er is niets gehuurd.',
  'tools.sheet': '{company}: nog gehuurd op {date}',
  'tools.soFar': 'Tot nu',
  'tools.days': '{count} dagen',
  'tools.costHint':
    'Kalenderdagen vanaf de eerste huurdag tot vandaag, maal de kostprijs per dag. De verhuurder kan weekends, stilstand en transport anders tellen.',
  'tools.list': 'Gereedschap en machines',
  'tools.none': 'Nog niets.',
  'tools.gone': 'Terug, verkocht of afgevoerd: {count}',
  'tools.goneShown': 'Weg op {date}',
  'tools.hirePassed': 'Einde van huur voorbij',
  'tools.hireSoon': 'Huur eindigt binnenkort',
  'tools.inspectionPassed': 'Keuringsdag voorbij',
  'tools.inspectionSoon': 'Keuring binnenkort',
  'tools.siteClosed': 'Nog op een afgesloten werf',
  'tools.places': 'Waar het was',
  'tools.places.one': 'Waar {name} was',
  'tools.places.since': '{place}, sinds {date}',
  'tools.places.recorded': '{place}, ingevoerd op {date}',
  'tools.places.hint':
    'Nieuwste eerst, hoogstens 50 plaatsen. De lijst toont werven en voertuigen zoals het kantoor ze invoerde, nooit wie het verplaatste.',
  'tools.check.title': 'Nakijken wat er is',
  'tools.check.hint':
    'Een lijst per werf of voertuig om af te drukken en ter plaatse aan te vinken. Pas daarna het register aan; wat je op papier aanvinkt, verandert niets in Flie.',
  'tools.check.choose': 'Kies een plaats',
  'tools.check.sheet': '{company}: {place}, {date}',
  'tools.check.there': 'Aanwezig',
  'tools.check.remark': 'Opmerking',
  'tools.hireShown': 'huur eindigt op {date}',
  'tools.inspectionShown': 'keuring tegen {date}',
  'workerItems.title': 'Materiaal aan werknemers',
  'workerItems.hint':
    'Beschermingsmiddelen, sleutels, telefoons en gereedschap die een werknemer kreeg, en wat terugkwam.',
  'workerItems.off': 'Uw bedrijf houdt dit niet bij in Flie.',
  'workerItems.add': 'Iets meegeven',
  'workerItems.changing': 'Regel wijzigen',
  'workerItems.worker': 'Werknemer',
  'workerItems.kind': 'Soort',
  'workerItems.kind.protective': 'Beschermingsmiddel',
  'workerItems.kind.clothing': 'Werkkledij',
  'workerItems.kind.key': 'Sleutel',
  'workerItems.kind.phone': 'Telefoon of tablet',
  'workerItems.kind.tool': 'Gereedschap',
  'workerItems.kind.badge': 'Badge of kaart',
  'workerItems.kind.other': 'Andere',
  'workerItems.name': 'Wat',
  'workerItems.nameHint': 'Geen maten en niets over gezondheid.',
  'workerItems.identifier': 'Serie- of sleutelnummer',
  'workerItems.quantity': 'Hoeveel',
  'workerItems.givenOn': 'Meegegeven op',
  'workerItems.returnedOn': 'Terug op',
  'workerItems.list': 'Wie heeft wat',
  'workerItems.none': 'Niemand heeft iets van het bedrijf.',
  'workerItems.left': 'Vertrokken op {date}, niet alles is terug',
  'workerItems.back': 'Vandaag terug',
  'workerItems.backOne': 'Vandaag terug: {name}',
  'workerItems.returned': 'Regels die al terug zijn: {count}',
  'workerItems.givenShown': 'meegegeven op {date}',
  'workerItems.returnedShown': 'terug op {date}',
  'workerItems.receipt': 'Ontvangstbewijs om te tekenen',
  'workerItems.received': '{name} kreeg van het bedrijf:',
  'workerItems.sign': 'Datum en handtekening: ……………………………',
  'workerItems.source':
    'De werkgever geeft beschermingsmiddelen gratis, onderhoudt en vervangt ze (Codex over het welzijn op het werk, art. IX.2-3 en IX.2-20). Flie berekent geen inhouding op het loon. Niet nagekeken door een specialist.',
  'mySigns.title': 'Controle van de signalisatie',
  'mySigns.hint':
    'Bekijk de borden, lampen en afsluitingen rond het werk en tik aan wat je zag. Is iets gevaarlijk? Bel meteen je werfleider. Je naam wordt bij de controle bewaard, je locatie niet.',
  'mySigns.waiting': 'Bewaard op deze telefoon. Wordt verstuurd zodra er bereik is.',
  'mySigns.at': '{answer}: {site}',
  'myTravel.title': 'Je reiskilometers',
  'myTravel.month': '{month}: {km} km',
  'myTravel.year': 'Telt mee voor een mobiliteitsdag in {year}: {km} van {limit} km.',
  'myTravel.reached':
    'Volgens deze kilometers heb je recht op een mobiliteitsdag. Spreek de dag af met je werkgever, tegen 31 maart {next}.',
  'myTravel.hint':
    'Wat het kantoor noteerde voor deze maand en vorige maand, heen en terug. Klopt er iets niet of ontbreekt er iets? Zeg het aan het kantoor.',
  'mySupplements.title': 'Je uren met een toeslag',
  'mySupplements.hint':
    'Wat het kantoor noteerde voor deze maand en vorige maand. Twee lijnen op één dag kunnen over dezelfde tijd gaan, en dan telt soms maar één toeslag. Klopt er iets niet of ontbreekt er iets? Zeg het aan het kantoor.',
  'myItems.title': 'Wat je van het bedrijf kreeg',
  'myItems.number': 'nummer {number}',
  'myItems.hint':
    'Dit heeft het kantoor genoteerd. Klopt er iets niet, of gaf je het al terug? Zeg het aan het kantoor.',
  'damage.title': 'Schade en diefstal',
  'damage.hint':
    'Eén dossier per voorval, met wat de verzekeraar vraagt: de feiten, de bedragen en foto’s.',
  'damage.never':
    'Noem geen verdachte en schrijf niets over een verwonding of iemands gezondheid. Een arbeidsongeval hoort hier niet.',
  'damage.add': 'Dossier openen',
  'damage.changing': 'Dossier wijzigen',
  'damage.kind': 'Wat er gebeurde',
  'damage.kind.damage': 'Schade',
  'damage.kind.theft': 'Diefstal',
  'damage.kind.vandalism': 'Vandalisme',
  'damage.kind.weather': 'Storm, water of ander weer',
  'damage.kind.other': 'Andere',
  'damage.happenedOn': 'Dag waarop het gebeurde of ontdekt werd',
  'damage.happenedAt': 'Uur',
  'damage.place': 'Plaats',
  'damage.description': 'Wat beschadigd of gestolen werd, en hoe',
  'damage.descriptionHint': 'Alleen feiten, geen namen.',
  'damage.site': 'Werf',
  'damage.vehicle': 'Voertuig',
  'damage.tool': 'Gereedschap of machine',
  'damage.policy': 'Polis',
  'damage.policyHint': 'Uit uw bedrijfspapieren. Laat leeg als er geen is.',
  'damage.police': 'Nummer van het proces-verbaal',
  'damage.claim': 'Dossiernummer van de verzekeraar',
  'damage.reportBy': 'Verzekeraar verwittigen tegen',
  'damage.reportByHint': 'Volgens de termijn in uw polis.',
  'damage.reportedOn': 'Verzekeraar verwittigd op',
  'damage.answerBy': 'Verzekeraar antwoorden tegen',
  'damage.answerByHint': 'Maak leeg zodra u geantwoord hebt.',
  'damage.estimated': 'Geschatte schade',
  'damage.ownShare': 'Uw eigen deel (franchise)',
  'damage.paid': 'Betaald door de verzekeraar',
  'damage.closedOn': 'Afgesloten op',
  'damage.term': 'De termijn in uw polis tellen',
  'damage.termDays': 'Lengte van de termijn in de polis',
  'damage.termFrom': 'De dag waarop hij begint',
  'damage.termEnds': 'Laatste dag: {date}',
  'damage.termUse': 'In het formulier zetten',
  'damage.termUnit': 'Geteld in',
  'damage.termUnit.days': 'Dagen',
  'damage.termUnit.hours': 'Uren',
  'damage.termAt': 'Het uur waarop hij begint',
  'damage.termEndsAt': 'Eindigt om {time} op {date}',
  'damage.termHint':
    'Een termijn in dagen telt kalenderdagen, de eerste niet meegeteld. Een termijn in uren telt elk uur, ook ’s nachts en op vrije dagen. Het formulier bewaart alleen de dag, dus onthoud het uur zelf. De polis bepaalt hoe er geteld wordt en wanneer de termijn begint.',
  'damage.list': 'Dossiers',
  'damage.none': 'Geen dossiers.',
  'damage.noPolicy': 'geen polis',
  'damage.closed': 'Afgesloten',
  'damage.reportedShown': 'verzekeraar verwittigd op {date}',
  'damage.next.report': 'Verzekeraar verwittigen tegen {date}',
  'damage.next.answer': 'Verzekeraar antwoorden tegen {date}',
  'damage.open': 'Foto’s en samenvatting',
  'damage.photos': 'Foto’s',
  'damage.photoAdd': 'Foto toevoegen',
  'damage.photoAlt': 'Foto {number} van de schade',
  'damage.photoRemove': 'Foto {number} verwijderen',
  'damage.photoConfirm': 'Deze foto verwijderen? Dit kan niet ongedaan worden gemaakt.',
  'damage.photoSaved': 'Foto opgeslagen.',
  'damage.photoHint':
    'Hoogstens 20, zonder herkenbare mensen. Ze blijven zolang het dossier blijft.',
  'damage.summary': 'Samenvatting voor de verzekeraar',
  'damage.summaryHint':
    'Gemaakt van wat het kantoor intypte. Kijk het na voor je het verstuurt: Flie verstuurt niets.',
  'damage.letter.report': 'Brief: aangifte bij de verzekeraar',
  'damage.letter.ask': 'Brief: vraag over het schadedossier',
  'damage.letterHint':
    'Een ontwerp met wat je in dit dossier typte. Vul de stippellijnen in en leg de brief naast je polis. Flie verstuurt niets.',
  'damage.doc.to': 'Aan: {name}',
  'damage.doc.policy': 'Polisnummer: {number}',
  'damage.doc.claim': 'Nummer van het schadedossier: {number}',
  'damage.doc.report': 'Wij melden u het volgende. {what}: {happened}.',
  'damage.doc.items': 'Het gaat om: {names}.',
  'damage.doc.police': 'Nummer van het proces-verbaal: {number}.',
  'damage.doc.estimated': 'Wij schatten de schade op {amount}. Dit is een eerste schatting.',
  'damage.doc.photos': 'Foto’s als bijlage: {count}.',
  'damage.doc.confirm':
    'Wilt u bevestigen dat u deze aangifte ontving, en ons het nummer van het schadedossier meedelen en wat u nog van ons nodig hebt?',
  'damage.doc.told': 'Op {date} meldden wij u het volgende. {what}: {happened}.',
  'damage.doc.askNumber':
    'Wij hebben nog geen nummer van het schadedossier. Wilt u ons dat bezorgen?',
  'damage.doc.askDecision':
    'Wilt u ons laten weten hoever het dossier staat, wat u nog van ons nodig hebt en wanneer wij uw beslissing mogen verwachten?',
  'damage.doc.askRest':
    'U betaalde {amount}. Wilt u ons laten weten hoe u aan dit bedrag komt en of er nog een betaling volgt?',
  'damage.doc.sign': 'Voor de onderneming:',
  'loads.title': 'Gevaarlijke producten in de bestelwagen',
  'loads.hint': 'Wat er in elk voertuig ligt, met een lijst om af te drukken en erin te leggen.',
  'loads.never':
    'Dit is geen vervoerdocument. Flie vergelijkt de hoeveelheden niet met de grenzen van de vervoersregels (ADR) en zegt nooit dat een lading vrijgesteld is. Vraag het uw veiligheidsadviseur of leverancier.',
  'loads.noVehicle': 'Voeg eerst een voertuig toe.',
  'loads.noProduct': 'Voeg het product eerst toe bij Gevaarlijke producten.',
  'loads.vehicle': 'Voertuig',
  'loads.add': 'Product aan boord zetten',
  'loads.changing': 'Regel wijzigen',
  'loads.product': 'Product',
  'loads.packages': 'Verpakkingen',
  'loads.each': 'In elke verpakking',
  'loads.eachHint': 'Zoals op de verpakking staat, bijvoorbeeld 0,75.',
  'loads.unit': 'Eenheid',
  'loads.unit.l': 'Liter',
  'loads.unit.kg': 'Kilogram',
  'loads.countedOn': 'Geteld op',
  'loads.countedShown': 'geteld op {date}',
  'loads.list': 'Aan boord',
  'loads.none': 'Voor dit voertuig is niets genoteerd.',
  'loads.amount': 'Hoeveelheid',
  'loads.noTransport': 'Vervoersregel niet overgenomen van het blad',
  'loads.noSheet': 'Geen veiligheidsinformatieblad in Flie',
  'loads.sheet': 'Gevaarlijke producten aan boord',
  'loads.total': 'In totaal: {amounts}',
  'loads.sheetNote':
    'Door het kantoor overgetypt van de veiligheidsinformatiebladen. Geen vervoerdocument, met geen enkele grens vergeleken.',
  'products.transport': 'Vervoersregel (rubriek 14)',
  'products.transportHint':
    'Neem over wat rubriek 14 van het blad zegt, zoals het UN-nummer en de klasse, of dat het niet ingedeeld is. Flie controleert niets.',
  'leaving.items': 'Nog niet terug: {items}.',
  'choices.workerItems.title': 'Materiaal aan werknemers',
  'choices.workerItems.question':
    'Houdt het kantoor in Flie bij wat elke werknemer kreeg en teruggaf?',
  'choices.workerItems.off': 'Nee: het kantoor houdt het elders bij',
  'choices.workerItems.on': 'Ja: het kantoor noteert het per werknemer',
  'choices.workerItems.what':
    'Per stuk: de werknemer, de soort, een naam en nummer, hoeveel, en de dagen van meegeven en teruggeven. Beheerders zien het; werknemers zien hun eigen regels alleen als u dat ook aanzet bij wat de telefoon van een werknemer toont. Het zit in de gegevensexport en het wissen van een werknemer. Kiest u later Nee, dan worden de regels verborgen, niet verwijderd.',
  'choices.workerItems.law':
    'De werkgever geeft beschermingsmiddelen gratis, onderhoudt en vervangt ze (Codex over het welzijn op het werk, art. IX.2-3 en IX.2-20). We vonden geen tekst die deze lijst vraagt. Niet nagekeken door een specialist.',
  'choices.workerItems.link': 'Lijst openen',
  'choices.officeMail.title': 'Wekelijkse kantoormail',
  'choices.officeMail.question':
    'Mailt Flie het bedrijf één keer per week als er kantoordata na te kijken zijn?',
  'choices.officeMail.off': 'Nee: het Overzicht toont ze',
  'choices.officeMail.on': 'Ja: hoogstens één mail per week',
  'choices.officeMail.what':
    'Hoeveel bedrijfspapieren, jaarlijkse taken, gereedschap en schadedossiers na te kijken zijn, en hoeveel dossierdocumenten, keuringen van arbeidsmiddelen en erkenningen binnenkort aflopen of voorbij zijn. Ook afvalafvoeren zonder ontvangstbewijs, privacyvragen en incidenten om te beantwoorden, of instellingen wijzigden sinds het ontwerp van de privacypapieren, verstreken termijnen voor een onderaannemer of leverancier, gevaarlijke producten en opleidingen diisocyanaten om na te kijken, data van offertes voor overheidsopdrachten, data in contracten met particuliere klanten, brieven over verkeersboetes en inspectiebezoeken. Alleen aantallen, geen namen. De mail gaat naar de mailbox van het bedrijf, en alleen als deze installatie mails kan sturen.',
  'choices.officeMail.law': 'Geen wet vraagt deze mail. De dagen zijn die van het kantoor.',
  'choices.officeMail.link': 'Bedrijfspapieren openen',
  'officeRecords.save': 'Bewaren',
  'officeRecords.cancel': 'Annuleren',
  'officeRecords.change': 'Wijzigen',
  'officeRecords.changeOne': 'Wijzig {what}',
  'officeRecords.remove': 'Verwijderen',
  'officeRecords.removeOne': 'Verwijder {what}',
  'officeRecords.sure': 'Ja, verwijderen',
  'officeRecords.removeSure': 'Ja, verwijder {what} definitief',
  'officeRecords.saved': 'Bewaard.',
  'officeRecords.removed': 'Verwijderd.',
  'officeRecords.off': 'Je bedrijf houdt dit nu niet bij in Flie. Een beheerder kan het aanzetten.',
  'officeRecords.error.choice-off': 'Een beheerder heeft dit intussen uitgezet.',
  'officeRecords.error.already-there':
    'Voor deze werknemer staat er al een lijn met die dag of dat jaar. Wijzig die lijn.',
  'officeRecords.error.stale-version':
    'Iemand heeft dit intussen gewijzigd. Hieronder staat de nieuwe versie; open ze opnieuw.',
  'officeRecords.error.not-after-today': 'Een datum mag niet na vandaag liggen.',
  'officeRecords.error.before-first-day': 'Een datum ligt vóór de eerste ziektedag.',
  'officeRecords.error.before-sent': 'Een datum ligt vóór de dag van versturen.',
  'officeRecords.error.before-asked': 'Het antwoord ligt vóór de dag van de vraag.',
  'officeRecords.error.before-start': 'De laatste dag ligt vóór de eerste.',
  'officeRecords.error.outside-training': 'Een dag bij de aanwezigen valt buiten de opleiding.',
  'officeRecords.error.required':
    'Er ontbreekt een datum of een naam. Vul eerst de vorige stap in.',
  'officeRecords.error.past-period': 'Deze dag is ouder dan je bedrijf deze lijst bewaart.',
  'officeRecords.error.self': 'Iemand kan niet de eigen begeleider zijn.',
  'officeRecords.error.too-late': 'Die achttiende verjaardag ligt te ver weg. Kijk het jaar na.',
  'sickList.title': 'Ziektebriefjes en terugbetaling per werknemer',
  'sickList.intro':
    'Welk briefje nog naar de patronale vereveningsdienst moet, en wat er al terugbetaald is. Alleen beheerders zien deze lijst, en elke keer dat iemand ze opent wordt vastgelegd.',
  'sickList.open': 'Open de lijst',
  'sickList.only':
    'Dit zijn gezondheidsgegevens. Flie vraagt geen ziekte, duur, arts of bedrag. Zet die ook nergens anders in Flie.',
  'sickList.add': 'Een briefje toevoegen',
  'sickList.change': 'Een lijn wijzigen',
  'sickList.firstHint':
    'Een verlenging is een nieuwe lijn, met de eerste dag van het nieuwe briefje. Wordt iemand binnen acht weken na de vorige ziekte weer ziek, dan is het gewaarborgd loon niet opnieuw verschuldigd, behalve voor wat van de 14 dagen overblijft of als een briefje een andere ziekte of een ander ongeval bewijst.',
  'sickList.kind': 'Soort briefje',
  'sickList.sentOn': 'Verstuurd op',
  'sickList.confirmedOn': 'Ontvangst bevestigd op',
  'sickList.outcome': 'Hoe liep het af?',
  'sickList.outcomeOn': 'Op',
  'sickList.outcome.open': 'Nog bezig',
  'sickList.outcome.refunded': 'Terugbetaald',
  'sickList.outcome.refused': 'Geweigerd',
  'sickList.outcome.not-asked': 'Geen terugbetaling gevraagd',
  'sickList.list': 'De lijst',
  'sickList.empty': 'Er staat nog niets op de lijst.',
  'sickList.what': 'Vanaf {date}. {kind}',
  'sickList.done': '{outcome} op {date}.',
  'sickList.next.send': 'Te versturen: veilig tot {safe}, ten laatste {latest}.',
  'sickList.next.safeOver':
    'De veilige dag ({safe}) is voorbij. Verstuur het meteen, ten laatste {latest}.',
  'sickList.next.latestOver':
    'De laatste dag ({latest}) is voorbij. Vraag je patronale vereveningsdienst of het nog kan.',
  'sickList.next.confirm': 'Verstuurd op {date}. Wacht op de bevestiging van ontvangst.',
  'sickList.next.refund': 'Ontvangst bevestigd op {date}. Wacht op de terugbetaling.',
  'sickList.oneDay':
    'Eén dag zonder briefje: {count} van {most} in {year}. Flie telt alleen wat hier zo is vastgelegd.',
  'sickList.oneDayMore':
    'Eén dag zonder briefje: al {count} in {year}. De wet laat er {most} per jaar toe. Een bedrijf dat op 1 januari minder dan 50 werknemers had, kan daarvan afwijken in een cao of het arbeidsreglement. Vraag je patronale vereveningsdienst wat dit betekent.',
  'sickList.reminder': 'Ziektebriefjes nog te versturen: {count}. Het eerste is veilig tot {date}.',
  'sickList.source':
    'Cao PC 124 van 20 april 2023 (179607/CO/124), art. 6; wet van 3 juli 1978, art. 31. De cao zegt niet wat een werkdag is, daarom staan er twee dagen. Niet nagekeken door een specialist.',
  'leaveDays.title': 'Verlof: genomen en over',
  'leaveDays.intro':
    'Jij vult per werknemer de verlofdagen van het jaar in. Flie trekt er het goedgekeurde verlof en het bouwverlof af.',
  'leaveDays.yearEnd':
    'Verlof van {year} wordt ten laatste op 31 december genomen. Is dat door ziekte of een ander geval uit de wet onmogelijk, dan kan een deel later: vraag je sociaal secretariaat.',
  'leaveDays.add': 'Verlofdagen van {year}',
  'leaveDays.days': 'Aantal dagen in dit jaar',
  'leaveDays.daysHint':
    'Neem het getal van je sociaal secretariaat of vakantiekas. Een halve dag is 0,5. Flie berekent dit niet.',
  'leaveDays.correction': 'Correctie in dagen',
  'leaveDays.correctionHint':
    'Dagen genomen buiten Flie, zoals 2. Telt Flie te veel, bijvoorbeeld bij deeltijds werk, gebruik dan een minteken.',
  'leaveDays.list': 'Overzicht van {year}',
  'leaveDays.empty': 'Niemand was dit jaar bij je bedrijf in dienst.',
  'leaveDays.left': 'Dagen over: {days}',
  'leaveDays.over': 'Dagen te veel genomen: {days}',
  'leaveDays.none': 'Nog geen aantal ingevuld',
  'leaveDays.taken': 'Goedgekeurd verlof {approved}, bouwverlof {closure}.',
  'leaveDays.sum':
    'Ingevuld: {days}, min goedgekeurd verlof {approved}, bouwverlof {closure} en correctie {correction}.',
  'leaveDays.leaves': 'Uit dienst op {date}. Je sociaal secretariaat rekent het verlof af.',
  'leaveDays.how':
    'Goedgekeurd verlof telt ook als het nog moet komen. Weekends, feestdagen en rustdagen tellen niet mee, een deel van een dag telt als een halve dag, en een dag telt maar één keer. Afwezigheden die je zelf in de planning zette, tellen niet mee.',
  'leaveDays.source':
    'Koninklijk besluit van 30 maart 1967, art. 64 en 66. Flie kent geen statuut, werkrooster of opgebouwde dagen. Niet nagekeken door een specialist.',
  'trainings.title': 'Opleidingen en terugbetaling',
  'trainings.intro':
    'Welke opleiding, wie erbij was, en hoe ver de vraag aan Constructiv staat. Flie verstuurt niets.',
  'trainings.extension':
    'De bedragen en voorwaarden zijn gelezen op {date}. De cao erachter loopt tot 31 december 2026 en een verlenging is niet bevestigd. Kijk ze na op de site van Constructiv.',
  'trainings.add': 'Een opleiding toevoegen',
  'trainings.change': 'Een opleiding wijzigen',
  'trainings.name': 'Opleiding',
  'trainings.provider': 'Wie geeft de opleiding?',
  'trainings.kind': 'Soort volgens Constructiv',
  'trainings.kindHint':
    'Bepaalt welke terugbetaling Flie toont. Kies ‘Geen terugbetaling’ voor alle andere opleidingen.',
  'trainings.kind.in-company': 'In het bedrijf',
  'trainings.kind.weekday': 'In een centrum, op een weekdag',
  'trainings.kind.winter': 'Winteropleiding',
  'trainings.kind.saturday': 'Op zaterdag',
  'trainings.kind.evening': '’s Avonds',
  'trainings.kind.other': 'Geen terugbetaling',
  'trainings.formal': 'Formeel of informeel',
  'trainings.formalHint':
    'Formeel: door een lesgever, los van de werkplek. Informeel: al doende geleerd, op het werk.',
  'trainings.formal.yes': 'Formeel',
  'trainings.formal.no': 'Informeel',
  'trainings.startsOn': 'Eerste dag',
  'trainings.endsOn': 'Laatste dag',
  'trainings.planned': 'Verwacht aantal deelnemers',
  'trainings.plannedHint': 'Voor het jaarplan: een aantal, geen namen.',
  'trainings.refund': 'Terugbetaling door Constructiv',
  'trainings.planSentOn': 'Opleidingsplan verstuurd op',
  'trainings.planApprovedOn': 'Opleidingsplan goedgekeurd op',
  'trainings.proof': 'Waar ligt het aanwezigheidsbewijs?',
  'trainings.proofHint': 'Alleen de plaats of het kenmerk, bijvoorbeeld ‘map opleidingen 2026’.',
  'trainings.askedOn': 'Terugbetaling gevraagd op',
  'trainings.outcome': 'Antwoord van Constructiv',
  'trainings.outcome.open': 'Nog geen antwoord',
  'trainings.outcome.received': 'Terugbetaald',
  'trainings.outcome.refused': 'Geweigerd',
  'trainings.outcomeOn': 'Datum van het antwoord',
  'trainings.attendance': 'Wie was erbij?',
  'trainings.nobody': 'Nog niemand toegevoegd.',
  'trainings.day': 'Dag',
  'trainings.hours': 'Uren',
  'trainings.attend': 'Aanwezige toevoegen',
  'trainings.attendNeeds': 'Kies een werknemer en een dag, en vul een kwartier tot 12 uur in.',
  'trainings.list': 'Opleidingen',
  'trainings.empty': 'Er staan nog geen opleidingen.',
  'trainings.when': 'Wanneer',
  'trainings.state.none': 'Zonder terugbetaling.',
  'trainings.state.toAsk': 'Terugbetaling nog niet gevraagd.',
  'trainings.state.asked': 'Terugbetaling gevraagd op {date}.',
  'trainings.state.received': 'Terugbetaald op {date}.',
  'trainings.state.refused': 'Geweigerd op {date}.',
  'trainings.remark.plan-not-sent':
    'Er is geen opleidingsplan verstuurd. Zonder plan betaalt Constructiv niet terug.',
  'trainings.remark.plan-not-approved': 'Het opleidingsplan is nog niet goedgekeurd.',
  'trainings.remark.after-agreement':
    'Deze opleiding loopt na 31 december 2026. Vraag Constructiv of de terugbetaling dan nog bestaat.',
  'trainings.remark.winter-dates': 'Een winteropleiding valt tussen 1 december en 31 maart.',
  'trainings.remark.no-proof': 'Er staat niet waar het aanwezigheidsbewijs ligt.',
  'trainings.remark.too-short':
    'Minder dan 4 uur: {names}. Dan is er meestal geen terugbetaling. Uitzonderingen: een digitale opleiding vanaf 2 uur, en een opleiding van minstens 8 uur in delen van minstens 2 uur (cao, art. 20, 28 en 34).',
  'trainings.remark.over-most':
    'Meer dan 140 uur op weekdagen en in het bedrijf, tussen 1 september en 31 augustus: {names}.',
  'trainings.remark.over-winter':
    'Meer dan 160 uur winteropleiding in deze winter; Constructiv betaalt er hoogstens 160: {names}.',
  'trainings.remark.over-evening':
    'Meer dan 40 uur avondopleiding tussen 1 september en 31 augustus; Constructiv betaalt er hoogstens 40: {names}.',
  'trainings.printClaim': 'Druk de lijst voor de aanvraag af',
  'trainings.printClaimOne': 'Druk de lijst voor de aanvraag van {title} af',
  'trainings.claimTitle': 'Opleiding: lijst voor de terugbetaling',
  'trainings.claimPlan': 'Opleidingsplan goedgekeurd op {date}.',
  'trainings.claimNoPlan': 'Opleidingsplan: nog niet goedgekeurd.',
  'trainings.claimHours': 'Totaal: {hours} uur.',
  'trainings.claimAmount': 'Totaal: {hours} uur. Aan {rate} per uur is dat {amount}.',
  'trainings.claimProof': 'Aanwezigheidsbewijs: {proof}',
  'trainings.claimNote':
    'Opgemaakt met Flie uit wat het bedrijf invulde. Bedrag per uur gelezen op {date}, verlenging niet bevestigd. Constructiv beslist.',
  'trainings.year': 'Per werknemer in {year}',
  'trainings.yearHours':
    'Opleidingsdagen: {days}. Uren: {hours}, waarvan formeel {formal} en informeel {informal}.',
  'trainings.yearEmpty': 'Geen opleidingsuren in dit jaar.',
  'trainings.days':
    'Flie telt 8 uur als een dag. Heeft je bedrijf minstens 20 werknemers, dan heeft een voltijdse arbeider van PC 124 recht op 3 opleidingsdagen in 2026, 3,5 in 2027, 4 in 2028, 4,5 in 2029 en 5 vanaf 2030 (cao van 26 juni 2023, art. 17). Wie deeltijds of maar een deel van het jaar werkt, heeft recht op minder. Met 10 tot 19 werknemers is het 1 dag. Vraag je sociaal secretariaat wat voor jou en voor je bedienden geldt.',
  'trainings.plan': 'Ontwerp van het jaarplan',
  'trainings.planIntro':
    'Vanaf 20 werknemers maakt een bedrijf elk jaar ten laatste op 31 maart een opleidingsplan, met advies van de ondernemingsraad of de vakbondsafvaardiging, of anders van de werknemers. Het ontwerp noemt aantallen, geen namen.',
  'trainings.printPlan': 'Druk het ontwerp voor {year} af',
  'trainings.planTitle': 'Opleidingsplan {year} (ontwerp)',
  'trainings.planGroups': 'Aandacht voor risicogroepen, zoals werknemers vanaf 50 jaar:',
  'trainings.planAdvice': 'Advies gevraagd aan, en op:',
  'trainings.planNote': 'Ontwerp gemaakt met Flie. Vul de lege plaatsen in en laat het nakijken.',
  'trainings.source':
    'Cao PC 124 van 26 juni 2023, art. 17, 20, 21, 28, 34, 36, 38, 41 en 43; de sites van Constructiv en FOD Werkgelegenheid, gelezen op 24 december 2026. Constructiv betaalt niet zolang je bedrijf er schulden heeft. Het tarief van €25 geldt alleen als de uren onder het minimum voor betaald educatief verlof blijven (art. 38). Voor een avond- of zaterdagopleiding moet de arbeider ook recht hebben op de premie: de hele opleiding met succes afronden, en ’s avonds minstens 4 uur per keer (cao 181720, art. 5 en 7). Leg het opleidingsplan eerst voor aan de vakbondsafvaardiging; zonder afvaardiging krijgt elke arbeider het ontwerp en 10 werkdagen voor opmerkingen (cao 181722). Tot wanneer je de terugbetaling kan vragen, is niet gevonden. Niet nagekeken door een specialist.',
  'apprentices.title': 'Leerlingen en jonge werknemers',
  'apprentices.intro':
    'Leg vast wie begeleidt, wanneer er school is en hoelang de overeenkomst loopt. De planning zegt het dan als er iets niet klopt.',
  'apprentices.add': 'Iemand toevoegen',
  'apprentices.change': 'Gegevens wijzigen',
  'apprentices.kind': 'Soort',
  'apprentices.kind.alternating': 'Leerling (school en werk)',
  'apprentices.kind.student': 'Student',
  'apprentices.kind.young-worker': 'Jonge werknemer',
  'apprentices.mentor': 'Begeleider op het werk',
  'apprentices.mentorNone': 'Geen begeleider vastgelegd',
  'apprentices.mentorIs': 'Begeleider: {name}',
  'apprentices.startsOn': 'Eerste dag van de overeenkomst',
  'apprentices.endsOn': 'Laatste dag van de overeenkomst',
  'apprentices.schoolDays': 'Schooldagen',
  'apprentices.schoolOn': 'School op {days}',
  'apprentices.adultOn': 'Achttiende verjaardag, alleen als die nog moet komen',
  'apprentices.adultHint':
    'Hiermee toont de planning de regels voor minderjarigen. Flie wist de datum zodra ze voorbij is.',
  'apprentices.list': 'Wie staat erin',
  'apprentices.empty': 'Er staat nog niemand in.',
  'apprentices.from': '{kind}, vanaf {from}',
  'apprentices.period': '{kind}, van {from} tot en met {to}',
  'apprentices.minorUntil': 'Minderjarig tot {date}',
  'apprentices.endsSoon': 'De overeenkomst eindigt op {date}. Spreek af wat er daarna komt.',
  'apprentices.know': 'Goed om te weten',
  'apprentices.know.minor':
    'Onder 18 jaar: hoogstens 8 uur per dag en 40 uur per week, geen werk op zondag, op een feestdag of tussen 20 en 6 uur, 12 uur rust tussen twee dagen, en naast de zondag ook de zaterdag of de maandag vrij. Na 4,5 uur werk is er een pauze. Er bestaan uitzonderingen. Bij alternerend leren tellen ook de uren op school of in het opleidingscentrum mee; Flie telt die niet op.',
  'apprentices.know.danger':
    'Gevaarlijk werk is voor jongeren in de regel verboden, met uitzonderingen onder voorwaarden. Vraag je preventieadviseur welk werk mag.',
  'apprentices.know.mentor':
    'In Vlaanderen vraagt de erkenning een begeleider van minstens 25 jaar (23 met bewijs van bekwaamheid) met vijf jaar ervaring, een blanco uittreksel uit het strafregister en een mentoropleiding. Flie bewaart die gegevens niet.',
  'apprentices.know.regions':
    'Franstalige alternerende opleiding (Wallonië en Brussel): volgens een officiële gids van 2017 moet het bedrijf het beroep echt uitoefenen, ingeschreven zijn in de Kruispuntbank van Ondernemingen, in orde zijn met zijn sociale en fiscale plichten, in het voorbije jaar geen erkenning verloren of geweigerd gekregen hebben, en een mentor aanduiden. Bij risicovol materiaal of werk buiten het bedrijf begeleidt een mentor hoogstens twee leerlingen tegelijk. Dit kan veranderd zijn: vraag het aan IFAPME of efp.',
  'apprentices.planNote': 'Dit is een hulp. Je kan de planning gewoon publiceren.',
  'apprentices.note.outside': '{name}: gepland buiten de overeenkomst op {dates}.',
  'apprentices.note.school-day': '{name}: gepland op een schooldag: {dates}.',
  'apprentices.note.no-mentor': '{name}: geen begeleider vastgelegd, gepland op {dates}.',
  'apprentices.note.mentor-absent':
    '{name}: de begeleider is niet op dezelfde werf gepland op {dates}.',
  'apprentices.note.day-hours': '{name}, minderjarig: meer dan 8 uur werk op {dates}.',
  'apprentices.note.week-hours': '{name}, minderjarig: meer dan 40 uur deze week, vanaf {dates}.',
  'apprentices.note.sunday': '{name}, minderjarig: gepland op zondag {dates}.',
  'apprentices.note.holiday': '{name}, minderjarig: gepland op een feestdag: {dates}.',
  'apprentices.note.saturday':
    '{name}, minderjarig: gepland op zaterdag {dates}. Dan moet de maandag erna vrij zijn.',
  'apprentices.note.night': '{name}, minderjarig: gepland vóór 6 uur of na 20 uur op {dates}.',
  'apprentices.note.rest': '{name}, minderjarig: minder dan 12 uur rust vóór {dates}.',
  'apprentices.source':
    'Arbeidswet van 16 maart 1971, art. 31 tot 34ter; codex over het welzijn op het werk, boek X, titel 3; infobladen van de Vlaamse overheid, 2025 en 2026. Niet nagekeken door een specialist.',
  'choices.people.off': 'Nee',
  'choices.sickPayList.title': 'Ziektebriefjes per werknemer',
  'choices.sickPayList.question':
    'Wil je per werknemer bijhouden welk ziektebriefje verstuurd is en wat er terugbetaald is?',
  'choices.sickPayList.on': 'Ja, met gezondheidsgegevens',
  'choices.sickPayList.years': 'Hoeveel jaar bewaren?',
  'choices.sickPayList.yearsHint':
    '1 tot 10 jaar na het jaar van de eerste ziektedag. Daarna wist Flie de lijn, ook als de lijst uit staat.',
  'choices.sickPayList.what':
    'De eerste ziektedag, het soort briefje, wanneer het verstuurd en bevestigd is, en hoe het afliep. Geen ziekte, duur, arts of bedrag. Alleen beheerders zien het en elke lezing wordt vastgelegd.',
  'choices.sickPayList.law':
    'Dat iemand ziek was, is een gezondheidsgegeven (AVG, art. 9). Leg eerst met je adviseur de rechtsgrond, de toegang en de bewaartermijn vast. We vonden geen wet die voor je bedrijf een termijn bepaalt. Vorderingen tegen het sectorfonds verjaren na drie jaar (wet van 7 januari 1958, art. 21): vraag of dat ook voor deze terugbetaling geldt.',
  'choices.sickPayList.link': 'Open de ziektebriefjes',
  'choices.leaveBalance.title': 'Verlofdagen per werknemer',
  'choices.leaveBalance.question': 'Wil je in Flie zien wie nog verlofdagen over heeft?',
  'choices.leaveBalance.on': 'Ja, wij vullen de dagen per jaar in',
  'choices.leaveBalance.what':
    'Het aantal dagen van een jaar en een correctie, per werknemer. Het saldo zelf wordt niet bewaard.',
  'choices.leaveBalance.law':
    'Verlof wordt binnen het jaar genomen (koninklijk besluit van 30 maart 1967, art. 64). Hoeveel dagen iemand heeft, weet je sociaal secretariaat of de vakantiekas.',
  'choices.leaveBalance.link': 'Open het verlofoverzicht',
  'choices.workerCatchUp.title': 'Inhaalrust op Vandaag van de werknemer',
  'choices.workerCatchUp.question': 'Mogen werknemers hun eigen inhaalrust zien op Vandaag?',
  'choices.workerCatchUp.on': 'Ja, alleen die van henzelf',
  'choices.workerCatchUp.what':
    'Niets. Flie berekent het uit de geregistreerde tijd en de geplande rustdagen.',
  'choices.workerCatchUp.law':
    'Een dag rust binnen zes dagen na zondagswerk, en binnen zes weken na werk op een feestdag; een halve dag bij vier uur of minder (Arbeidswet, art. 16; Feestdagenwet, art. 11). Een AI-lezing; geen jurist keek ze na.',
  'choices.workerCatchUp.link': 'Open de lijst met inhaalrust',
  'choices.weatherReturn.title': 'Controlekaart op Vandaag van de werknemer',
  'choices.weatherReturn.question':
    'Mogen werknemers na een dag niet werken door het weer één keer op Vandaag lezen dat ze hun controlekaart moeten invullen?',
  'choices.weatherReturn.on': 'Ja, één keer na elke zulke periode',
  'choices.weatherReturn.what':
    'Niets. De melding gebruikt de niet-gewerkte dagen die het bedrijf op de weerpagina van de werf registreert; zonder die keuze verschijnt er niets. Dat een werknemer ze las, blijft op het eigen toestel.',
  'choices.weatherReturn.law':
    'Bouwvakarbeiders houden elke maand een controlekaart bij, ook zonder tijdelijke werkloosheid, en sinds 1 januari 2025 alleen elektronisch (koninklijk besluit van 25 november 1991, art. 71 en 71ter). De RVA zegt elke werkdag aan te duiden voor het werk begint. Een AI-lezing; geen jurist keek ze na.',
  'choices.weatherReturn.link': 'Open de weerlijst',
  'weatherReturn.title': 'Uw controlekaart',
  'weatherReturn.text':
    'Je hebt op {date} voor het laatst niet gewerkt door het weer. Werk je weer, duid dan voor die dag “Werk” aan op je elektronische controlekaart (eC3.2) voor je begint. Inchecken in Flie doet dat niet.',
  'weatherReturn.link': 'De pagina van de RVA over de controlekaart',
  'weatherReturn.read': 'Begrepen',
  'myCatchUp.planned': 'Rustdag gepland op {date}.',
  'myCatchUp.hint':
    'Berekend uit je geregistreerde uren. Klopt er iets niet? Vraag het aan het kantoor.',
  'choices.trainingRecords.title': 'Opleidingen',
  'choices.trainingRecords.question':
    'Wil je opleidingen en de terugbetaling door Constructiv in Flie bijhouden?',
  'choices.trainingRecords.on': 'Ja, met de uren per werknemer',
  'choices.trainingRecords.what':
    'De opleiding, wie welke dag hoeveel uur aanwezig was, het plan, de plaats van het bewijs, en wanneer de terugbetaling gevraagd en beantwoord is.',
  'choices.trainingRecords.law':
    'Constructiv betaalt een deel van opleidingen terug aan bedrijven uit PC 124, met een goedgekeurd opleidingsplan (cao van 26 juni 2023). Die cao loopt tot 31 december 2026.',
  'choices.trainingRecords.link': 'Open de opleidingen',
  'choices.apprentices.title': 'Leerlingen en jonge werknemers',
  'choices.apprentices.question':
    'Wil je begeleiders en schooldagen vastleggen en notities bij de planning zien?',
  'choices.apprentices.on': 'Ja, ook voor minderjarigen',
  'choices.apprentices.what':
    'De begeleider, de schooldagen, de duur van de overeenkomst en, als je wil, de achttiende verjaardag zolang die nog moet komen. Geen school, resultaten, ouders of vergoeding.',
  'choices.apprentices.law':
    'De arbeidswet beschermt werknemers onder 18 jaar met kortere dagen en meer rust (art. 31 tot 34ter). Flie waarschuwt alleen en houdt niets tegen.',
  'choices.apprentices.link': 'Open de leerlingen en jonge werknemers',
  'officeRecords.error.other-employer':
    'Deze tewerkstelling is bij een ander bedrijf. Alleen die van je eigen bedrijf kunnen.',
  'officeRecords.error.unknown':
    'Deze werknemer of tewerkstelling bestaat niet meer. Kies opnieuw.',
  'officeRecords.error.hours': 'Vul per kwartaal hele uren in, van 1 tot 650.',
  'officeRecords.error.before-request': 'Het antwoord ligt vóór de dag van de vraag.',
  'officeRecords.error.personal-data-key-missing':
    'Deze installatie heeft nog geen sleutel om dit te versleutelen. Vraag wie Flie installeerde om die in te stellen. Er is niets bewaard.',
  'officeRecords.error.personal-data-unreadable':
    'Flie kan deze lijst niet ontsleutelen: de sleutel van de installatie is niet die waarmee ze is bewaard. Vraag het aan wie Flie installeerde.',
  'workerContracts.engagement': 'Werknemer en periode',
  'workerContracts.ownOnly':
    'Alleen mensen die voor je eigen bedrijf werken. Leg eerst de tewerkstelling vast bij de werknemer.',
  'workerContracts.choose': 'Kies een werknemer en periode',
  'workerContracts.since': '{name}, vanaf {from}',
  'workerContracts.period': '{name}, van {from} tot en met {to}',
  'workerContracts.quarter': 'Kwartaal {number} van {year}',
  'flexiJobs.title': 'Flexi-jobbers',
  'flexiJobs.intro':
    'Leg vast welke papieren in orde zijn. De startcontrole zegt dan wat ontbreekt en wie nog niet gestart is.',
  'flexiJobs.add': 'Flexi-job toevoegen',
  'flexiJobs.change': 'Gegevens wijzigen',
  'flexiJobs.signedOn': 'Raamovereenkomst getekend op',
  'flexiJobs.quarters': 'Voorwaarden nagekeken met het sociaal secretariaat voor',
  'flexiJobs.pensioner': 'Is deze persoon gepensioneerd?',
  'flexiJobs.pensioner.yes': 'Ja',
  'flexiJobs.pensioner.no': 'Nee',
  'flexiJobs.pensioner.unknown': 'Niet bekend',
  'flexiJobs.pensionerIs': 'Gepensioneerd: {answer}',
  'flexiJobs.list': 'Wie staat erin',
  'flexiJobs.empty': 'Er staat nog niemand in.',
  'flexiJobs.signed': 'Raamovereenkomst van {date}',
  'flexiJobs.notSigned': 'Geen raamovereenkomst vastgelegd',
  'flexiJobs.checked': 'Voorwaarden nagekeken: {quarters}',
  'flexiJobs.note.agreement-missing':
    'Geen raamovereenkomst vastgelegd. Die moet er zijn vóór het eerste werk.',
  'flexiJobs.note.agreement-late':
    'De raamovereenkomst is van na de eerste shift. Vraag je sociaal secretariaat wat dat betekent.',
  'flexiJobs.note.quarter-unchecked':
    'De voorwaarden zijn niet aangevinkt als nagekeken voor dit kwartaal. Vraag het je sociaal secretariaat.',
  'flexiJobs.note.sector-site':
    'Gepland op een werf. De sectorcao houdt werk op een werf voor gepensioneerden met een basisveiligheidsopleiding. Vraag het je adviseur.',
  'flexiJobs.note.sector-ended':
    'Gepland op een werf. De sectorcao over flexi-jobs die Flie kent, liep tot 30 juni 2027. Vraag je adviseur wat nu geldt.',
  'flexiJobs.note.no-start': 'Geplande flexi-jobber, geen start geregistreerd.',
  'flexiJobs.dayFailed': 'De notities over flexi-jobbers konden niet worden gelezen.',
  'flexiJobs.open': 'Open de flexi-jobbers',
  'flexiJobs.times': 'Start- en stoptijden voor het sociaal secretariaat',
  'flexiJobs.timesIntro':
    'Alleen weken waarvan de uren zijn goedgekeurd. Druk het blad af en geef het zelf door.',
  'flexiJobs.from': 'Van',
  'flexiJobs.to': 'Tot en met',
  'flexiJobs.toHint': 'Hoogstens 92 dagen.',
  'flexiJobs.tooLong': 'Kies een periode van 1 tot 92 dagen.',
  'flexiJobs.show': 'Tijden tonen',
  'flexiJobs.notApproved': 'Weggelaten omdat de week niet is goedgekeurd: {count}.',
  'flexiJobs.sheet': 'Start- en stoptijden, flexi-job',
  'flexiJobs.period': '{from} tot en met {to}',
  'flexiJobs.day': 'Dag',
  'flexiJobs.start': 'Start',
  'flexiJobs.stop': 'Stop',
  'flexiJobs.break': 'Pauze',
  'flexiJobs.minutes': '{count} min',
  'flexiJobs.noTimes': 'Geen goedgekeurde tijden in deze periode.',
  'flexiJobs.corrected': '* Achteraf toegevoegd of verbeterd door het kantoor.',
  'flexiJobs.sheetNote':
    'Uit de uren die in Flie staan. Dit bewijst niet dat het tijdsysteem voldoet aan de flexi-jobwet.',
  'flexiJobs.know': 'Goed om te weten',
  'flexiJobs.sector':
    'De bouwsector sprak af dat bouwwerk op een werf niet kan met een flexi-job, behalve voor gepensioneerden met een basisveiligheidsopleiding. Dat loopt tot 30 juni 2027. De afspraak bindt de leden van de organisaties die ze ondertekenden. Sinds ongeveer 1 december 2026 bindt ze in principe ook de andere bedrijven van PC 124, tenzij een schriftelijk individueel contract ervan afwijkt. Flie vond geen besluit dat dit voor elk bedrijf bindend maakt: vraag het je adviseur als je ervan wil afwijken.',
  'flexiJobs.ended':
    'De sectorcao over flexi-jobs die Flie kent, liep tot 30 juni 2027. Vraag je adviseur wat nu geldt.',
  'flexiJobs.know.record':
    'De wet vraagt een elektronisch systeem dat van elke flexi-jobber het juiste begin en einde registreert; een lijst op papier volstaat niet. Wordt iemand zonder dat systeem aan het werk aangetroffen, dan wordt voor dat kwartaal voltijds werk vermoed, tenzij je het tegendeel bewijst. Vraag je sociaal secretariaat of de tijdregistratie van Flie volstaat.',
  'flexiJobs.know.sector':
    'De sectorcao vraagt ook dat je de vakbondsafvaardiging informeert als die er is, en geeft flexi-jobbers geen maaltijdcheques en geen zegels van de sector (art. 5 tot 7).',
  'flexiJobs.know.person':
    'Het contract, de Dimona-aangifte, het loon en de controle van de andere job doe je zelf.',
  'flexiJobs.source':
    'Wet van 16 november 2015, art. 6, 12, 24 en 25; wet van 28 juni 2026, art. 5 en 9; wet van 5 december 1968, art. 19 en 26; cao PC 124 van 15 oktober 2026 (202768/CO/124). Niet nagekeken door een specialist.',
  'studentWork.title': 'Studentencontracten',
  'studentWork.intro':
    'Zie of het contract op tijd was, hoeveel aangegeven uren op zijn en wat een zaterdag vraagt.',
  'studentWork.year': 'Jaar',
  'studentWork.add': 'Student toevoegen',
  'studentWork.change': 'Gegevens wijzigen',
  'studentWork.signedOn': 'Contract getekend op',
  'studentWork.declared': 'Uren aangegeven in Dimona voor {year}',
  'studentWork.quarterHours': 'Kwartaal {number}',
  'studentWork.letterOn': 'Brief aan de voorzitter van het paritair comité verstuurd op',
  'studentWork.riskOn': 'Risicogesprek getekend door de student op',
  'studentWork.saturdayOnly': 'Alleen nodig als de student op zaterdag werkt.',
  'studentWork.list': 'Studenten',
  'studentWork.empty': 'Er staan nog geen studenten in.',
  'studentWork.signed': 'Contract getekend op {date}',
  'studentWork.notSigned': 'Geen contract vastgelegd',
  'studentWork.note.contract-missing':
    'Geen contract vastgelegd. Het moet getekend zijn voor de student begint.',
  'studentWork.note.contract-late':
    'Het contract is na de eerste dag getekend. Vraag je sociaal secretariaat wat dat betekent.',
  'studentWork.noHours': 'Geen aangegeven uren voor {year}.',
  'studentWork.lineDeclared': 'Kwartaal {number}: aangegeven {declared}',
  'studentWork.line':
    'Kwartaal {number}: aangegeven {declared}, goedgekeurd {approved}, gepland {planned}',
  'studentWork.lineOver':
    'Kwartaal {number}: aangegeven {declared}, goedgekeurd {approved}, gepland {planned}: {over} te veel',
  'studentWork.counted':
    'In uren. Goedgekeurd is zonder pauzes. Gepland is elke shift waarvan de week nog niet is goedgekeurd, met pauzes, dus het echte cijfer ligt vaak iets lager.',
  'studentWork.know': 'Goed om te weten',
  'studentWork.know.year':
    'Dit telt alleen de uren bij jouw bedrijf. Het attest van de student zelf toont hoeveel van de 650 uren per jaar nog over zijn.',
  'studentWork.know.saturday':
    'Op zaterdag vraagt de sector een brief aan de voorzitter van het paritair comité, met een kopie voor de vakbondsafvaardiging als die er is, en een getekend risicogesprek vóór het allereerste werk van de student. De student volgt de basisveiligheidsopleiding binnen 5 werkdagen; ook het koninklijk besluit van 7 april 2023 over die opleiding geldt. Geen zaterdagwerk als er economische werkloosheid is in die week of de week erna.',
  'studentWork.know.person':
    'Het contract, de Dimona-aangifte, de brief en de controle van het attest doe je zelf. Vul nergens een geboortedatum of school in.',
  'studentWork.source':
    'Wet van 3 juli 1978, art. 123; koninklijk besluit van 28 november 1969, art. 17bis; cao PC 124 van 11 september 2014, art. 4, 6 en 7, en van 26 juni 2023, art. 6 en 7. Niet nagekeken door een specialist.',
  'studentWork.planNote': 'Dit is een hulp. Je kan de planning gewoon publiceren.',
  'studentWork.plan.contract-missing':
    '{name}: geen studentencontract vastgelegd, gepland op {dates}.',
  'studentWork.plan.contract-late':
    '{name}: het studentencontract is na de eerste dag getekend; gepland op {dates}.',
  'studentWork.plan.saturday-letter':
    '{name}, zaterdag {dates}: geen brief aan de voorzitter van het paritair comité vastgelegd.',
  'studentWork.plan.saturday-risk-talk':
    '{name}, zaterdag {dates}: geen getekend risicogesprek van vóór het eerste werk vastgelegd.',
  'studentWork.plan.saturday-safety':
    '{name}, zaterdag {dates}: geen geldige basisveiligheidsopleiding gezien.',
  'studentWork.plan.saturday-unemployment':
    '{name}, zaterdag {dates}: er staat economische werkloosheid in die week of de week erna. De sector laat dan geen student toe op zaterdag.',
  'workerRequests.title': 'Schriftelijke vragen van werknemers',
  'workerRequests.intro':
    'Een brief over tijdskrediet, voorspelbaarder werk of de redenen van een ontslag vraagt een antwoord tegen een bepaalde dag. Deze lijst toont welke dag.',
  'workerRequests.add': 'Vraag toevoegen',
  'workerRequests.change': 'Vraag wijzigen',
  'workerRequests.kind': 'Wat wordt gevraagd',
  'workerRequests.kind.time-credit': 'Tijdskrediet',
  'workerRequests.kind.predictable-work': 'Voorspelbaarder werk',
  'workerRequests.kind.dismissal-reasons': 'Redenen van een ontslag',
  'workerRequests.receivedOn': 'Ontvangen op',
  'workerRequests.postedOn': 'Aangetekende brief gepost op',
  'workerRequests.size': 'Hoeveel werknemers heeft je bedrijf?',
  'workerRequests.sizeHint':
    'De dag hangt ervan af. Tel voor tijdskrediet de werknemers op 30 juni van het jaar vóór de brief. Weet je het niet, dan staan beide dagen er.',
  'workerRequests.size.unknown': 'Niet bekend',
  'workerRequests.size.up-to-10': '10 of minder',
  'workerRequests.size.11-to-19': '11 tot 19',
  'workerRequests.size.20-plus': '20 of meer',
  'workerRequests.adviser': 'Onze adviseur bevestigde dat deze regel voor deze werknemer geldt',
  'workerRequests.given': 'We gaven de redenen al schriftelijk',
  'workerRequests.answeredOn': 'Beantwoord op',
  'workerRequests.list': 'Vragen',
  'workerRequests.empty': 'Er staan geen vragen in.',
  'workerRequests.whatReceived': '{kind}, ontvangen op {date}',
  'workerRequests.whatPosted': '{kind}, gepost op {date}',
  'workerRequests.answered': 'Beantwoord op {date}',
  'workerRequests.givenLine': 'Afgesloten: redenen al schriftelijk gegeven',
  'workerRequests.answerBy': 'Antwoord uiterlijk op {date}.',
  'workerRequests.postponeBy': 'Schriftelijk uitstellen kan tot en met {date}.',
  'workerRequests.past': 'Deze dag is voorbij. Vraag je adviseur wat je moet doen.',
  'workerRequests.rule.credit-answer':
    'Met 10 werknemers of minder moet je akkoord gaan of weigeren: de laatste dag van de maand na de vraag.',
  'workerRequests.rule.credit-answer-small':
    'Als je 10 werknemers of minder hebt: de laatste dag van de maand na de vraag.',
  'workerRequests.rule.credit-postpone':
    'Alleen als je het tijdskrediet wil uitstellen: binnen een maand na de vraag.',
  'workerRequests.rule.predictable':
    'Met redenen, vanaf de dag dat je de vraag kreeg: één maand, of twee met minder dan 20 werknemers.',
  'workerRequests.rule.predictable-large':
    'Als je 20 werknemers of meer hebt: één maand na ontvangst.',
  'workerRequests.rule.predictable-small':
    'Als je minder dan 20 werknemers hebt: twee maanden na ontvangst.',
  'workerRequests.rule.dismissal':
    'Met een aangetekende brief: twee maanden vanaf de derde werkdag na het posten. Flie telt maandag tot en met zaterdag zonder feestdagen. Wacht niet tot de laatste dag: de telling kan een dag verschillen.',
  'workerRequests.askAdviser':
    'Deze dag telt als cao nr. 109 voor deze werknemer geldt. Vraag het nu aan je adviseur en vink het hier aan zodra dat bevestigd is.',
  'workerRequests.know': 'Goed om te weten',
  'workerRequests.know.motive':
    'Vul niet in waarom iemand iets vraagt of waarom iemand is ontslagen. Flie heeft daar geen plaats voor, ook niet voor een scan.',
  'workerRequests.know.credit':
    'Flie toont geen aantal maanden tijdskrediet: de sectorcao daarover eindigt op 31 december 2026 en er is geen latere gevonden.',
  'workerRequests.know.share':
    'Neemt meer dan 5% van de werknemers tegelijk tijdskrediet, of geldt een andere grens van de sector of je bedrijf? Dan geldt een volgorde van voorrang, en laat je de werknemers op het einde van de maand weten vanaf welke dag ze kunnen beginnen (cao nr. 103, art. 16 en 20). Voor sommige werknemers van 55 jaar of ouder met een sleutelfunctie kan het begin tot 12 maanden worden uitgesteld, met redenen (art. 15).',
  'workerRequests.know.dismissal':
    'Niet op tijd antwoorden over een ontslag kan twee weken loon kosten. Cao nr. 109 geldt niet voor iedereen: bijvoorbeeld niet voor de eerste zes maanden werk, uitzendarbeid of studentencontracten (art. 2).',
  'workerRequests.know.agency':
    'Ook een uitzendkracht kan je bedrijf om voorspelbaarder werk vragen: na zes maanden, en één keer per twaalf maanden (wet van 7 oktober 2022, art. 23).',
  'workerRequests.know.other':
    'Ouderschapsverlof, palliatief verlof en ander zorgverlof hebben eigen regels die Flie niet kent. Vraag het je sociaal secretariaat.',
  'workerRequests.source':
    'Cao nr. 103, art. 11, 14 tot 16 en 20 (een oudere gecoördineerde tekst); wet van 7 oktober 2022, art. 23; cao nr. 109, art. 2 en 5 tot 7. Niet nagekeken door een specialist.',
  'workerRequests.reminder':
    'Schriftelijke vragen van werknemers nog te beantwoorden: {count}. De eerste dag is {date}.',
  'workerRequests.open': 'Open de vragen',
  'choices.flexiJobs.title': 'Flexi-jobbers',
  'choices.flexiJobs.question':
    'Wil je de papieren van flexi-jobbers in Flie bijhouden en zien wie nog niet gestart is?',
  'choices.flexiJobs.on': 'Ja, per flexi-job',
  'choices.flexiJobs.what':
    'De dag van de raamovereenkomst, de nagekeken kwartalen en of iemand gepensioneerd is. Versleuteld bewaard. Alleen beheerders zien het.',
  'choices.flexiJobs.law':
    'Een raamovereenkomst komt vóór het eerste werk, en elk begin en einde wordt geregistreerd (wet van 16 november 2015, art. 6 en 24). Flie waarschuwt alleen en houdt niets tegen.',
  'choices.flexiJobs.link': 'Open de flexi-jobbers',
  'choices.studentContracts.title': 'Studentencontracten',
  'choices.studentContracts.question':
    'Wil je de aangegeven uren van studenten vergelijken met de gewerkte en geplande uren?',
  'choices.studentContracts.on': 'Ja, per student',
  'choices.studentContracts.what':
    'De dag van het contract, de aangegeven uren per kwartaal en de dagen van de brief en het risicogesprek. Versleuteld bewaard. Geen geboortedatum, school of attest.',
  'choices.studentContracts.law':
    'Het contract is getekend voor de student begint (wet van 3 juli 1978, art. 123). De sector heeft eigen regels voor zaterdagen. Flie waarschuwt alleen en houdt niets tegen.',
  'choices.studentContracts.link': 'Open de studentencontracten',
  'choices.workerRequests.title': 'Schriftelijke vragen van werknemers',
  'choices.workerRequests.question':
    'Wil je dat Flie toont tegen welke dag een brief van een werknemer een antwoord vraagt?',
  'choices.workerRequests.on': 'Ja, één lijn per brief',
  'choices.workerRequests.what':
    'Wie iets vroeg, welke van drie soorten, de dag en wanneer je antwoordde. Versleuteld bewaard. Geen motief, reden of scan. Alleen beheerders zien het en elke inzage wordt genoteerd.',
  'choices.workerRequests.law':
    'Tijdskrediet, voorspelbaarder werk en de redenen van een ontslag hebben elk een eigen antwoorddag (cao’s nr. 103 en 109; wet van 7 oktober 2022).',
  'choices.workerRequests.link': 'Open de schriftelijke vragen',
  'contract.fact.urgentRepair':
    'Dringende herstelling of dringend onderhoud waarvoor de klant u liet komen',
  'contract.hint.urgentRepair':
    'Voor zulk werk is er geen herroepingsrecht (Wetboek van economisch recht, art. VI.73, 8°). Voor ander werk van hetzelfde bezoek, en voor andere goederen dan de nodige onderdelen, blijft het bestaan. Flie beoordeelt niet wat dringend is.',
  'contract.fact.withdrawalInfoOn': 'Herroepingsinformatie overhandigd op',
  'contract.fact.earlyStartAskedOn': 'Klant vroeg schriftelijk om vroeger te starten op',
  'contract.fact.withdrawnOn': 'Klant meldde de herroeping op',
  'contract.fact.donePercent': 'Deel van het werk dat die dag klaar was (%)',
  'contract.hint.donePercent':
    'Uw eigen schatting, vergeleken met de hele overeenkomst. Bewaar wat het aantoont, zoals foto’s en uren. Begon het werk vóór de vraag van de klant? Vraag uw adviseur of dat deel meetelt.',
  'contract.note.withdrawal-urgent':
    'Geregistreerd als dringende herstelling of dringend onderhoud waarvoor de klant u liet komen: geen herroepingsrecht voor dat werk. Voor ander werk van hetzelfde bezoek, en voor andere goederen dan de nodige onderdelen, blijft dat recht.',
  'contract.note.withdrawal-urgent-ask':
    'Vraag uw adviseur of dit een dringende herstelling of dringend onderhoud is. Behandel het tot dan als werk waarvoor de klant kan herroepen.',
  'contract.note.info-missing':
    'Er is geen dag geregistreerd voor de herroepingsinformatie. Kreeg de klant ze niet, dan kan die herroepen tot {until}, of tot 14 dagen nadat u ze overhandigt.',
  'contract.note.early-ask':
    'Wilt u starten voor het einde van {date}, laat de klant dat dan eerst schriftelijk vragen. Zonder die vraag betaalt een klant die herroept niets voor het uitgevoerde werk.',
  'contract.note.early-asked':
    'De klant vroeg op {asked} om te starten voor de termijn afloopt. Bewaar het getekende blad bij de overeenkomst.',
  'contract.note.early-asked-uninformed':
    'De klant vroeg op {asked} om te starten voor de termijn afloopt, maar er is geen dag geregistreerd voor de herroepingsinformatie. Zonder die informatie betaalt een klant die herroept niets voor het werk binnen de termijn.',
  'contract.note.withdrawn':
    'De klant heeft herroepen op {date}. Betaal wat u ontving terug tegen {due}. Het blad hieronder berekent het deel voor het uitgevoerde werk.',
  'contract.note.withdrawn-done':
    'De klant heeft herroepen op {date}, toen het werk volledig klaar was na de eigen vraag om vroeger te starten. Het herroepingsrecht kan dan geëindigd zijn (art. VI.73, 1°). Vraag raad aan uw adviseur voor u weigert of terugbetaalt.',
  'contract.note.withdrawn-late':
    'U vernam de herroeping op {date}, na de laatste dag. Een klant die ze verstuurde voor de termijn afliep, is op tijd (art. VI.69, § 2). Vraag raad aan uw adviseur voor u weigert of terugbetaalt.',
  'early.title': 'Starten terwijl de klant kan herroepen',
  'early.hint':
    'Druk dit blad af en laat de klant het samen met de overeenkomst tekenen, voor het werk start. Noteer daarna de dag bij de controles hierboven.',
  'early.request': 'Vraag om vroeger te starten',
  'early.open': 'Offerte openen',
  'early.planLine':
    '{site}, {days}: de klant kan herroepen tot {until} en er is geen schriftelijke vraag om te starten geregistreerd.',
  'early.planLine.information':
    '{site}, {days}: de klant kan herroepen tot {until} of later, en er is geen dag geregistreerd voor de herroepingsinformatie. Zonder die informatie betaalt een klant die herroept niets voor dit werk, ook na de vraag om vroeger te starten.',
  'early.planLine.never-informed':
    '{site}, {days}: er is geen dag geregistreerd voor de herroepingsinformatie, dus de klant kan herroepen tot {until}. Doet die dat, dan betaalt die niets voor dit werk. Geef de informatie nu: vanaf die dag zijn er nog veertien dagen.',
  'early.planNote':
    'U kunt deze dagen plannen en werken. Herroept de klant zonder schriftelijk om de vroege start te hebben gevraagd, dan betaalt die niets voor dat werk. Het blad om te tekenen staat bij de offerte.',
  'ready.code.early-start':
    'De klant kan herroepen tot {until} en heeft niet schriftelijk gevraagd om te starten. Druk de vraag af (Wetboek van economisch recht, art. VI.65, § 2). Niet nagekeken door een specialist.',
  'ready.code.early-start-uninformed':
    'De klant kan herroepen tot {until} of later, en er is geen dag geregistreerd voor de herroepingsinformatie. Zonder die informatie betaalt een klant die herroept niets voor dit werk (Wetboek van economisch recht, art. VI.71, § 4). Niet nagekeken door een specialist.',
  'ready.code.early-start-never-informed':
    'Er is geen dag geregistreerd voor de herroepingsinformatie, dus de klant kan herroepen tot {until} en betaalt dan niets voor dit werk. Geef de informatie nu: vanaf die dag zijn er nog veertien dagen (Wetboek van economisch recht, art. VI.68 en VI.71, § 4). Niet nagekeken door een specialist.',
  'early.source':
    'Wetboek van economisch recht, art. VI.65, § 2, en VI.68 tot VI.73. Voor deze vraag bestaat geen officieel model en geen specialist heeft de tekst nagekeken.',
  'early.paper.title': 'Vraag om te starten tijdens de herroepingstermijn',
  'early.paper.contract': 'Overeenkomst: {subject}, getekend op {date}.',
  'early.paper.ask':
    'Ik vraag de onderneming uitdrukkelijk om met het werk te beginnen voor mijn herroepingstermijn van 14 dagen voorbij is.',
  'early.paper.done':
    'Ik erken dat ik geen herroepingsrecht meer heb zodra de onderneming de overeenkomst volledig heeft uitgevoerd.',
  'early.paper.share':
    'Herroep ik eerder, dan betaal ik een deel van de totale prijs voor het werk dat klaar is op de dag dat ik dat aan de onderneming meld.',
  'early.paper.right': 'Ik kan nog herroepen tot en met {until}, zonder reden te geven.',
  'early.paper.sign': 'Datum, naam en handtekening van de klant:',
  'early.sheet.title': 'Na de herroeping',
  'early.sheet.withdrawn': 'De klant meldde de herroeping aan de onderneming op {date}.',
  'early.sheet.refund':
    'Betaal terug wat de klant betaalde, uiterlijk op {due} en op dezelfde manier als de klant betaalde.',
  'early.sheet.doubt.late':
    'Het bedrijf vernam dit na de laatste dag. Vraag eerst uw adviseur of de herroeping nog geldt. Zo ja, betaal dan terug wat de klant betaalde, uiterlijk op {due} en op dezelfde manier als de klant betaalde.',
  'early.sheet.doubt.done':
    'Het werk was volledig klaar na de vraag van de klant om vroeger te starten. Vraag eerst uw adviseur of de klant nog kan herroepen (art. VI.73, 1°). Zo ja, betaal dan terug wat de klant betaalde, uiterlijk op {due} en op dezelfde manier als de klant betaalde.',
  'early.sheet.price': 'Totale prijs in de offerte, btw inbegrepen: {price}.',
  'early.sheet.amount':
    'Uitgevoerd deel van het werk: {percent}%. Het evenredige bedrag is {amount}.',
  'early.sheet.without.request':
    'Er is geen schriftelijke vraag om vroeger te starten geregistreerd van voor de herroeping, dus toont Flie geen bedrag voor het uitgevoerde werk. Vraag raad aan uw adviseur.',
  'early.sheet.without.information':
    'Er is geen dag geregistreerd voor de herroepingsinformatie, dus toont Flie geen bedrag voor het uitgevoerde werk: een klant die ze niet kreeg, draagt geen kosten. Vraag raad aan uw adviseur.',
  'early.sheet.without.share':
    'Noteer het uitgevoerde deel van het werk om het evenredige bedrag te zien.',
  'early.sheet.note':
    'Is de totale prijs buitensporig, dan wordt het deel berekend op de marktwaarde. Flie betaalt niets terug en beoordeelt de herroeping niet.',
  'shortcoming.title': 'Werk of goederen niet geleverd',
  'shortcoming.hint':
    'Een onderaannemer die niet komt of gebreken achterlaat, of een leverancier die niet levert: wat afgesproken was, wat ontbreekt, en de ingebrekestelling.',
  'shortcoming.list': 'Dossiers',
  'shortcoming.none': 'Nog geen dossier.',
  'shortcoming.add': 'Een dossier starten',
  'shortcoming.site': 'Werf',
  'shortcoming.choose': 'Kies',
  'shortcoming.party': 'Onderaannemer of bestelling',
  'shortcoming.partyHint': 'Onderaannemers komen uit Werkgevers, bestellingen uit Aankopen.',
  'shortcoming.order': 'Bestelling: {name}',
  'shortcoming.agreed': 'Wat afgesproken was',
  'shortcoming.missing': 'Wat ontbreekt',
  'shortcoming.missingHint': 'Beschrijf het werk of de goederen. Noem geen werknemers.',
  'shortcoming.since': 'Ontbreekt sinds',
  'shortcoming.sinceMeta': 'sinds {date}',
  'shortcoming.proof': 'Wat Flie bijhoudt en dit aantoont',
  'shortcoming.proofNone':
    'Niets te kiezen: geen geplande dagen, open opmerkingen of niet-geleverde goederen voor deze partij op deze werf.',
  'shortcoming.proofDay': '{date}, geplande personen: {people}',
  'shortcoming.proofSnag': '{text} (foto’s: {photos})',
  'shortcoming.proofLine': '{item}: {quantity} {unit} niet geleverd',
  'shortcoming.termOn': 'Termijn: laatste dag om te leveren',
  'shortcoming.termHint': 'U kiest die zelf. De wet noemt geen aantal dagen.',
  'shortcoming.sentOn': 'Ingebrekestelling verstuurd op',
  'shortcoming.sentHow': 'Hoe verstuurd',
  'shortcoming.sentHowHint':
    'Een niet-gelezen e-mail telt mogelijk alleen als de andere partij dat adres vooraf aanvaardde.',
  'shortcoming.sent.registered': 'Aangetekende brief',
  'shortcoming.sent.email': 'E-mail',
  'shortcoming.sent.hand': 'Overhandigd',
  'shortcoming.sent.other': 'Anders',
  'shortcoming.answer': 'Hun antwoord',
  'shortcoming.costs': 'Wat de oplossing kostte',
  'shortcoming.cost': 'Kost {number}: waarvoor',
  'shortcoming.costAmount': 'Bedrag in euro',
  'shortcoming.costHours': 'Eigen uren, bijvoorbeeld 12 of 7:30',
  'shortcoming.costAdd': 'Een kost toevoegen',
  'shortcoming.costRemove': 'Kost {number} verwijderen',
  'shortcoming.owed': 'Nog aan hen verschuldigd, in euro',
  'shortcoming.owedHint': 'Zoals u het berekent uit het contract en de facturen.',
  'shortcoming.closedOn': 'Dossier afgesloten op',
  'shortcoming.wrongNumber': 'Controleer de bedragen en uren: elke kost heeft een van beide nodig.',
  'shortcoming.state.draft': 'Ingebrekestelling niet verstuurd',
  'shortcoming.state.sent': 'Verstuurd, geen termijn vermeld',
  'shortcoming.state.running': 'Termijn tot {date}',
  'shortcoming.state.passed': 'Termijn verstreken op {date}',
  'shortcoming.state.closed': 'Afgesloten op {date}',
  'shortcoming.sentLocked':
    'De ingebrekestelling is verstuurd. Vraag het kantoor om dit dossier te wijzigen.',
  'shortcoming.confirmRemove': 'Het dossier over {name} verwijderen?',
  'shortcoming.facts':
    'Genoteerde kosten: {amount} en {hours} eigen uren. Nog aan hen verschuldigd: {owed}. Flie zegt niet of u het ene met het andere mag verrekenen.',
  'shortcoming.letters': 'Ontwerpbrieven',
  'shortcoming.letter.notice': 'Ingebrekestelling',
  'shortcoming.letter.suspend': 'Betaling opschorten',
  'shortcoming.letter.replace': 'Deze partij vervangen',
  'shortcoming.condition.notice':
    'In de regel vraagt de wet een ingebrekestelling voor u schadevergoeding, ontbinding of een lagere prijs vraagt (Burgerlijk Wetboek, art. 5.83). Ze moet duidelijk zeggen dat u de uitvoering eist (art. 5.231). Uw contract kan iets anders zeggen.',
  'shortcoming.condition.suspend':
    'U mag uw eigen prestatie alleen te goeder trouw opschorten, tot de andere partij uitvoert. Waar een kennisgeving nodig is, gebeurt ze schriftelijk en vermeldt ze de reden en de omstandigheden (Burgerlijk Wetboek, art. 5.239). Op eigen risico: vraag eerst raad aan uw adviseur.',
  'shortcoming.condition.replace':
    'Zonder rechter of contractclausule kan vervanging alleen bij hoogdringendheid of in andere uitzonderlijke omstandigheden, nadat u nuttige maatregelen nam om de tekortkoming vast te stellen, en met een schriftelijke kennisgeving die de tekortkomingen en die omstandigheden vermeldt (Burgerlijk Wetboek, art. 5.85). Op eigen risico: vraag eerst raad aan uw adviseur.',
  'shortcoming.reason': 'Reden en omstandigheden voor deze brief',
  'shortcoming.reasonHint': 'Alleen op het papier. Flie bewaart dit niet.',
  'shortcoming.doc.to': 'Aan: {name}',
  'shortcoming.doc.notice': 'INGEBREKESTELLING. Werf: {site}',
  'shortcoming.doc.suspend': 'KENNISGEVING VAN OPSCHORTING VAN BETALING. Werf: {site}',
  'shortcoming.doc.replace': 'KENNISGEVING VAN VERVANGING. Werf: {site}',
  'shortcoming.doc.agreed': 'Wij kwamen overeen: {text}',
  'shortcoming.doc.missing': 'Ontbreekt sinds {date}: {text}',
  'shortcoming.doc.days': 'U was op de werf gepland op:',
  'shortcoming.doc.snags': 'Deze gebreken staan open:',
  'shortcoming.doc.goods': 'Deze goederen kwamen niet aan:',
  'shortcoming.doc.demand':
    'Met deze brief stellen wij u in gebreke en eisen wij dat u uitvoert wat afgesproken was, uiterlijk op {term}.',
  'shortcoming.doc.rights':
    'Doet u dat niet, dan behouden wij al onze rechten uit het contract en de wet.',
  'shortcoming.doc.noticed': 'Wij stelden u in gebreke op {sent}, met een termijn tot {term}.',
  'shortcoming.doc.suspendText':
    'Wij schorten de betaling van wat wij u nog verschuldigd zijn op tot u uitvoert of aanbiedt uit te voeren. Reden en omstandigheden: {reason}',
  'shortcoming.doc.replaceText':
    'Wij vervangen u door een andere partij voor wat ontbreekt. Omstandigheden die dit rechtvaardigen: {reason}',
  'shortcoming.doc.sign': 'Voor de onderneming:',
  'shortcoming.source':
    'Regels gelezen in het Burgerlijk Wetboek, boek 5 (van kracht sinds 1 januari 2023); oudere contracten kunnen het oude wetboek volgen. Niet nagekeken door een specialist. Flie verstuurt niets en zegt niet wie in fout is.',
  'stop.title': 'Werk stopgezet',
  'costs.title': 'Raming en kosten',
  'costs.back': 'Terug naar de werven',
  'costs.noEstimate':
    'Geen offerte van dit project is aanvaard, dus er is geen raming om mee te vergelijken.',
  'costs.bought': 'Aangekochte goederen en werken',
  'costs.planned.material': 'Geraamd: materiaal',
  'costs.planned.machine': 'Geraamd: machines',
  'costs.planned.other': 'Geraamd: andere',
  'costs.plannedTotal': 'Geraamd zonder arbeid',
  'costs.invoices': 'Leveranciersfacturen, zonder btw ({count})',
  'costs.receipts': 'Goedgekeurde bonnen, met btw ({count})',
  'costs.recordedTotal': 'Tot nu geregistreerd',
  'costs.over': '{amount} meer dan geraamd',
  'costs.left': '{amount} van de raming blijft over',
  'costs.withoutCost': 'Offertelijnen zonder kostprijs, niet in de raming: {count}',
  'costs.orders':
    'Bestellingen op de werven van het project zonder gekoppelde factuur, niet in deze cijfers: {count}',
  'costs.boughtHint':
    'De raming is de kostprijs per eenheid op de aanvaarde offertes. Alleen facturen die aan dit project gekoppeld zijn tellen mee, ook die van een onderaannemer, ook als dat werk in de offerte als arbeid staat.',
  'costs.hours': 'Uren',
  'costs.plannedHours': 'Geraamde arbeid in uren',
  'costs.approvedHours': 'Goedgekeurde uren op de werven van het project',
  'costs.hoursPart': 'De opdracht duurt lang: alleen uren vanaf {date} tellen hier.',
  'costs.hoursHint':
    'Arbeid in dagen of als forfait zit niet in de geraamde uren. Flie bewaart geen loonkost, dus uren worden geen euro’s.',
  'stop.hint':
    'Wanneer een klant het werk stopzet: wat gedaan en gekocht is, wat nog gepland staat, en één blad voor de afrekening.',
  'stop.stopped': 'Het werk werd stopgezet op {date}.',
  'stop.work': 'Wat Flie bijhoudt',
  'stop.hours': 'Goedgekeurde uren op de werven: {hours}',
  'stop.hoursPart':
    'Goedgekeurde uren op de werven sinds {date}: {hours}. Oudere uren zijn niet meegeteld.',
  'stop.hoursUnknown': 'Goedgekeurde uren: niet bekend',
  'stop.goods': 'Materiaal en leveringen',
  'stop.goodsNone': 'Geen materiaal of levering genoteerd.',
  'stop.booked': 'Gebruikt: {item}, {quantity} {unit}',
  'stop.delivered': 'Geleverd: {item}, {quantity} {unit}',
  'stop.shifts': 'Nog geplande diensten',
  'stop.shiftsNone': 'Er is geen latere dienst gepland op deze werven.',
  'stop.shift': '{date}, {site}: {people} gepland',
  'stop.toPlan': 'De planning wijzigen',
  'stop.orders': 'Bestellingen die u misschien nog kunt annuleren',
  'stop.ordersNone': 'Geen open bestelling.',
  'stop.toPurchases': 'Naar aankopen',
  'stop.facts': 'Hoe het stopte',
  'stop.choose': 'Kies',
  'stop.reason': 'Waarom het werk stopte',
  'stop.reasonHint': 'Flie maakt alleen voor het eerste een blad voor de klant.',
  'stop.reason.customer': 'De klant wil het werk niet meer',
  'stop.reason.withdrawal': 'De klant herriep binnen 14 dagen',
  'stop.reason.default': 'Een ernstige tekortkoming, van het bedrijf of van de klant',
  'stop.reason.other': 'Iets anders, of samen afgesproken',
  'stop.stoppedOn': 'Stopgezet op',
  'stop.told': 'Hoe de klant het liet weten',
  'stop.told.registered': 'Aangetekende brief',
  'stop.told.email': 'E-mail',
  'stop.told.spoken': 'Mondeling',
  'stop.told.other': 'Anders',
  'stop.contractOn': 'Dag van het contract',
  'stop.contractHint':
    'Contracten vanaf 1 september 2027 volgen een nieuw artikel van het Burgerlijk Wetboek.',
  'stop.fixedPrice': 'Werk tegen vaste prijs',
  'stop.yes': 'Ja',
  'stop.no': 'Nee',
  'stop.done': 'Uitgevoerd deel, in procent',
  'stop.doneHint':
    'Per lijn van de aanvaarde offerte, zonder btw. Een lege lijn telt als niets uitgevoerd.',
  'stop.linesNone':
    'Dit project heeft geen aanvaarde offerte in Flie, dus er is geen prijs om te verdelen.',
  'stop.materials': 'Voor het werk gekocht en niet gebruikt',
  'stop.materialsHint':
    'Laat weg wat al in het uitgevoerde werk zit, zodat niets dubbel telt. Bedragen zonder btw.',
  'stop.material': 'Artikel {number}',
  'stop.materialAmount': 'Kostprijs in euro, zonder btw',
  'stop.returnable': 'Kan het teruggestuurd worden?',
  'stop.materialRemove': 'Artikel {number} verwijderen',
  'stop.materialAdd': 'Een artikel toevoegen',
  'stop.takeDeliveries': 'Beginnen met de leveringen',
  'stop.received': 'Al ontvangen van de klant, in euro zonder btw',
  'stop.receivedHint':
    'Voorschotten en betaalde facturen; dit wordt afgetrokken. Tot nu gefactureerd: {amount}.',
  'stop.wrongNumber':
    'Controleer de getallen: hele percentages van 0 tot 100, en een bedrag per artikel.',
  'stop.confirmRemove': 'Verwijderen wat over het stopzetten van dit werk genoteerd is?',
  'stop.sheet': 'Blad voor de afrekening',
  'stop.law.old':
    'Contract voor 1 september 2027: oud Burgerlijk Wetboek, art. 1794. Een klant mag werk tegen vaste prijs stopzetten, tegen vergoeding van de uitgaven en de arbeid van de aannemer en van wat hij aan de aanneming had kunnen winnen.',
  'stop.law.new':
    'Contract vanaf 1 september 2027: Burgerlijk Wetboek, art. 7.4.32. Een klant die het contract opzegt, vergoedt de uitgaven, de verliezen, de geleverde prestaties en, behoudens andersluidende gebruiken, de gederfde winst.',
  'stop.law.unknown': 'Noteer de dag van het contract: die bepaalt welk artikel geldt.',
  'stop.noClaim.reason':
    'Flie maakt hier geen blad. Na een herroeping, een ernstige tekortkoming of een akkoord gelden andere regels: zie de contractcontrole van de offerte, of vraag raad aan uw adviseur.',
  'stop.noClaim.public':
    'Flie maakt geen blad voor een overheidsopdracht: daar gelden andere regels. Neemt de overheid werk weg of legt ze het een tijd stil, kijk dan naar art. 80, § 5, en 38/12 van het koninklijk besluit van 14 januari 2013: je kunt recht hebben op een vergoeding.',
  'stop.noClaim.contract-day': 'Noteer de dag van het contract om het blad te zien.',
  'stop.noClaim.price':
    'Het oude artikel gaat over werk tegen vaste prijs. Noteer dat de prijs vast is om het blad te zien, of vraag raad aan uw adviseur.',
  'stop.version.own': 'Voor het bedrijf',
  'stop.version.customer': 'Voor de klant',
  'stop.doc.title': 'Afrekening na het stopzetten van het werk: {project}',
  'stop.doc.stopped': 'De klant zette het werk stop op {date}. Alle bedragen zijn zonder btw.',
  'stop.doc.line': 'Werk',
  'stop.doc.price': 'Afgesproken prijs',
  'stop.doc.done': 'Gedaan',
  'stop.doc.doneAmount': 'Bedrag gedaan',
  'stop.doc.margin': 'Niet verdiende geplande marge',
  'stop.doc.marginUnknown': 'marge niet bekend',
  'stop.doc.workDone': 'Uitgevoerd werk: {amount}',
  'stop.doc.kept': 'Voor het werk gekocht, kan niet teruggestuurd worden: {amount}',
  'stop.doc.keptLine': '{item}: {amount}',
  'stop.doc.marginTotal': 'Gederfde winst op het niet-uitgevoerde werk ({left}): {amount}',
  'stop.doc.marginPart': 'Sommige lijnen hebben geen bekende marge en zijn niet meegeteld.',
  'stop.doc.received': 'Al ontvangen, afgetrokken: {amount}',
  'stop.doc.total': 'Totaal: {amount}',
  'stop.doc.invoiced':
    'Tot nu gefactureerd: {amount}. Wat gefactureerd en niet betaald is, is niet afgetrokken.',
  'stop.doc.undecided': 'Artikelen zonder antwoord over terugsturen, niet meegeteld: {count}',
  'stop.source':
    'Niet nagekeken door een specialist. Een clausule in het contract kan een ander bedrag bepalen, en voor een consument kan zo’n clausule onrechtmatig zijn. Wat de ploeg in die tijd elders verdient, moet misschien worden afgetrokken. Vraag raad aan uw adviseur voor u dit verstuurt.',
  'stop.invoice': 'Factuur vanuit dit blad',
  'stop.invoice.hint':
    'Flie maakt een ontwerp met het uitgevoerde werk, de goederen die u houdt en de gederfde winst, en trekt af wat u al factureerde. Geld dat u zonder factuur kreeg, gaat er niet af. Kijk het ontwerp na voor u het uitreikt.',
  'stop.invoice.prepare': 'Factuur voorbereiden',
  'stop.invoice.make': 'Ontwerp maken',
  'stop.invoice.draft': 'Er is een ontwerp vanuit dit blad gemaakt',
  'stop.invoice.made': 'Factuur {number} is vanuit dit blad gemaakt',
  'stop.invoice.tax': 'Btw-tarief voor de goederen en de gederfde winst',
  'stop.invoice.taxHint': 'Het uitgevoerde werk houdt het tarief van de offerte.',
  'stop.invoice.vat':
    'Het Europees Hof van Justitie ziet wat een klant verschuldigd is nadat hij begonnen werken stopzet, die de aannemer wilde afmaken, als de prijs van een dienst, dus met btw (C-622/23, 28 november 2024). Flie vond hierover geen pagina van de Belgische fiscus. Vraag uw boekhouder welk tarief geldt.',
  'stop.invoice.total': 'Totaal zonder btw: {amount}',
  'stop.invoice.nothing':
    'Er blijft niets te factureren. Factureerde u te veel, maak dan een creditnota op die factuur.',
  'stop.invoice.tooMany': 'Een factuur telt hoogstens {max} lijnen. Maak deze met de hand.',
  'stop.invoice.done': '{line} ({percent}% uitgevoerd)',
  'stop.invoice.margin': 'Gederfde winst op het niet uitgevoerde deel',
  'stop.invoice.before': 'Al gefactureerd',
  'choices.renovationLoans.title': 'Verbouwleningen van klanten',
  'choices.renovationLoans.question':
    'Noteert het kantoor op een offerte dat een particuliere klant een verbouwlening aanvraagt?',
  'choices.renovationLoans.off': 'Nee: het kantoor volgt het elders op',
  'choices.renovationLoans.on': 'Ja: beheerders noteren de kredietgever en hoogstens vier dagen',
  'choices.renovationLoans.what':
    'De kredietgever, de dagen van aanvraag, goedkeuring en ondertekening, en de dag van een voorschot zonder factuur: dit zegt iets over de financiën van een klant. Nooit een inkomen of bedrag. Het wordt versleuteld bewaard en verwijderd na drie volledige kalenderjaren zonder wijziging, wanneer de klant gewist wordt, of wanneer u het verwijdert. Uitschakelen verbergt alles en verwijdert niets.',
  'choices.renovationLoans.law':
    'Sommige kredietgevers weigeren werk dat te vroeg getekend, betaald, gefactureerd of begonnen is. Flie toont hun regel en de dagen, blokkeert niets en zegt nooit dat een lening veilig is. Een specialist heeft dit niet nagekeken.',
  'choices.renovationLoans.link': 'Offertes openen',
  'loan.title': 'Klant vraagt een verbouwlening aan',
  'loan.intro':
    'Alleen voor een particuliere klant die dit zelf zegt. Noteer geen inkomen of bedrag.',
  'loan.lender': 'Kredietgever',
  'loan.lender.none': 'Geen verbouwlening genoteerd',
  'loan.lender.swcs': 'Wallonië: SWCS (Rénopack, Rénoprêt)',
  'loan.lender.flw': 'Wallonië: Woningfonds (Fonds du Logement)',
  'loan.lender.flanders': 'Vlaanderen: Mijn VerbouwLening',
  'loan.lender.other': 'Een andere kredietgever',
  'loan.appliedOn': 'Lening aangevraagd op',
  'loan.approvedOn': 'Project goedgekeurd door de kredietgever op',
  'loan.signedOn': 'Lening ondertekend op',
  'loan.depositOn': 'Voorschot ontvangen zonder factuur op',
  'loan.depositHint':
    'Alleen de dag, nooit het bedrag. Voor een voorschot moet uiterlijk de 15de van de volgende maand een factuur volgen (koninklijk besluit nr. 1, art. 4).',
  'loan.rule.swcs':
    'De SWCS zegt op haar site: vóór de ondertekening van de lening mag het werk niet beginnen en mag geen voorschot betaald worden (30 september 2026; richtlijn, geen wet). Haar kredietreglement vraagt ook dat er geen contract gesloten is, zonder te zeggen tot welke dag: vraag de SWCS wanneer het aannemingscontract getekend mag worden. Al het werk is klaar binnen twee jaar na de ondertekening van de lening. Documenten bij de aanvraag zijn minder dan zes maanden oud. Bron: kredietreglementen SWCS, besluit van 8 oktober 2026: algemeen reglement, art. III-5, III-9 en IV-5; bijzonder reglement, art. III-7.',
  'loan.rule.flw':
    'De klant vraagt de lening aan vóór het contract, en het werk begint pas nadat het Fonds het technisch project heeft goedgekeurd. Al het werk is klaar binnen twee jaar na de ondertekening van de lening; het Fonds kan een jaar toevoegen. Bron: Fonds du Logement de Wallonie, bijzonder kredietreglement van 8 oktober 2026, art. 3 en 22.',
  'loan.rule.flanders':
    'De lening steunt op offertes die bij de aanvraag hoogstens 6 maanden oud zijn, of 12 maanden voor een vereniging van mede-eigenaars. Ze wordt uitbetaald op facturen die dateren vanaf de aanvraag, en opgenomen uiterlijk 36 maanden na de ondertekening. Bron: Energiebesluit van 19 november 2010, art. 7.9.2/0/15 en 7.9.2/0/16. Een wijziging van 12 december 2025 is niet gelezen.',
  'loan.rule.other':
    'Flie kent de regels van deze kredietgever niet. Vraag de kredietgever wat al getekend, betaald of begonnen mag zijn voor de lening is toegekend.',
  'loan.event.accepted': 'offerte aanvaard op {day}',
  'loan.event.signed': 'contract getekend op {day}',
  'loan.event.paid': 'voorschot ontvangen zonder factuur op {day}',
  'loan.event.invoiced': 'eerste factuur van het project van {day}',
  'loan.event.planned': 'eerste shift op de werven van het project op {day}',
  'loan.note.before-application':
    'Getekend, betaald, gefactureerd of gepland vóór de aanvraag van de lening: {events}. Vraag de kredietgever wat dit betekent voor de lening voor u verdergaat.',
  'loan.note.before-approval':
    'Gepland vóór de kredietgever het project goedkeurde: {events}. Vraag de kredietgever wanneer het werk mag beginnen.',
  'loan.note.before-signature':
    'Betaald, gefactureerd of gepland vóór de ondertekening van de lening, of er is geen ondertekening genoteerd: {events}. De SWCS wil vóór die dag geen voorschot en geen werk. Vraag het de SWCS voor u verdergaat.',
  'loan.note.apply-first':
    'Er is nog geen dag van aanvraag genoteerd. Vraag de klant of de aanvraag ingediend is voor u laat tekenen, een voorschot aanneemt, factureert of het werk plant.',
  'loan.note.old-6':
    'De offerte verstuurd op {day} was bij de aanvraag meer dan 6 maanden oud. Dat kan alleen voor een vereniging van mede-eigenaars. Vraag de kredietgever of een nieuwe offerte nodig is.',
  'loan.note.old-12':
    'De offerte verstuurd op {day} was bij de aanvraag meer dan 12 maanden oud. Vraag de kredietgever of een nieuwe offerte nodig is.',
  'loan.note.done-by':
    'Al het werk is klaar tegen {day}, twee jaar na de ondertekening van de lening.',
  'loan.kept':
    'Versleuteld bewaard. Verwijderd na drie volledige kalenderjaren zonder wijziging, of wanneer de klant gewist wordt.',
  'loan.off':
    'Hier is een verbouwlening genoteerd. Het bedrijf heeft dit uitgeschakeld, dus ze is verborgen. U kunt ze verwijderen.',
  'loan.remove': 'Verbouwlening verwijderen',
  'loan.confirmRemove': 'Wat over de verbouwlening van deze klant genoteerd is verwijderen?',
  'loan.saved': 'Opgeslagen.',
  'loan.removed': 'Verwijderd.',
  'loan.personal-data-key-missing':
    'Deze installatie heeft geen sleutel om persoonsgegevens te versleutelen, dus over een verbouwlening kan niets genoteerd of gelezen worden. Wie de installatie beheert, kan de sleutel instellen.',
  'loan.personal-data-unreadable':
    'Wat hier genoteerd is, kan niet geopend worden met de sleutel van deze installatie. U kunt het verwijderen en opnieuw noteren.',
  'publicAdvance.title': 'Voorschot',
  'publicAdvance.open': 'Voorschot: gegevens, bedrag en verzoek',
  'publicAdvance.hint':
    'Sinds 2024 moeten veel openbare besturen een kleine of middelgrote aannemer een voorschot betalen. Vul in wat in de opdrachtdocumenten staat. Flie toont wat de wet daarover zegt en drukt het verzoek af; jij controleert, verstuurt en boekt.',
  'publicAdvance.answer': 'Is een voorschot verschuldigd?',
  'publicAdvance.none': 'Nog niets ingevuld.',
  'publicAdvance.answer.due': 'De wet verplicht een voorschot.',
  'publicAdvance.answer.documents': 'Alleen als de opdrachtdocumenten het bepalen.',
  'publicAdvance.answer.missing': 'Nog niet gekend: er ontbreekt een gegeven.',
  'publicAdvance.answer.higher': 'Het bestuur gaf je een hoger voorschot.',
  'publicAdvance.notDue.authority':
    'De plicht geldt voor de Staat, de gewesten, gemeenschappen en lokale besturen, en voor instellingen die zij hoofdzakelijk financieren en waarop zij toezicht houden (art. 12/1).',
  'publicAdvance.notDue.kind':
    'De plicht geldt niet voor financiering, leasing, huur, verzekering of abonnementen (art. 12/1).',
  'publicAdvance.notDue.procedure':
    'Zonder voorafgaande bekendmaking bestaat de plicht alleen op de gronden die art. 12/1 noemt.',
  'publicAdvance.notDue.short': 'De opdracht duurt minder dan twee maanden (art. 12/1).',
  'publicAdvance.notDue.small-value':
    'De geraamde waarde ligt onder € 30.000, dus gelden deze artikelen niet (art. 92).',
  'publicAdvance.notDue.size':
    'Je bedrijf is groot; de plicht geldt voor kleine en middelgrote bedrijven (art. 12/1).',
  'publicAdvance.missing.authority': 'Ontbreekt: het soort bestuur.',
  'publicAdvance.missing.procedure': 'Ontbreekt: de gunningsprocedure.',
  'publicAdvance.missing.duration': 'Ontbreekt: de looptijd in maanden.',
  'publicAdvance.missing.size': 'Ontbreekt: de grootte van je bedrijf.',
  'publicAdvance.missing.estimate':
    'Ontbreekt: de geraamde waarde van het bestuur, bij de overheidsopdracht.',
  'publicAdvance.missing.value':
    'Ontbreekt: de waarde van de opdracht, bij de omvang van het project.',
  'publicAdvance.amount':
    '{percentage} van de referentiewaarde van {reference}: {amount} (art. 12/2, 12/3 en 12/5).',
  'publicAdvance.amountWithoutVat': 'Zonder btw: {percentage} van {reference} is {amount}.',
  'publicAdvance.amountWithVat': 'Met {rate} btw: {percentage} van {reference} is {amount}.',
  'publicAdvance.reverse':
    'De wet telt alle belastingen mee. Hoe dat werkt als het bestuur de btw zelf aangeeft, is niet gekend; vraag het aan het bestuur.',
  'publicAdvance.capped':
    'Stopt bij € 225.000 (art. 12/1), tenzij het bestuur een hoger voorschot geeft voor grote investeringen.',
  'publicAdvance.noAmount':
    '{percentage} is van toepassing. Vul de waarde en de looptijd in om het bedrag te zien.',
  'publicAdvance.documentsNone': 'Er is geen percentage uit de documenten ingevuld.',
  'publicAdvance.checkEstimate':
    'De raming van het bestuur is niet ingevuld. Controleer dat ze € 30.000 of meer is.',
  'publicAdvance.chooseSize': 'Kies de grootte van je bedrijf bij Bedrijfskeuzes',
  'publicAdvance.law':
    'Wet overheidsopdrachten van 17 juni 2016, art. 12/1 tot 12/8. Voorwaardelijke gedeelten en verlengingen tellen niet mee, en de documenten mogen het voorschot laten afhangen van een vergunning (art. 12/5 en 12/6). Er is geen betaaltermijn gevonden, dus toont Flie geen vervaldag. Alleen advies; geen specialist heeft het nagekeken.',
  'publicAdvance.facts': 'Uit de opdrachtdocumenten',
  'publicAdvance.value': 'Waarde zonder btw: {amount}. Wijzig ze bij de omvang van het project.',
  'publicAdvance.valueNone': 'Nog geen waarde. Vul ze in bij de omvang van het project.',
  'publicAdvance.authority': 'Soort bestuur',
  'publicAdvance.authority.public':
    'Staat, gewest, gemeenschap, lokaal bestuur, of een instelling die zij hoofdzakelijk financieren en controleren',
  'publicAdvance.authority.other': 'Een andere aanbesteder',
  'publicAdvance.procedure': 'Gunningsprocedure',
  'publicAdvance.procedureHint':
    'De gronden van art. 12/1: een waarde onder het bedrag van het KB, of geen geschikte offerte in een eerdere procedure (art. 42, § 1, 1°, a) en c)), en producten voor onderzoek (4°, a)). De gunningsbeslissing noemt de grond; vraag het aan het bestuur als je twijfelt.',
  'publicAdvance.procedure.published': 'Met bekendmaking',
  'publicAdvance.procedure.unpublished':
    'Onderhandeling zonder voorafgaande bekendmaking, op een grond die art. 12/1 noemt',
  'publicAdvance.procedure.unpublishedOther':
    'Onderhandeling zonder voorafgaande bekendmaking, op een andere grond',
  'publicAdvance.duration': 'Looptijd in maanden',
  'publicAdvance.durationHint':
    'Eén decimaal mag, zoals 1,5. Laat voorwaardelijke gedeelten en verlengingen weg.',
  'publicAdvance.documents': 'Percentage in de documenten (optioneel)',
  'publicAdvance.documentsHint':
    'Hoogstens 20%. Laat leeg als de documenten er geen noemen; een hoger voorschot vul je hieronder in.',
  'publicAdvance.vat': 'Btw op de opdracht',
  'publicAdvance.vat.21': '21%',
  'publicAdvance.vat.12': '12%',
  'publicAdvance.vat.6': '6%',
  'publicAdvance.vat.0': 'Geen btw',
  'publicAdvance.vat.reverse': 'Verlegd naar het bestuur',
  'publicAdvance.excluded': 'Financiering, leasing, huur, verzekering of abonnement?',
  'publicAdvance.ownSetOff': 'Bepalen de documenten zelf wanneer het voorschot verrekend wordt?',
  'publicAdvance.higher': 'Gaf het bestuur een hoger voorschot voor grote investeringen?',
  'publicAdvance.higherHint':
    'Alleen voor zeer belangrijke investeringen die vooraf nodig zijn en uitsluitend voor deze opdracht dienen (art. 12/4, § 2). Het bestuur mag het geven, maar hoeft niet. Kijk in de opdrachtdocumenten, of vraag het voor je een prijs indient.',
  'publicAdvance.higherRate': 'Percentage van het hogere voorschot (optioneel)',
  'publicAdvance.higherRateHint': 'Van het oorspronkelijke opdrachtbedrag, hoogstens 50%.',
  'publicAdvance.higher.law':
    'Het is voor zeer belangrijke investeringen vooraf, uitsluitend voor deze opdracht. De grootte van je onderneming en de looptijd spelen geen rol (art. 12/4, § 2, 4°).',
  'publicAdvance.higher.granted':
    '{percentage} van het oorspronkelijke opdrachtbedrag, zonder btw: {amount}.',
  'publicAdvance.higher.limit':
    'Hoogstens de helft van dat bedrag: {amount}. De grens van € 225.000 geldt niet. Wij lezen de wet als een bedrag zonder btw; vraag het bestuur dit te bevestigen.',
  'publicAdvance.higher.noValue':
    'Hoogstens de helft van het oorspronkelijke opdrachtbedrag. Vul de waarde van de opdracht in om het bedrag te zien.',
  'publicAdvance.no': 'Nee',
  'publicAdvance.yes': 'Ja',
  'publicAdvance.askedOn': 'Gevraagd op',
  'publicAdvance.askedHint': 'De datum van je schriftelijk verzoek.',
  'publicAdvance.receivedOn': 'Ontvangen op',
  'publicAdvance.received': 'Ontvangen bedrag (€)',
  'publicAdvance.badValue':
    'Controleer de looptijd (hoogstens één decimaal), de percentages (hoogstens 20, of 50 voor een hoger voorschot) en het bedrag.',
  'publicAdvance.confirmRemove': 'Alles over dit voorschot verwijderen?',
  'publicAdvance.setOff': 'Wanneer het verrekend wordt',
  'publicAdvance.setOff.hint':
    'Een vordering die daardoor lager betaald wordt, is geen onbetaalde vordering. Flie neemt je vorderingen als uitgevoerd werk (art. 12/8).',
  'publicAdvance.setOff.ahead':
    'Vanaf {at} uitgevoerd werk ({percent} van de opdracht) wordt {half} verrekend.',
  'publicAdvance.setOff.reached':
    'Je vorderingen zijn voorbij {at} ({percent} van de opdracht): {half} wordt verrekend, dus een betaling kan lager zijn.',
  'publicAdvance.setOff.half': 'de helft van het voorschot',
  'publicAdvance.claimSetOff':
    'Verwacht voor schuldvordering {label} ongeveer {left} in plaats van {amount}, btw inbegrepen: {taken} van het voorschot wordt verrekend.',
  'publicAdvance.claimSetOff.noVat':
    'Verwacht voor schuldvordering {label} ongeveer {left} in plaats van {amount}, zonder btw: {taken} van het voorschot wordt verrekend.',
  'publicAdvance.setOff.own':
    'De opdrachtdocumenten bepalen een eigen ritme. Kijk daar voor je een lagere betaling opvolgt.',
  'publicAdvance.setOff.higher':
    'De gewone stappen bij 30% en 60% zijn niet geschreven voor een hoger voorschot. De voorwaarden van het bestuur zeggen wanneer het verrekend wordt; staat er niets, vraag het dan schriftelijk voor je je kasgeld plant.',
  'publicAdvance.setOff.noValue':
    'Vul de waarde in bij de omvang van het project om de bedragen te zien.',
  'publicAdvance.letter': 'Het verzoek',
  'publicAdvance.letterHint':
    'Het bestuur betaalt na een schriftelijk en gedateerd verzoek (KB van 14 januari 2013, art. 67, § 2). Kijk het na, vul aan en verstuur het zelf; niets hiervan wordt bewaard.',
  'publicAdvance.language': 'Taal van de brief',
  'choices.outside.off': 'Nee',
  'choices.outside.years': 'Jaren om een afgesloten te bewaren',
  'choices.outside.yearsHint':
    '1 tot 10 jaar na het afsluiten. Daarna wist Flie het, ook als dit uit staat. Elk heeft ook een knop Verwijderen.',
  'choices.companySize.title': 'Grootte van je bedrijf',
  'choices.companySize.question': 'Hoe groot is je bedrijf voor overheidsopdrachten?',
  'choices.companySize.none': 'Niet gekozen',
  'choices.companySize.micro':
    'Minder dan 10 personen en hoogstens € 2 miljoen omzet of balanstotaal',
  'choices.companySize.small':
    'Minder dan 50 personen en hoogstens € 10 miljoen omzet of balanstotaal',
  'choices.companySize.medium':
    'Minder dan 250 personen en hoogstens € 50 miljoen omzet of € 43 miljoen balanstotaal',
  'choices.companySize.large': 'Groter',
  'choices.companySize.law':
    'Ze bepaalt het voorschot op een overheidsopdracht (wet van 17 juni 2016, art. 12/3). Of verbonden bedrijven meetellen, is hier niet gekend; vraag het aan je accountant.',
  'choices.paymentHolds.title': 'Brieven dat een schuldeiser beslag legt op wat je schuldt',
  'choices.paymentHolds.question':
    'Wil je deze brieven bijhouden en een waarschuwing zien voor je betaalt?',
  'choices.paymentHolds.on': 'Ja, versleuteld',
  'choices.paymentHolds.what':
    'Het bedrijf waartegen het beslag loopt, wie beslag legt, de referentie, het bedrag en de dagen. Versleuteld bewaard; alleen beheerders zien het en elke lezing wordt vastgelegd. Geen loonbeslag.',
  'choices.paymentHolds.law':
    'Na zo’n brief mag je niet meer betalen wat je schuldt en moet je binnen vijftien dagen aangifte doen (Gerechtelijk Wetboek, art. 1451 en 1452). Hoe lang je het bewaart, kies je zelf; vraag het aan je adviseur.',
  'choices.paymentHolds.link': 'Open de brieven',
  'choices.inspectionVisits.title': 'Bezoeken van een inspecteur',
  'choices.inspectionVisits.question':
    'Wil je bijhouden wat een inspecteur vroeg, de brieven en een stakingsbevel?',
  'choices.inspectionVisits.on': 'Ja, versleuteld',
  'choices.inspectionVisits.what':
    'Het bezoek, wat je moet opsturen of herstellen, brieven aan het bedrijf en hun dagen, een stakingsbevel. Tekst en foto’s worden versleuteld bewaard. Geen namen van werknemers en geen inbreuk in woorden. Een werfleider ziet alleen wat op de eigen werf te herstellen is.',
  'choices.inspectionVisits.law':
    'Gegevens over inbreuken vragen extra zorg (AVG, art. 10; wet van 30 juli 2018, art. 10). Leg eerst met je adviseur de grond, de toegang en de jaren vast.',
  'choices.inspectionVisits.link': 'Open de bezoeken',
  'holds.title': 'Beslag op wat je schuldt',
  'holds.hint':
    'Een deurwaarder of de fiscus kan beslag leggen op het geld dat je aan een leverancier of onderaannemer schuldt. Hou elke brief hier bij.',
  'holds.never':
    'Flie blokkeert geen betaling en verstuurt geen verklaring. Controleer de brief zelf en vraag een advocaat wie je moet betalen, en in welke volgorde.',
  'holds.off': 'Je bedrijf houdt deze brieven niet bij.',
  'holds.offLeft': 'Wat hier nog staat, kun je alleen lezen of verwijderen.',
  'holds.list': 'Brieven',
  'holds.none': 'Nog geen brieven.',
  'holds.kept': 'Flie wist een brief {years} jaar na het afsluiten. Een open brief blijft staan.',
  'holds.add': 'Brief toevoegen',
  'holds.change': 'Brief wijzigen',
  'holds.edit': 'Wijzigen',
  'holds.sheet': 'Gegevens voor de verklaring',
  'holds.partyName': 'Bedrijf waaraan je geld schuldt',
  'holds.partyHint': 'Alleen bedrijven. Noteer hier geen beslag op het loon van een werknemer.',
  'holds.companyNumber': 'Het ondernemingsnummer',
  'holds.claimantKind': 'Wie stuurde de brief',
  'holds.claimantKind.bailiff': 'Een gerechtsdeurwaarder',
  'holds.claimantKind.tax': 'De fiscus',
  'holds.claimantKind.other': 'Iemand anders',
  'holds.claimant': 'Naam van de afzender',
  'holds.reference': 'Referentie op de brief',
  'holds.receivedOn': 'Dag waarop je hem kreeg',
  'holds.kind': 'Wat de brief vraagt',
  'holds.kind.hold': 'Het geld vasthouden',
  'holds.kind.pay-over': 'Het geld aan de afzender betalen',
  'holds.kind.other': 'Iets anders, zoals een collectieve schuldenregeling',
  'holds.amount': 'Gevorderd bedrag in euro',
  'holds.declaredOn': 'Verklaring verstuurd op',
  'holds.closedOn': 'Afgesloten op',
  'holds.closedHint':
    'Vul dit in als het beslag opgeheven of afgehandeld is. De waarschuwing voor een betaling stopt dan.',
  'holds.state.open': 'Verklaring tegen {day} (raming)',
  'holds.state.passed': 'Verklaring moest tegen {day} (raming)',
  'holds.state.no-day': 'Eigen regels: vraag een advocaat',
  'holds.state.declared': 'Verklaard op {day}',
  'holds.state.closed': 'Afgesloten op {day}',
  'holds.received': 'ontvangen {day}',
  'holds.counted':
    'De laatste dag telt vanaf de dag dat je de brief kreeg: vijftien dagen, verschoven naar de volgende werkdag (Gerechtelijk Wetboek, art. 52, 53 en 1452). Voor een aangetekende brief telt misschien een andere eerste dag, dus wees er vroeg bij.',
  'holds.law':
    'Een bedrijf dat toch betaalt, of te laat of fout verklaart, kan aansprakelijk zijn (Gerechtelijk Wetboek, art. 1451, 1456, 1540 en 1542). Na een uitvoerend beslag betaal je het geld pas door als de afzender aantoont dat de schuldenaar verwittigd is, ten vroegste twee dagen na de vijftien dagen die op die verwittiging volgen. Verzet de schuldenaar zich, wacht dan en vraag het je adviseur (art. 1543). De inhoudingen voor RSZ, RSVZ en fiscus op werken blijven verschuldigd. Niet nagekeken door een jurist.',
  'holds.badValue': 'Controleer het ondernemingsnummer en het bedrag.',
  'holds.confirmRemove':
    'Deze brief over {name} verwijderen? Dit kan niet ongedaan gemaakt worden.',
  'holds.doc.title': 'Gegevens voor de verklaring over {name}',
  'holds.doc.to':
    'Stuur de verklaring naar de afzender en naar {name}, aangetekend of tegen ontvangstbewijs.',
  'holds.doc.by': 'Ons bedrijf',
  'holds.doc.asOf': 'Gegevens in Flie op {day}',
  'holds.doc.owed': 'Wat we schulden, volgens onze gegevens',
  'holds.doc.invoice': 'Factuur {number} van {issued}: {amount} open, te betalen tegen {due}',
  'holds.doc.credit': 'Creditnota {number} van {issued}: {amount} in ons voordeel',
  'holds.doc.noDue': 'dag niet gekend',
  'holds.doc.notApproved': 'nog niet goedgekeurd of betwist',
  'holds.doc.total': 'Totaal open: {amount}',
  'holds.doc.nothing':
    'In Flie staat geen open factuur van dit bedrijf. De verklaring blijft verplicht, ook als je niets schuldt.',
  'holds.doc.paid': 'Betalingen genoteerd sinds de brief',
  'holds.doc.paidLine': '{day}: {amount}',
  'holds.doc.paidNone': 'Geen.',
  'holds.doc.earlier': 'Eerdere open beslagen op dit bedrijf',
  'holds.doc.earlierLine': '{claimant}, ontvangen {day}, referentie {reference}',
  'holds.doc.noReference': 'geen',
  'holds.doc.check':
    'Voeg toe wat Flie niet weet: werk dat nog niet gefactureerd is, ingehouden bedragen, voorwaarden en betwistingen. Vermeld de oorzaak van elke schuld. Voeg voor de afzender kopieën van de bewijsstukken toe (Gerechtelijk Wetboek, art. 1453).',
  'holds.doc.cut': 'De lijst is niet volledig: er zijn te veel facturen of betalingen om te tonen.',
  'holds.sheetFailed': 'De facturen of betalingen konden niet gelezen worden. Probeer opnieuw.',
  'holds.warning': 'Er loopt een beslag: betaal niet uit voor je dit nagekeken hebt.',
  'holds.warningMany': 'Er lopen {count} beslagen: betaal niet uit voor je dit nagekeken hebt.',
  'holds.warningFailed': 'Flie kon niet nagaan of een schuldeiser beslag legt op dit geld.',
  'holds.open': 'Brieven openen',
  'records.error.noKey':
    'Je beheerder moet eerst de sleutel instellen die persoonsgegevens versleutelt.',
  'records.error.unreadable': 'Dit kan niet gelezen worden met de huidige versleutelingssleutel.',
  'visitsBy.title': 'Inspecties en stopzettingen',
  'visitsBy.hint':
    'Na een bezoek van een inspectie: wat werd gevraagd, tegen wanneer en wat is gedaan.',
  'visitsBy.never':
    'Flie stuurt niets naar een inspectie en zegt nooit dat het werk mag herbeginnen. De dagen zijn ramingen: controleer de brief en vraag je adviseur.',
  'visitsBy.off': 'Je bedrijf houdt geen inspecties bij.',
  'visitsBy.offLeft': 'Wat hier nog staat, kun je alleen lezen of verwijderen.',
  'visitsBy.list': 'Bezoeken',
  'visitsBy.none': 'Nog geen bezoeken.',
  'visitsBy.kept':
    'Flie wist een bezoek met de foto’s {years} jaar na het afsluiten, of nadat de werf gearchiveerd is.',
  'visitsBy.add': 'Bezoek toevoegen',
  'visitsBy.change': 'Bezoek wijzigen',
  'visitsBy.edit': 'Wijzigen',
  'visitsBy.site': 'Werf',
  'visitsBy.chooseSite': 'Kies een werf',
  'visitsBy.visitedOn': 'Dag van het bezoek',
  'visitsBy.authority': 'Wie kwam langs',
  'visitsBy.authority.labour': 'Arbeidsinspectie of sociale inspectie (federaal)',
  'visitsBy.authority.flanders': 'Vlaamse inspectie',
  'visitsBy.authority.wallonia': 'Waalse inspectie',
  'visitsBy.authority.brussels': 'Brusselse inspectie',
  'visitsBy.authority.other': 'Iemand anders, zoals de gemeente',
  'visitsBy.authorityName': 'Naam van de dienst',
  'visitsBy.authorityHint': 'De dienst, niet de inspecteur.',
  'visitsBy.reference': 'Referentie',
  'visitsBy.lines': 'Wat werd gevraagd',
  'visitsBy.linesHint': 'Noem geen werknemers en beschrijf geen inbreuk.',
  'visitsBy.line': 'Punt {number}',
  'visitsBy.addLine': 'Punt toevoegen',
  'visitsBy.dropLine': 'Punt {number} verwijderen',
  'visitsBy.lineKind': 'Soort',
  'visitsBy.lineKind.papers': 'Papieren opsturen',
  'visitsBy.lineKind.repair': 'Iets herstellen; de werfleider ziet dit',
  'visitsBy.lineKind.other': 'Iets anders',
  'visitsBy.text': 'Wat',
  'visitsBy.ordered': 'Gevraagd of bevolen',
  'visitsBy.ordered.no': 'Gevraagd',
  'visitsBy.ordered.yes': 'Bevolen',
  'visitsBy.when': 'Tegen wanneer',
  'visitsBy.when.none': 'Geen dag gegeven',
  'visitsBy.when.once': 'Meteen',
  'visitsBy.when.day': 'Een vaste dag',
  'visitsBy.dueOn': 'Laatste dag',
  'visitsBy.doneOn': 'Gedaan op',
  'visitsBy.place': 'Waar het bewijs in Flie staat',
  'visitsBy.item.snags': 'Welk opleverpunt',
  'visitsBy.item.equipment': 'Welke keuring',
  'visitsBy.item.none': 'Geen bepaalde',
  'visitsBy.place.none': 'Nergens',
  'visitsBy.place.dossier': 'Het inspectiedossier van de werf',
  'visitsBy.place.equipment': 'Keuringen van materieel',
  'visitsBy.place.snags': 'De opleverpunten van de werf',
  'visitsBy.letters': 'Brieven over een boete',
  'visitsBy.letter': 'Brief {number}',
  'visitsBy.lettersHint': 'Alleen brieven aan het bedrijf, niet aan een persoon.',
  'visitsBy.addLetter': 'Brief toevoegen',
  'visitsBy.dropLetter': 'Brief {number} verwijderen',
  'visitsBy.letterKind': 'Soort brief',
  'visitsBy.letterKind.proposal': 'Er wordt een boete overwogen',
  'visitsBy.letterKind.decision': 'Een beslissing met een boete',
  'visitsBy.letterKind.other': 'Een andere brief',
  'visitsBy.presentedOn': 'Dag waarop hij werd aangeboden',
  'visitsBy.presentedHint': 'De eerste keer dat de postbode hem aanbood, ook als er niemand was.',
  'visitsBy.remindedOn': 'Tweede brief op',
  'visitsBy.letterDueOn': 'Laatste dag volgens de brief',
  'visitsBy.letterDueHint': 'Voor de gewesten kent Flie geen termijn: typ de dag uit de brief.',
  'visitsBy.answeredOn': 'Verweer of beroep verstuurd op',
  'visitsBy.paidOn': 'Betaald op',
  'visitsBy.stop': 'Bevel om het werk stil te leggen',
  'visitsBy.stop.no': 'Nee',
  'visitsBy.stop.oral': 'Ja, mondeling',
  'visitsBy.stop.written': 'Ja, op papier',
  'visitsBy.stopOn': 'Dag van het bevel',
  'visitsBy.part': 'Welk deel van de werf',
  'visitsBy.writtenOn': 'Papier ontvangen op',
  'visitsBy.liftedOn': 'Opgeheven op',
  'visitsBy.liftedHint': 'Alleen wat de inspectie je meldde. Flie berekent dit nooit.',
  'visitsBy.closedOn': 'Afgesloten op',
  'visitsBy.closedHint': 'Een stopzetting moet eerst opgeheven zijn.',
  'visitsBy.status.closed': 'Afgesloten op {day}',
  'visitsBy.status.stopped': 'Werk stilgelegd',
  'visitsBy.status.overdue': 'Te laat',
  'visitsBy.status.open': 'Open',
  'visitsBy.status.done': 'Alles gedaan',
  'visitsBy.due.done': 'gedaan op {day}',
  'visitsBy.due.once': 'meteen',
  'visitsBy.due.day': 'tegen {day}',
  'visitsBy.due.overdue': 'te laat, moest tegen {day}',
  'visitsBy.due.none': 'geen dag gegeven',
  'visitsBy.day.presented': '{kind}: aangeboden op {day}',
  'visitsBy.day.defence': 'Verweer ten laatste {day} (raming)',
  'visitsBy.day.second': 'Een tweede brief geeft geen nieuwe termijn.',
  'visitsBy.day.pay': 'Betalen ten laatste {day} (raming)',
  'visitsBy.day.appeal': 'Beroep ten laatste {day} (raming)',
  'visitsBy.day.typed': 'Laatste dag volgens de brief: {day}',
  'visitsBy.day.unknown': 'Flie kent geen laatste dag voor deze brief: lees hem in de brief.',
  'visitsBy.day.suspended':
    'Stelde je beroep in bij de arbeidsrechtbank, dan schorst dat de betaling (wet van 2 juni 2010, art. 3). Was het een ander antwoord, betaal dan binnen de drie maanden.',
  'visitsBy.day.answered': 'Verweer of beroep verstuurd op {day}',
  'visitsBy.day.paid': 'Betaald op {day}',
  'visitsBy.stopLine.oral': 'Werk stilgelegd door een mondeling bevel op {day}: {part}',
  'visitsBy.stopLine.written': 'Werk stilgelegd door een bevel op {day}: {part}',
  'visitsBy.stopLine.whole': 'het deel is niet genoteerd',
  'visitsBy.stopLine.confirm': 'Een bevestiging op papier wordt verwacht tegen {day} (raming).',
  'visitsBy.stopLine.missing':
    'Niets genoteerd tegen {day}: vraag je adviseur. Herneem het werk niet op eigen houtje.',
  'visitsBy.stopLine.ratify':
    'Een bevel van een toezichthouder moet meestal ook binnen 14 dagen bekrachtigd worden (decreet van 14 juli 2023, art. 67, § 2), en de 45 dagen voor beroep kunnen dan lopen vanaf de brief daarover (art. 102/2). Vraag je adviseur of die er is. Herneem het werk niet op eigen houtje.',
  'visitsBy.stopLine.noDate':
    'Flie kent hier geen dag voor een bevestiging: vraag het aan de inspectie.',
  'visitsBy.stopLine.paper': 'Papier ontvangen op {day}.',
  'visitsBy.stopLine.lifted': 'Opgeheven op {day}, zoals je noteerde.',
  'visitsBy.shifts': 'Shifts die daar nog gepland zijn',
  'visitsBy.shiftsNone': 'Er zijn vanaf vandaag geen shifts gepland op deze werf.',
  'visitsBy.shiftsHint': 'Flie verwijdert er geen. Pas de planning zelf aan.',
  'visitsBy.shiftLine': '{day}, {from} tot {to}: {name}',
  'visitsBy.photo': 'Foto {number}',
  'visitsBy.addPhoto': 'Foto van het papier toevoegen',
  'visitsBy.photoPrivacy':
    'Vermijd gezichten en namen op een foto. Foto’s zijn privé en worden versleuteld bewaard.',
  'visitsBy.confirmRemove':
    'Het bezoek aan {name} met de foto’s verwijderen? Dit kan niet ongedaan gemaakt worden.',
  'visitsBy.confirmPhoto': 'Deze foto verwijderen?',
  'visitsBy.law':
    'Boetes van de arbeidsinspectie: dertig dagen voor een verweer en drie maanden om te betalen of beroep in te stellen (Sociaal Strafwetboek, art. 77 en 88; wet van 2 juni 2010, art. 3), geteld vanaf de dag van aanbieding. Vlaamse stopzetting: schriftelijke bevestiging binnen vijf werkdagen, beroep binnen 45 dagen (decreet van 14 juli 2023, art. 67 en 102/2). Niet nagekeken door een jurist.',
  'visitsBy.repairs': 'Te herstellen na een inspectie',
  'visitsBy.repairsHint':
    'Voeg een foto van de herstelling toe en meld dan dat het gedaan is. Het kantoor ziet beide.',
  'visitsBy.finish': 'Gedaan',
  'visitsBy.finishNamed': 'Gedaan: {text}',
  'records.error.notLifted': 'Noteer eerst wanneer de stopzetting is opgeheven.',
  'officeReminder.declaration':
    'Beslag bij jou als derde: de laatste dag voor je verklaring is {day}',
  'officeReminder.declarationPassed':
    'Beslag bij jou als derde: de laatste dag voor je verklaring was {day}',
  'officeReminder.maintenance': 'Onderhoud: {count} taken te doen, de eerste tegen {day}',
  'officeReminder.maintenance.one': 'Onderhoud: 1 taak te doen tegen {day}',
  'officeReminder.inspection': 'Inspectie: iets moet klaar zijn tegen {day}',
  'officeReminder.inspectionPassed': 'Inspectie: iets moest klaar zijn tegen {day}',
  'visitsBy.confirmOpen':
    'Er loopt nog een laatste dag: {day}. Het bezoek aan {name} met de foto’s toch verwijderen? Dit kan niet ongedaan gemaakt worden.',
  // On site without a signal (ADR 0175), and the technician's page (ADR 0176).
  'serviceJob.open': 'Open het toestel of de klacht',
  'serviceJob.title': 'Opdracht ter plaatse',
  'serviceJob.hint': 'Wat het kantoor over deze opdracht weet, en wat jij deed.',
  'serviceJob.off':
    'Hier is niets te tonen: je bedrijf gebruikt deze pagina niet, of de werkbon is afgesloten.',
  'serviceJob.visit': 'Registreer dit bezoek',
  'serviceJob.complaint': 'Wat er mis is',
  'serviceJob.reported': 'Gemeld op {date}',
  'serviceJob.nextStep': 'Volgende stap, van het kantoor: {step}',
  'serviceJob.repairs': 'Wat techniekers noteerden',
  'serviceJob.noRepairs': 'Nog niets genoteerd.',
  'serviceJob.repair': 'Wat heb je gedaan?',
  'serviceJob.day': 'Dag',
  'serviceJob.outcome': 'Hoe liet je het achter?',
  'serviceJob.outcome.repaired': 'Hersteld',
  'serviceJob.outcome.come-back': 'Er moet iemand terugkomen',
  'serviceJob.outcome.not-done': 'Niet hersteld',
  'serviceJob.note': 'Wat je vaststelde en deed',
  'serviceJob.noteHint': 'Alleen feiten over het werk, niets over de mensen die er wonen.',
  'serviceJob.office': 'Klopt er iets niet? Het kantoor kan het verbeteren of verwijderen.',
  'diary.offline':
    'Geen signaal. Je kunt het weer en de notitie schrijven; deze telefoon verstuurt ze later. Uren, werk en foto’s zie je weer met signaal.',
  'diary.offlineUnknown':
    'Deze telefoon heeft deze dag niet gelezen. Als iemand al iets schreef, kies je later welke tekst je bewaart.',
  'diary.waiting': 'Bewaard op deze telefoon. Het wordt verstuurd zodra er signaal is.',
  'diary.otherDays': 'Notities voor andere dagen die nog niet verstuurd zijn:',
  'diary.notSent': 'Je notitie is niet opgeslagen. {reason} Dit schreef je:',
  'diary.useMine': 'Zet mijn tekst in het formulier',
  'diary.throwAway': 'Gooi mijn tekst weg',
  'mySheets.kept': 'op deze telefoon',
  'mySheets.offline':
    'Geen signaal. Bladen met “op deze telefoon” gaan open; een link heeft signaal nodig.',
  'waste.waiting': 'Bewaard op deze telefoon. Het wordt verstuurd zodra er signaal is.',
  'waste.notSent': '{name} is niet geregistreerd: {reason}',
  'waste.correct': 'Verbeter dit',
  'sites.offline': 'Geen signaal. Dit zijn de werven die deze telefoon het laatst las.',
  'sites.offlineSite':
    'Geen signaal. Hieronder staat wat je nog kunt registreren; de rest van deze pagina heeft signaal nodig.',
  'siteTools.title': 'Gereedschap op deze werf',
  'siteTools.hint':
    'Wat het kantoor op deze werf heeft genoteerd. Zeg het aan het kantoor als er iets ontbreekt, of als hier iets staat dat niet in de lijst zit.',
  'siteTools.none': 'Het kantoor heeft op deze werf geen gereedschap genoteerd.',
  'siteTools.hireEnds': 'Huur eindigt binnenkort',
  'siteTools.hireEnded': 'Einde van de huur is voorbij',
  'siteTools.inspection': 'Keuring binnenkort',
  'siteTools.inspections': 'Wat de keuringsverslagen zeggen',
  'siteTools.inspectionsHint':
    'Het laatste verslag dat het kantoor heeft genoteerd voor wat op deze werf is gekeurd. Gebruik niet wat als niet te gebruiken is gemarkeerd. Wat hier zonder verslag staat, kan toch een keuring nodig hebben.',
  'siteTools.inspectionPast': 'Dag van de keuring is voorbij',
  'siteLog.onSite': 'Wat over deze werf wordt bijgehouden',
  'siteLog.offline':
    'Geen signaal. Je ziet wat deze telefoon bewaarde; wat je toevoegt, wordt later één keer verstuurd.',
  'siteLog.refused': 'Niet geregistreerd: {reason}',
  'siteLog.confirmRemove': 'Dit verwijderen? Dit kan niet ongedaan worden gemaakt.',
  'siteLog.time': 'Uur, indien bekend',
  'siteLog.error.photos': 'Hier passen geen foto’s meer bij.',
  'pollution.title': 'Verontreiniging op de werf',
  'pollution.hint':
    'Een brandstof- of olielek, of slechte grond bij het graven: wat er gebeurde en wie is ingelicht. Stop eerst het lek. Flie verwittigt niemand in jouw plaats.',
  'pollution.add': 'Verontreiniging noteren',
  'pollution.change': 'Aanpassen wat genoteerd is',
  'pollution.cause': 'Wat er gebeurde',
  'pollution.cause.caused': 'Veroorzaakt door ons werk',
  'pollution.cause.found': 'Gevonden in de grond',
  'pollution.day': 'Dag',
  'pollution.place': 'Plaats op de werf',
  'pollution.placeHint': 'Bijvoorbeeld: achter de loods, naast de graafmachine.',
  'pollution.product': 'Product, indien bekend',
  'pollution.litres': 'Ongeveer hoeveel liter',
  'pollution.about': 'ongeveer {litres} liter',
  'pollution.measures': 'Eerste maatregelen',
  'pollution.decision': 'Beslissing van de overheid ontvangen op',
  'pollution.decisionHint': 'In Vlaanderen duurt de sanering daarna hoogstens 180 dagen.',
  'pollution.told': 'Wie is ingelicht',
  'pollution.toldNobody': 'Nog niemand genoteerd.',
  'pollution.tellAdd': 'Noteren wie is ingelicht',
  'pollution.party': 'Wie',
  'pollution.party.authority': 'Overheid',
  'pollution.party.client': 'Opdrachtgever',
  'pollution.party.operator': 'Exploitant of eigenaar van de grond',
  'pollution.party.insurer': 'Verzekeraar',
  'pollution.party.soil-expert': 'Bodemdeskundige',
  'pollution.party.other': 'Iemand anders',
  'pollution.whom': 'Organisatie',
  'pollution.whomHint': 'Bijvoorbeeld de gemeente. Een naam van een persoon is niet nodig.',
  'pollution.toldOn': 'Ingelicht op',
  'pollution.how': 'Hoe',
  'pollution.how.phone': 'Telefonisch',
  'pollution.how.email': 'Per e-mail',
  'pollution.how.in-person': 'Persoonlijk',
  'pollution.how.form': 'Met een officieel formulier',
  'pollution.how.other': 'Op een andere manier',
  'pollution.tell.flanders.caused':
    'Vlaanderen: de exploitant, gebruiker of eigenaar van de grond meldt het meteen aan de overheid. Dat is de burgemeester, of OVAM voor grond van een gemeente, een inrichting van klasse 1 of een lopend bodemonderzoek. Spreek met de opdrachtgever af wie meldt.',
  'pollution.tell.flanders.found':
    'Vlaanderen: licht de opdrachtgever in en spreek af wie de gemeente of OVAM vraagt wat nodig is.',
  'pollution.tell.brussels.caused':
    'Brussel: wie het veroorzaakte, meldt het zo snel mogelijk aan drie partijen: Leefmilieu Brussel, de exploitant, en de eigenaar of andere houder van een zakelijk recht op de grond, als die bekend is.',
  'pollution.tell.brussels.found':
    'Brussel: licht zo snel mogelijk zowel de eigenaar (of andere houder van een zakelijk recht) als de exploitant van de grond in. Kunt u niet achterhalen wie dat zijn, meld het dan aan Leefmilieu Brussel. Zodra zij het weten, moeten zij het zelf aan Leefmilieu Brussel melden.',
  'pollution.tell.wallonia.caused':
    'Wallonië: wie de werken uitvoert, licht de opdrachtgever, de exploitant of de bewaarder van de grond in. Vraag wie de overheid belt. Ligt de verontreiniging boven de wettelijke waarden, dan licht de exploitant of bewaarder van de grond meteen de toezichthoudende ambtenaar en het gemeentecollege in (decreet van 1 maart 2018, art. 6). Vraag uw adviseur of u tijdens de werken de bewaarder bent.',
  'pollution.tell.wallonia.found':
    'Wallonië: wie de werken uitvoert, licht de opdrachtgever, de exploitant of de bewaarder van de grond in. Ligt de verontreiniging boven de wettelijke waarden, dan licht de exploitant of bewaarder van de grond meteen de toezichthoudende ambtenaar en het gemeentecollege in (decreet van 1 maart 2018, art. 6). Vraag uw adviseur of u tijdens de werken de bewaarder bent.',
  'pollution.reportBy':
    'Vlaanderen: meld meteen, wacht niet op deze dag. {date} is dag 30, de laatste dag voor de korte procedure.',
  'pollution.askAuthority':
    'Vlaanderen: dag 30 was {date} en er is nog geen overheid genoteerd als ingelicht. Meld het nu en vraag de overheid welke procedure geldt.',
  'pollution.cleanBy':
    'Vlaanderen: dag 180 na de beslissing, voor de sanering in de korte procedure, is {date}.',
  'pollution.paper': 'Feiten op één blad',
  'pollution.paperTitle': 'Verontreiniging op de werf: de feiten',
  'pollution.none': 'Geen verontreiniging genoteerd op deze werf.',
  'pollution.law':
    'Bronnen: Vlaams Bodemdecreet van 27 oktober 2006 (schadegevallen), Brusselse ordonnantie van 5 maart 2009, art. 4, Waals bodemdecreet van 1 maart 2018, art. 6, en besluit van 5 juli 2018, art. 28. Flie beslist niet of iets gemeld moet worden. Geen specialist heeft deze lezing nagekeken.',
  'signs.title': 'Signalisatie rond ons werk',
  'signs.hint':
    'Wie verantwoordelijk is voor de signalisatie, de controlerondes en de oproepen. Flie vraagt geen locatie en zegt nooit dat de signalisatie in orde is met de regels.',
  'signs.error.noPermit':
    'Dit is voor een werf met een vergunning op de openbare weg. Noteer die eerst op de werfpagina.',
  'signs.round': 'Controleronde',
  'signs.madeToday': 'Vandaag is een ronde genoteerd.',
  'signs.noneToday': 'Vandaag nog geen ronde genoteerd.',
  'signs.missing':
    'Signalisatie op {site}: vandaag nog geen ronde genoteerd. Laatste ronde: {day}.',
  'signs.missingFirst':
    'Signalisatie op {site}: nog geen enkele ronde genoteerd, ook vandaag niet.',
  'signs.missingMore': 'En nog {count} werven zonder ronde vandaag.',
  'signs.noPermitToday': 'Geen vergunning geldt vandaag, dus er wordt geen ronde gevraagd.',
  'signs.reason': 'Waarom',
  'signs.reason.daily': 'Dagelijkse ronde',
  'signs.reason.weather': 'Na slecht weer',
  'signs.reason.weekend': 'Voor het weekend',
  'signs.remark': 'Opmerking',
  'signs.remarkHint': 'Schrijf wat niet in orde was en wat je deed. Geen namen van personen.',
  'signs.inOrder': 'In orde',
  'signs.notInOrder': 'Niet in orde',
  'signs.law.daily':
    'Wallonië: de wet vraagt elke dag een controle van de signalisatie, en na slecht weer (besluit van 16 december 2020, art. 4). Een schriftelijk verslag vraagt ze niet.',
  'signs.law.decree':
    'Buiten Wallonië: de signalisatie blijft proper en op haar plaats tijdens de hele duur van de werken, en wat buiten de uren niet nodig is, wordt afgedekt of weggenomen (ministerieel besluit van 7 mei 1999). Flie vond geen regel over een dagelijkse controle.',
  'signs.law.after-code':
    'Buiten Wallonië: het verkeersreglement achter het besluit van 7 mei 1999 eindigde op 1 juni 2027. Vraag de wegbeheerder welke regels nu gelden.',
  'signs.law.ghent':
    'In Gent, voor infrastructuurwerken: een naam en nummer dag en nacht bereikbaar, en herstel binnen 1 uur als de veiligheid in gevaar is, anders binnen 24 uur (reglement van 2021, art. 21). Lees je vergunning voor andere gemeenten.',
  'signs.contacts': 'Wie verantwoordelijk is voor de signalisatie',
  'signs.noContact': 'Nog niemand genoteerd.',
  'signs.worker': 'Een van onze werknemers',
  'signs.outside': 'Iemand van buiten het bedrijf',
  'signs.name': 'Naam',
  'signs.phone': 'Telefoonnummer',
  'signs.phoneHint': 'Een werknummer, bereikbaar zolang de signalisatie er staat.',
  'signs.firm': 'Signalisatiebedrijf',
  'signs.addContact': 'Deze persoon toevoegen',
  'signs.rounds': 'Controlerondes',
  'signs.noRounds': 'Nog geen rondes genoteerd.',
  'signs.calls': 'Oproepen over de signalisatie',
  'signs.noCalls': 'Geen oproepen genoteerd.',
  'signs.addCall': 'Deze oproep noteren',
  'signs.call.received': 'Oproep ontvangen',
  'signs.call.onSite': 'Iemand ter plaatse',
  'signs.call.repaired': 'Hersteld',
  'signs.caller': 'Wie belde',
  'signs.caller.police': 'Politie',
  'signs.caller.city': 'Gemeente of wegbeheerder',
  'signs.caller.client': 'Opdrachtgever',
  'signs.caller.other': 'Iemand anders',
  'signs.callRemark': 'Waarover het ging',
  'signs.callRemarkHint': 'Geen namen van personen.',
  'signs.sheet': 'Blad om af te drukken',
  'signs.sheetHint': 'Alleen dagen met een vergunning. Een dag zonder ronde blijft leeg.',
  'signs.sheetTitle': 'Signalisatie rond het werk: controlerondes',
  'signs.day': 'Dag',
  'signs.keep': 'Hoe lang dit bewaard blijft',
  'signs.keepText':
    'Namen, nummers, rondes en oproepen worden versleuteld bewaard en na {years} jaar gewist, of vroeger als iemand ze verwijdert. Foto’s ook; zet er toch geen mensen op.',
  'signs.removeAll': 'Alles over de signalisatie van deze werf verwijderen',
  'pumping.title': 'Grondwater bemalen',
  'pumping.hint':
    'De melding, de pompen, waar het water naartoe gaat en de meterstanden. Flie berekent geen heffing en dient niets in.',
  'pumping.otherRegion':
    'Dit zijn de Vlaamse regels. Flie las de Brusselse en Waalse regels over bemaling niet: vraag het aan het gewest.',
  'pumping.regionUnknown':
    'Het gewest van deze werf is niet genoteerd. Het advies hieronder gaat over Vlaanderen.',
  'pumping.yearLink': 'Volumes per jaar op alle werven',
  'pumping.readings': 'Meterstanden',
  'pumping.noReadings': 'Nog geen meterstanden.',
  'pumping.lower':
    'Deze stand is lager dan de vorige. Klopt dat, of is de meter vervangen? Geef de nieuwe meter dan een eigen nummer.',
  'pumping.meter': 'Meternummer',
  'pumping.meterHint': 'Een nieuwe meter krijgt een eigen nummer.',
  'pumping.readOn': 'Afgelezen op',
  'pumping.volume': 'Stand in m³',
  'pumping.addReading': 'Meterstand toevoegen',
  'pumping.none': 'Geen bemaling genoteerd op deze werf.',
  'pumping.add': 'Bemaling noteren',
  'pumping.change': 'Bemaling aanpassen',
  'pumping.formHint': 'Laat leeg wat je nog niet weet.',
  'pumping.label': 'Naam, zoals de kelder',
  'pumping.reference': 'Kenmerk van de melding of vergunning',
  'pumping.holder': 'Houder',
  'pumping.driller': 'Boorbedrijf',
  'pumping.capacity': 'Capaciteit van alle pompen samen, m³ per uur',
  'pumping.capacityHint': 'De hoogste capaciteit op de plaatjes van de pompen.',
  'pumping.perHour': '{volume} m³ per uur',
  'pumping.route': 'Waar het water naartoe gaat',
  'pumping.route.sewer-plant': 'Openbare riolering naar een zuiveringsinstallatie',
  'pumping.route.sewer': 'Openbare riolering, andere of niet bekend',
  'pumping.route.surface': 'Gracht of waterloop',
  'pumping.route.soil': 'Terug in de bodem',
  'pumping.route.reuse': 'Hergebruikt',
  'pumping.route.other': 'Ergens anders',
  'pumping.consentReference': 'Kenmerk van de toelating om te lozen',
  'pumping.acknowledgedOn': 'Akte of vergunning van',
  'pumping.startedOn': 'Bemaling gestart op',
  'pumping.stoppedOn': 'Bemaling gestopt op',
  'pumping.consentOn': 'Toelating om te lozen gegeven op',
  'pumping.asked.today':
    'Vandaag geen meterstand. Op elk van de eerste vijf werkdagen na de start wordt er een gevraagd.',
  'pumping.asked.week':
    'Deze week geen meterstand. Na de eerste vijf werkdagen wordt er elke week een gevraagd.',
  'pumping.firstDays': 'Lees de meter af op {days}, daarna elke week.',
  'pumping.outsideRhythm':
    'Akte van voor 1 juli 2025 en gestart uiterlijk op 31 december 2026: dit ritme van meterstanden geldt niet. Lees de voorwaarden van je vergunning.',
  'pumping.consentMissing':
    'Meer dan 10 m³ per uur in een riolering met zuiveringsinstallatie: alleen met de uitdrukkelijke toelating van de exploitant van die installatie. Er is er geen genoteerd.',
  'pumping.consentOf': 'Toelating om te lozen van {date}, kenmerk {reference}.',
  'pumping.return':
    'Meer dan 10 m³ per uur in de openbare riolering: mogelijk moet er voor 15 maart van het volgende jaar een aangifte bij de Vlaamse Milieumaatschappij. Ga na wie die indient.',
  'pumping.capacityUnknown':
    'Het debiet van de pomp is niet genoteerd. Boven 10 m³ per uur in de openbare riolering moet de exploitant van de zuiveringsinstallatie toestemmen en kan een aangifte nodig zijn vóór 15 maart van het volgende jaar. Vul het debiet in.',
  'pumping.law':
    'Bronnen: VLAREM II, art. 5.53.6.1.2 en 5.53.6.1.3, en het decreet integraal waterbeleid, art. 4.2.1.1.6 en 4.2.4.1. Geen specialist heeft deze lezing nagekeken.',
  'pumping.error.number': 'Typ een getal in m³, zoals 12,5.',
  'pumping.yearTitle': 'Opgepompt grondwater per jaar',
  'pumping.yearHint':
    'Volume per bemaling en waar het water naartoe ging, berekend uit de meterstanden.',
  'pumping.year': 'Kalenderjaar',
  'pumping.yearNone': 'Geen bemaling genoteerd in dit jaar.',
  'pumping.yearEndMissing':
    'De meterstand op het einde van het jaar ontbreekt. Het volume rond nieuwjaar kan niet gesplitst worden en telt niet mee.',
  'pumping.single':
    'Een meter met één stand meet nog niets. Voeg de stand bij het begin en op het einde toe.',
  'pumping.returnBefore':
    'Mogelijk moet er voor {date} een aangifte gebeuren. Ga na wie die indient.',
  'pumping.returnChecked': 'Iemand heeft de aangifte voor dit jaar nagekeken.',
  'pumping.markChecked': 'Aangifte nagekeken: {site}, {job}',
  'facilities.title': 'Toiletten, wasplaats, refter en eerste hulp',
  'facilities.hint':
    'Wat de sector-cao vraagt voor de mensen die samen gepland zijn, en wie ervoor zorgt. Plannen blijft mogelijk, wat er ook ontbreekt.',
  'facilities.supervisorHint':
    'Wie op deze werf waarvoor zorgt, zoals het kantoor het noteerde. Klopt er iets niet of ontbreekt er iets? Vraag het aan het kantoor.',
  'facilities.numbers': 'De aantallen',
  'facilities.otherCommittee':
    'Je arbeiders vallen niet onder paritair comité 124. Het koninklijk besluit van 25 januari 2001 vraagt toiletten, wasplaatsen en een plaats om te eten, zonder aantallen. Kijk in de cao van je eigen sector.',
  'facilities.committeeUnknown':
    'Deze aantallen gelden voor paritair comité 124. Je comité is nog niet genoteerd.',
  'facilities.notCounted': 'Niet geteld: vanaf vandaag is niemand op deze werf gepland.',
  'facilities.from': 'Vanaf',
  'facilities.people': 'Mensen samen',
  'facilities.canteenArea': 'Oppervlakte refter',
  'facilities.othersMissing':
    'Mensen van andere bedrijven zijn nog niet geteld. Vul hun aantal hieronder in.',
  'facilities.small':
    'Heel uitzonderlijk kan een andere regeling bij zeer korte werken en kleine werven (5 arbeiders), als het werk kort duurt en de gewone regeling materieel onmogelijk is. Vraag het eerst aan de arbeidsarts (art. 30). Tot dan blijven de aantallen.',
  'facilities.urinals': 'Toiletten mogen urinoirs vervangen.',
  'facilities.washbasins': 'Eén wastafel per 4 toiletten of urinoirs (art. 27).',
  'facilities.chemical':
    'Chemische toiletten: alleen als aanvulling, bij wegenwerken en grote werven waar gewone toiletten niet dicht bij het werk kunnen, één per 10 mensen (art. 31).',
  'facilities.showersFor': 'Douches zijn geteld omdat je antwoordde dat het werk ze nodig maakt.',
  'facilities.showersUnknown':
    'Douches worden alleen gevraagd voor het werk dat art. 24 opsomt. Antwoord hieronder.',
  'facilities.moving':
    'Uitzonderlijk mag op verplaatsbare of ver uitgespreide werven een kleine gecombineerde unit met kleedkamer en refter, na advies van de arbeidsarts. Toiletten en douches blijven verplicht, dichtbij of op een centrale plaats (art. 30bis).',
  'facilities.changing':
    'Kleedkamers moeten apart zijn voor mannen en vrouwen, met kasten (art. 2, 14 en 15).',
  'facilities.law':
    'Bronnen: cao van 10 maart 2016 van paritair comité 124 (art. 2, 3, 14, 15, 17, 23, 24, 27, 30 en 31), gewijzigd op 9 november 2017, en het koninklijk besluit van 25 januari 2001. Geen specialist heeft deze lezing nagekeken.',
  'facilities.who': 'Wie zorgt waarvoor',
  'facilities.copy': 'Overnemen van {site}',
  'facilities.others': 'Mensen van andere bedrijven die er tegelijk zijn',
  'facilities.othersHint': 'Laat leeg zolang niemand ze telde.',
  'facilities.showerWork': 'Zijn er douches nodig voor dit werk?',
  'facilities.showerWorkHint': 'Art. 24 van de cao somt de soorten werk op.',
  'facilities.item.toilets': 'Toiletten',
  'facilities.item.urinals': 'Urinoirs',
  'facilities.item.taps': 'Kranen',
  'facilities.item.showers': 'Douches',
  'facilities.item.canteen': 'Refter',
  'facilities.item.changing': 'Kleedkamers',
  'facilities.item.firstAid': 'Eerste hulp',
  'facilities.by': 'Wie zorgt ervoor',
  'facilities.by.nobody': 'Nog niet afgesproken',
  'facilities.by.own': 'Ons bedrijf',
  'facilities.by.main-contractor': 'Hoofdaannemer',
  'facilities.by.subcontractor': 'Onderaannemer',
  'facilities.by.client': 'Opdrachtgever',
  'facilities.by.other': 'Iemand anders',
  'facilities.kept': 'Waar de schriftelijke afspraak bewaard wordt',
  'facilities.firstAidNote':
    'Als niemand van de geplande mensen een geldig attest eerste hulp heeft, vraagt de startcontrole wie eerste hulp geeft. Een ander bedrijf hier aanduiden is een antwoord.',
  'facilities.paper': 'Afspraak met een onderaannemer',
  'facilities.paperHint':
    'Druk af en laat beiden tekenen. Flie bewaart de naam die je hier typt niet.',
  'facilities.subcontractor': 'Naam van de onderaannemer',
  'facilities.doc.title': 'Afspraak over de voorzieningen op de werf',
  'facilities.doc.site': 'Werf: {site}',
  'facilities.doc.main': 'Aannemer: {name}',
  'facilities.doc.sub': 'Onderaannemer: {name}',
  'facilities.doc.cleaning': '(schoongemaakt door: {name})',
  'facilities.doc.terms':
    'Beide partijen mogen de voorzieningen gebruiken, houden ze proper en in goede staat, en verwittigen elkaar als iets ontbreekt of stuk is. Zorgt de onderaannemer niet voor wat is afgesproken, dan doet de aannemer het op kosten van de onderaannemer.',
  'facilities.doc.signMain': 'Datum, naam en handtekening voor de aannemer:',
  'facilities.doc.signSub': 'Datum, naam en handtekening voor de onderaannemer:',
  'ready.code.first-aid-open':
    '{site}: wie geeft hier eerste hulp? Niemand van de geplande mensen heeft een attest eerste hulp dat nog geldig is of, zonder einddatum, van het voorbije jaar is (bijscholing is in principe elk jaar nodig: Codex welzijn op het werk, art. I.5-9). Doet een ander bedrijf het, noteer dat op de pagina over toiletten, refter en eerste hulp.',
  'ready.code.operator-before-placing':
    '{devices} op {site}: jij en de klant moeten de netbeheerder samen inlichten vóór de plaatsing (technisch reglement elektriciteit van Brussel, art. 3.25, § 7, en art. 3.71, § 3). Er is geen dag genoteerd. Vul bij de geplaatste toestellen ‘Verstuurd op’ in zodra het gebeurd is.',
  'ready.code.operator-before-service':
    '{devices} op {site}: licht samen met de klant de netbeheerder in vóór de indienststelling. Het Brusselse reglement noemt ook dertig dagen erna (art. 2.5); de netbeheerder kan zeggen wat geldt. Er is geen dag genoteerd. Vul bij de geplaatste toestellen ‘Verstuurd op’ in zodra het gebeurd is.',
  'ready.code.operator-region-unknown':
    '{devices} op {site}: het gewest van de werf is niet genoteerd, dus Flie weet niet of de netbeheerder vooraf ingelicht moet worden.',
  'ready.openDevices': 'Open de geplaatste toestellen',
  'officeReminder.incident': 'Datalek: beslis tegen {at} of je de autoriteit inlicht',
  'officeReminder.incidentPassed':
    'Datalek: het moment om de autoriteit in te lichten was {at}, en er is geen beslissing genoteerd',
  'officeReminder.request': 'Privacyvraag: antwoord ten laatste op {day}',
  'officeReminder.requestPassed': 'Privacyvraag: de laatste dag om te antwoorden was {day}',
  'officeReminder.privacyPapers': 'Instellingen gewijzigd sinds je ontwerp van de privacypapieren',
  'officeReminder.term':
    '{count} termijnen die je een onderaannemer of leverancier gaf, zijn verstreken',
  'officeReminder.term.one': '1 termijn die je een onderaannemer of leverancier gaf, is verstreken',
  'officeReminder.contract': '{count} contracten met particuliere klanten hebben een uiterste dag',
  'officeReminder.contract.one': '1 contract met een particuliere klant heeft een uiterste dag',
  'officeReminder.toilets':
    '{site}: {people} mensen samen gepland op {day}. De sector-cao vraagt dan meer: toiletten {toilets}, urinoirs {urinals}',
  'officeReminder.review': '{site}: {count} risicoanalyses om opnieuw te bekijken',
  'officeReminder.review.one': '{site}: 1 risicoanalyse om opnieuw te bekijken',
  'officeReminder.reviewMore': 'Nog {count} werven met een risicoanalyse om opnieuw te bekijken',
  'officeReminder.receipts': '{site}: {count} afvalafvoeren zonder geregistreerd ontvangstbewijs',
  'officeReminder.pollution':
    '{site}: verontreiniging door ons op {day}, en er is nog geen melding aan de overheid of de klant genoteerd. Meld meteen; deze pagina zegt aan wie.',
  'officeReminder.notSent':
    '{count} facturen zijn geweigerd door de Peppol-provider of nog niet bevestigd',
  'officeReminder.notSent.one':
    '1 factuur is geweigerd door de Peppol-provider of nog niet bevestigd',
  'officeReminder.certificate':
    '{count} andere veiligheidsattesten van werknemers lopen binnenkort af of zijn pas afgelopen',
  'officeReminder.certificate.one':
    '1 ander veiligheidsattest van een werknemer loopt binnenkort af of is pas afgelopen',
  'officeReminder.training':
    '{count} werknemers van wie de opleiding diisocyanaten binnenkort afloopt of afgelopen is',
  'officeReminder.training.one':
    '1 werknemer van wie de opleiding diisocyanaten binnenkort afloopt of afgelopen is',
  'officeReminder.products':
    '{count} gevaarlijke producten in gebruik zonder veiligheidsinformatieblad, of zonder antwoord over diisocyanaten',
  'officeReminder.products.one':
    '1 gevaarlijk product in gebruik zonder veiligheidsinformatieblad, of zonder antwoord over diisocyanaten',
  'officeReminder.register':
    '{site}: {count} afvalafvoeren van een vorige maand met lege kolommen in het Vlaamse register',
  'officeReminder.register.one':
    '{site}: 1 afvalafvoer van een vorige maand met lege kolommen in het Vlaamse register',
  'officeReminder.registerMore':
    'Afvalafvoeren met lege registerkolommen op andere werven: {count}',
  'officeReminder.receipts.one': '{site}: 1 afvalafvoer zonder geregistreerd ontvangstbewijs',
  'officeReminder.receiptsMore':
    'Afvalafvoeren zonder geregistreerd ontvangstbewijs op andere werven: {count}',
  'officeReminder.repay': '{count} goedgekeurde bonnetjes zonder geregistreerde terugbetaling',
  'officeReminder.repay.one': '1 goedgekeurd bonnetje zonder geregistreerde terugbetaling',
  'officeReminder.starter':
    '{count} datums over de looncategorie van een werknemer, als die in het vak begint. De eerste: {day}.',
  'officeReminder.starter.one':
    '1 datum over de looncategorie van een werknemer, als die in het vak begint: {day}.',
  'officeReminder.pumping':
    '{count} bemalingen van vorig jaar: ga na wie voor 15 maart de aangifte indient',
  'officeReminder.pumping.one':
    '1 bemaling van vorig jaar: ga na wie voor 15 maart de aangifte indient',
  'officeReminder.publicAdvances':
    '{count} voorschotten op overheidsopdrachten zijn 30 dagen of langer geleden gevraagd en nog niet ontvangen',
  'officeReminder.publicAdvances.one':
    '1 voorschot op een overheidsopdracht is 30 dagen of langer geleden gevraagd en nog niet ontvangen',
  'officeReminder.publicLetters':
    '{count} brieven bij overheidsopdrachten moeten snel weg, of zijn te laat',
  'officeReminder.publicLetters.one':
    '1 brief bij een overheidsopdracht moet snel weg, of is te laat',
  'safety.kind.road-signs': 'Signalisatie plaatsen',
  'choices.pollutionLog.title': 'Verontreiniging op de werf',
  'choices.pollutionLog.question': 'Noteer je een lek of slechte grond in Flie?',
  'choices.pollutionLog.on': 'Ja, kantoor en werfleiders noteren het per werf.',
  'choices.pollutionLog.what':
    'Wat er gebeurde, foto’s, en wie wanneer is ingelicht. Namen van personen zijn niet nodig.',
  'choices.pollutionLog.law':
    'Elk gewest bepaalt wie je hoe snel inlicht. Geen gelezen regel vraagt deze lijst.',
  'choices.signRounds.title': 'Controlerondes van de signalisatie',
  'choices.signRounds.question': 'Noteer je rondes en oproepen over de signalisatie in Flie?',
  'choices.signRounds.on': 'Ja, op werven met een vergunning op de openbare weg.',
  'choices.signRounds.years': 'Aantal jaren bewaren',
  'choices.signRounds.yearsHint':
    'Van 1 tot 10. Flie wist oudere ’s nachts, ook als dit uit staat. Geen gelezen wet geeft een termijn: vraag het aan je verzekeraar.',
  'choices.signRounds.what':
    'Naam en nummer van wie verantwoordelijk is, wie een ronde deed, en oproepen. Versleuteld bewaard. Geen locatie.',
  'choices.signRounds.law':
    'Alleen in de Waalse regels is een dagelijkse controle gevonden, en die vragen geen schriftelijk verslag.',
  'choices.pumpingLog.title': 'Grondwater bemalen',
  'choices.pumpingLog.question': 'Hou je de meterstanden van bemalingen bij in Flie?',
  'choices.pumpingLog.on': 'Ja, per werf, met een lijst per jaar.',
  'choices.pumpingLog.what':
    'De melding, de pompen, waar het water naartoe gaat en de meterstanden. Er wordt geen heffing berekend.',
  'choices.pumpingLog.law':
    'VLAREM II vraagt in Vlaanderen meterstanden op de eerste vijf werkdagen en daarna wekelijks. De andere gewesten zijn niet gelezen.',
  'extras.title': 'Meerwerk dat de klant goedkeurt',
  'extras.intro':
    'Markeer deze offerte als meerwerk om de klant de prijs te laten goedkeuren en die goedkeuring met dag en versie te bewaren.',
  'extras.mark': 'Dit is meerwerk',
  'extras.unmark': 'Dit is geen meerwerk',
  'extras.customer': 'Klant die de prijs ziet en mag goedkeuren',
  'extras.customerHint':
    'Alleen klanten met toegang tot dit project. Een verstuurde versie verschijnt in hun eigen pagina, zonder je kosten. Kies wie het contract tekende.',
  'extras.nobody': 'Niemand: goedkeuring op papier',
  'extras.noAccess': 'Een klant zonder toegang tot dit project vandaag',
  'extras.saved': 'Opgeslagen.',
  'extras.notShown':
    'Verstuurd, maar geen klant ziet het in Flie. Noteer de goedkeuring op papier hieronder.',
  'extras.waiting': 'Wacht op antwoord van {name}.',
  'extras.missing':
    'Versie {version} is aanvaard, maar er is geen goedkeuring van de klant genoteerd.',
  'extras.approved':
    '{name} keurde versie {version} goed voor {amount} inclusief belasting, in de klantpagina op {day}.',
  'extras.refused': '{name} weigerde versie {version} in de klantpagina op {day}.',
  'extras.approvedOnPaper':
    'Versie {version} is op papier goedgekeurd op {day}, voor {amount} inclusief belasting. Papier: {reference}.',
  'extras.noReference': 'plaats niet genoteerd',
  'extras.formerCustomer': 'Een vroegere klant',
  'extras.paper': 'Goedkeuring van versie {version} op papier',
  'extras.day': 'Dag waarop de klant tekende',
  'extras.reference': 'Waar het getekende papier ligt',
  'extras.record': 'Goedkeuring noteren',
  'extras.correct': 'Goedkeuring verbeteren',
  'extras.recorded': 'De goedkeuring is genoteerd en de versie is aanvaard.',
  'extras.law':
    'Voor een gebouw tegen een vaste prijs volgens een afgesproken plan vraagt de wet de schriftelijke goedkeuring van de eigenaar voor het meerwerk en de prijs (oud Burgerlijk Wetboek, art. 1793, voor contracten van vóór 1 september 2027). Flie zegt niet of een goedkeuring in de klantpagina als schriftelijk telt: vraag een getekend papier als het ertoe doet.',
  'extras.error.changed': 'Dit is gewijzigd sinds het getoond werd. Lees het hieronder opnieuw.',
  'extras.error.answered': 'De klant heeft al op deze versie geantwoord.',
  'customerExtras.title': 'Meerwerk',
  'customerExtras.name': '{title}, versie {version}',
  'customerExtras.hint':
    '{company} vraagt uw goedkeuring voor dit werk wordt uitgevoerd. Vragen? Neem eerst contact op met het kantoor.',
  'customerExtras.approve': 'Goedkeuren…',
  'customerExtras.refuse': 'Weigeren…',
  'customerExtras.askApprove':
    'U keurt dit meerwerk goed, versie {version}, voor {amount} inclusief belasting. U kunt uw antwoord hier achteraf niet wijzigen.',
  'customerExtras.askRefuse':
    'U weigert dit meerwerk, versie {version}. U kunt uw antwoord hier achteraf niet wijzigen.',
  'customerExtras.confirmApprove': 'Ja, ik keur goed',
  'customerExtras.confirmRefuse': 'Ja, ik weiger',
  'customerExtras.sent': 'Uw antwoord is genoteerd.',
  'customerExtras.approved': 'U keurde dit goed op {day}.',
  'customerExtras.refused': 'U weigerde dit op {day}.',
  'handoverShare.title': 'Delen met de klant',
  'handoverShare.intro':
    'Elke klant met toegang tot dit project leest de aangevinkte delen, zoals ze nu op deze pagina staan. Een latere wijziging ziet de klant pas als je een nieuwe versie deelt.',
  'handoverShare.parts': 'Delen die je deelt',
  'handoverShare.names':
    'Kijk eerst titels en teksten na: iemand kan er een naam van een persoon in getypt hebben.',
  'handoverShare.share': 'Deze versie delen',
  'handoverShare.shared':
    'Gedeeld. Laat de klant weten dat het klaarstaat: Flie stuurt geen bericht.',
  'handoverShare.versions': 'Gedeelde versies',
  'handoverShare.version': 'Versie {version}, gedeeld op {day}. Regels: {count}',
  'handoverShare.notReceived': 'Nog geen klant bevestigde de ontvangst.',
  'handoverShare.received': '{name} ontving het op {day}',
  'handoverShare.withdrawn': 'Ingetrokken op {day}. De regels zijn verwijderd.',
  'handoverShare.withdraw': 'Intrekken en verwijderen',
  'handoverShare.withdrawOne': 'Intrekken en verwijderen: versie {version}',
  'handoverShare.error.size':
    'Dit is te veel voor één bestand. Vink een deel uit en probeer opnieuw.',
  'customerHandover.title': 'Opleverdossier, versie {version} van {day}',
  'customerHandover.intro':
    'Wat {company} noteerde voor de oplevering van dit project. Een deel met “Niet vastgelegd” staat nog open of wordt elders bewaard.',
  'customerHandover.changes': 'Gewijzigd sinds versie {version}: {count}',
  'customerHandover.receive': 'Ik heb dit dossier ontvangen',
  'customerHandover.received': 'U bevestigde op {day} dat u deze versie ontving.',
  'customerHandover.receiveHint':
    'Dit zegt alleen dat u het dossier ontving. U aanvaardt er de werken niet mee.',
  'invoices.extra': 'meerwerk',
  'invoices.extraApproved': 'Meerwerk: de klant keurde versie {version} goed op {day}.',
  'invoices.extraMissing':
    'Meerwerk: voor versie {version} is geen goedkeuring van de klant genoteerd. Je kunt het toch factureren.',
  'invoices.addWhole': 'Alle {count} niet-gefactureerde regels van “{title}” toevoegen',
  'sitePermits.file.add': 'Vergunning toevoegen als pdf (hoogstens 5 MB)',
  'sitePermits.file.replace': 'Pdf vervangen',
  'sitePermits.file.of': 'Pdf van “{name}”',
  'sitePermits.file.open': 'Vergunning downloaden (pdf)',
  'sitePermits.file.openOne': '“{name}” downloaden (pdf)',
  'sitePermits.file.saved': 'Pdf versleuteld opgeslagen.',
  'sitePermits.file.remove': 'Pdf verwijderen',
  'sitePermits.file.removeOne': 'Pdf van “{name}” verwijderen',
  'sitePermits.file.confirmRemove':
    'De pdf van “{name}” verwijderen? De data en voorwaarden van de vergunning blijven.',
  'sitePermits.file.removed': 'Pdf verwijderd.',
  'sitePermits.file.noStorage':
    'Deze installatie heeft geen bestandsopslag, dus de vergunning kan hier niet bewaard worden.',
  'sitePermits.file.stale':
    'Iemand heeft deze vergunning intussen gewijzigd. Laad de pagina opnieuw en probeer nog eens.',
  'sitePermits.file.copy':
    'De pdf is een kopie om te lezen. Voor een Brusselse uitvoeringsvergunning voor werken op de openbare weg volstaat op verzoek een digitale versie of een kopie op papier, samen met de wijzigingen, de bijzondere voorwaarden en het bericht van opstarting. Voor andere vergunningen vonden we geen regel dat een digitale versie volstaat: bewaar de vergunning zelf bij de werken. Voor een stedenbouwkundige vergunning in Brussel of Wallonië moet de vergunning met het dossier, of een gewaarmerkt afschrift, er liggen. Flie controleert niet of dit bestand volledig is. Een AI-lezing; geen jurist keek ze na.',
  'guiding.open': 'Checklist voor wie het verkeer regelt',
  'guiding.title.until': 'Verkeer regelen bij onze werken (werfopzichter)',
  'guiding.title.from': 'Verkeer regelen bij onze werken (signaalgever)',
  'guiding.law': 'regel',
  'guiding.advice': 'advies',
  'guiding.named':
    'Alleen wie het bedrijf voor deze taak aanwees, regelt het verkeer. Niet zeker? Vraag het eerst aan het kantoor.',
  'guiding.task':
    'Je regelt het verkeer alleen hier, voor de veiligheid van wie aan deze werken werkt. Je bent geen politie en geen gemachtigd opzichter aan een school.',
  'guiding.instructed': 'Begin pas als iemand je deze taak heeft uitgelegd.',
  'guiding.age18': 'Je moet minstens 18 jaar zijn.',
  'guiding.young': 'Jonger dan 18? Vraag het eerst aan het kantoor.',
  'guiding.disc.until':
    'Leg het verkeer stil met de schijf met het bord C3 op beide kanten: minstens 15 cm doorsnede, reflecterend of verlicht.',
  'guiding.disc.from':
    'Gebruik de schijf met het bord C3, of een rood licht dat je heen en weer zwaait. Vraag het kantoor welke schijf de nieuwe regels vragen.',
  'guiding.vest.until':
    'Draag je reflecterend veiligheidsvest. Ook wie op of naast de weg werkt, draagt er een.',
  'guiding.vest.flanders':
    'Draag een reflecterend veiligheidsvest met “signaalgever” op de voorkant en de achterkant.',
  'guiding.vest.brussels':
    'Draag een reflecterend veiligheidsvest met “signaalgever” of “signaleur” op de voorkant en de achterkant.',
  'guiding.vest.wallonia':
    'Draag een reflecterend veiligheidsvest met “signaleur” op de voorkant en de achterkant.',
  'guiding.vest.unknown':
    'Draag een reflecterend veiligheidsvest met “signaalgever” (Vlaanderen, Brussel) of “signaleur” (Wallonië, Brussel) op de voorkant en de achterkant.',
  'guiding.powers.until':
    'Je mag het verkeer stilleggen met de schijf en aanwijzingen geven voor de veiligheid van wie aan de werken werkt. Je controleert geen papieren en laat geen geparkeerde auto’s verplaatsen: bel daarvoor de politie.',
  'guiding.powers.from':
    'Je mag het verkeer stilleggen of omleiden. Je controleert geen papieren en laat geen geparkeerde auto’s verplaatsen: bel daarvoor de politie.',
  'guiding.police': 'Bevelen van de politie gaan altijd voor.',
  'guiding.lights':
    'Regel geen verkeer waar verkeerslichten werken, en niet op een autosnelweg, een autoweg of hun op- en afritten.',
  'guiding.stand':
    'Ga niet op een rijstrook staan die open is voor het verkeer. Sta waar bestuurders je op tijd zien en waar je weg kunt.',
  'guiding.bothSides':
    'Hinderen machines of lasten de weggebruikers? Dan staan er signaalgevers aan beide kanten van elke gevaarlijke plek, tenzij de vergunning iets anders zegt.',
  'guiding.signsFirst': 'Het werk begint pas als de signalisatie er staat.',
  'guiding.permitKept':
    'Is er een toelating nodig voor de signalisatie, dan ligt ze bij de werken.',
  'guiding.permitShown': 'Toon die toelating als de politie of de wegbeheerder erom vraagt.',
  'guiding.check':
    'Kijk de signalisatie elke dag na, en na storm of sneeuw. Herstel wat omgevallen, vuil of weg is, of bel het kantoor.',
  'guiding.endOfDay':
    'Als je vertrekt: dek borden af die niet nodig zijn of neem ze weg. Zijn er lampen, zet ze aan voor het donker. Is er een bord met naam en telefoonnummer, laat het leesbaar staan.',
  'guiding.footer':
    'Een AI-lezing van de regels, geen juridisch advies; geen jurist keek ze na. Je vergunning kan meer vragen. Flie bewaart geen antwoorden.',
  'choices.signalChecklist.title': 'Checklist voor verkeer regelen',
  'choices.signalChecklist.question': 'Toon je ploegen een checklist voor wie het verkeer regelt?',
  'choices.signalChecklist.on':
    'Ja, bij een vergunning voor de straat, en om af te drukken op de werfpagina.',
  'choices.signalChecklist.what':
    'Niets. De checklist is tekst om te lezen; er valt niets aan te vinken.',
  'choices.signalChecklist.law':
    'De wegcode laat de werfopzichter het verkeer stilleggen met een schijf. Op 1 juni 2027 beginnen nieuwe regionale regels; de checklist volgt het gewest van de werf en de datum. Een AI-lezing; geen jurist keek ze na.',
  'attached.noKey':
    'Je beheerder moet eerst de sleutel instellen die bestanden versleutelt. Tot dan kan hier niets bij.',
  'documents.none': 'Nog geen documenten.',
  'documents.hint':
    'Technische fiches van producten, as-builtplannen, onderhoudshandleidingen en het postinterventiedossier van de veiligheidscoördinator. Alleen beheerders zien ze, en een klant alleen wat je deelt.',
  'documents.kind': 'Wat het is',
  'documents.kind.product': 'Productdocument',
  'documents.kind.as-built': 'As-builtdocument',
  'documents.kind.manual': 'Onderhoudsdocument',
  'documents.kind.other': 'Ander document',
  'documents.part': 'Voor welk onderdeel',
  'documents.noPart': 'Geen bepaald onderdeel',
  'documents.name': 'Naam van het document',
  'documents.nameHint': 'Bijvoorbeeld het product, of wat het plan toont.',
  'documents.file': 'Bestand',
  'documents.fileHint':
    'Een pdf of een foto, hoogstens 5 MB. Het wordt versleuteld bewaard. Voeg een groter bestand in delen toe.',
  'documents.photo': 'Foto',
  'documents.add': 'Document toevoegen',
  'documents.added': 'Document toegevoegd.',
  'documents.wrongType': 'Kies een pdf of een foto.',
  'documents.confirmRemove':
    '“{name}” verwijderen? Het bestand is dan definitief weg, ook voor een klant met wie je het deelde.',
  'documents.choose': 'Documenten om te delen',
  'documents.shareHint':
    'De klant kan deze bestanden openen. Kijk ze eerst na op prijzen en namen van personen.',
  'documents.gone': 'Niet meer beschikbaar. Vraag het aan het bedrijf.',
  'energy.documents': 'Technische fiches van de producten',
  'energy.documentsHint':
    'Bewaar de technische fiche van wat gebruikt is. Ze staan ook in het opleverdossier.',
  'energy.dataSheet': 'Technische fiche: {name}',
  'fire.copy.title': 'Foto van het getekende blad',
  'fire.copy.hint':
    'Voor het kantoor en de werfleider. De foto wordt versleuteld bewaard en later verwijderd met de oude gegevens van het bedrijf, of na vijf jaar.',
  'fire.copy.saveFirst': 'Bewaar eerst de vuurvergunning. Daarna kun je een foto toevoegen.',
  'choices.signedPaperPhotos.title': 'Foto’s van een getekende vuurvergunning',
  'choices.signedPaperPhotos.question': 'Bewaar je een foto van het getekende blad in Flie?',
  'choices.signedPaperPhotos.on':
    'Ja, hoogstens vier per werkbon, voor het kantoor en de werfleider.',
  'choices.signedPaperPhotos.what':
    'De foto’s, met de naam en de handtekening op het blad. Ze worden versleuteld bewaard en verwijderd met je oude gegevens of na vijf jaar. Zet je dit uit, dan kan niemand ze nog openen en verdwijnen ze pas na die termijn. Verwijder ze eerst als ze vroeger weg moeten.',
  'choices.signedPaperPhotos.law':
    'De Codex over het welzijn op het werk vraagt een schriftelijke vuurvergunning, geen foto ervan. Bewaar ook het blad. Een AI-lezing; geen jurist keek ze na.',
  'handover.state.not-received': 'Niet ontvangen',
  'documents.kind.post-intervention': 'Postinterventiedossier van de veiligheidscoördinator',
  'safety.kind.asbestos-training': 'Asbestverwijdering, basisopleiding (32 uur)',
  'safety.kind.asbestos-simple-training': 'Asbest, alleen eenvoudige handelingen (8 uur)',
  'safety.kind.asbestos-refresher': 'Asbest, jaarlijkse bijscholing (8 uur)',
  'safety.asbestosYear':
    'De bijscholing is jaarlijks, dus Flie vult één jaar in; pas het aan als het attest iets anders zegt. Wie een bijscholing mist, volgt opnieuw de basisopleiding (codex over het welzijn op het werk, art. VI.3-67 en VI.3-68). De organisator moet op de lijst van de FOD Werkgelegenheid staan. Een AI-lezing; geen jurist keek ze na.',
  'ready.code.asbestos-notice':
    'Voor je eigen asbestverwijdering op {site} is geen melding aan de arbeidsinspectie geregistreerd. Die gebeurt ten laatste 15 kalenderdagen voor de start (codex over het welzijn op het werk, art. VI.3-27, § 2). Een AI-lezing; geen jurist keek ze na.',
  'ready.code.asbestos-notice-short':
    'De melding voor je eigen asbestverwijdering op {site} vertrok minder dan 15 kalenderdagen voor de start die erin staat, en er is geen schriftelijk akkoord van de inspectie geregistreerd (codex over het welzijn op het werk, art. VI.3-27, § 2). Een AI-lezing; geen jurist keek ze na.',
  'ready.code.asbestos-notice-moved':
    'De melding voor je eigen asbestverwijdering op {site} vermeldt een andere start dan de geplande dag. De inspectie moet een wijziging zo snel mogelijk vernemen, met de reden (codex over het welzijn op het werk, art. VI.3-27, § 2). Een AI-lezing; geen jurist keek ze na.',
  'ready.code.asbestos-training':
    'Je bedrijf verwijdert asbest op {site} en er is geen opleiding voor dat werk geregistreerd. Wie het doet, heeft eerst de opleiding nodig: kijk het na of geef de taak aan iemand die opgeleid is (codex over het welzijn op het werk, art. VI.3-67). Een AI-lezing; geen jurist keek ze na.',
  'ready.code.asbestos-refresher':
    'Je bedrijf verwijdert asbest op {site} en de geregistreerde asbestopleiding is afgelopen. Wie de jaarlijkse bijscholing mist, volgt opnieuw de basisopleiding voor dit werk (codex over het welzijn op het werk, art. VI.3-68). Een AI-lezing; geen jurist keek ze na.',
  'officeReminder.asbestosNotice':
    'Asbestverwijdering “{title}” op {start}: meld het ten laatste op {last} aan de arbeidsinspectie',
  'officeReminder.asbestosNoticeLate':
    'Asbestverwijdering “{title}” op {start}: geen melding geregistreerd, en de laatste dag was {last}',
  'officeReminder.asbestosNoticeMoved':
    'Asbestverwijdering “{title}” is nu op {start}: meld de wijziging aan de arbeidsinspectie',
  'officeReminder.asbestosNoticesMore': 'Nog {count} asbestverwijderingen met een open melding',
  'officeReminder.asbestosTraining':
    '{count} werknemers van wie de asbestopleiding binnenkort afloopt of afgelopen is',
  'officeReminder.asbestosTraining.one':
    '1 werknemer van wie de asbestopleiding binnenkort afloopt of afgelopen is',
  'choices.asbestosRemoval.title': 'Asbest dat je zelf verwijdert',
  'choices.asbestosRemoval.question': 'Verwijdert je bedrijf zelf asbest?',
  'choices.asbestosRemoval.on':
    'Ja: volg de melding en de opleidingen op. Hiervoor is ook ‘Asbest: vragen voor elk werk’ nodig.',
  'choices.asbestosRemoval.what':
    'Op de asbestpagina van een werkbon: of het je eigen verwijdering is, de laatste dag voor de melding aan de arbeidsinspectie en de melding die je verstuurde. De controle ‘Klaar om te starten’ en het Overzicht tonen een open melding en mensen zonder geldige opleiding. Uitzetten verwijdert niets.',
  'choices.asbestosRemoval.law':
    'Codex over het welzijn op het werk, art. VI.3-27, VI.3-28, VI.3-67 en VI.3-68. Flie verstuurt geen melding, controleert geen erkenning en legt geen werk stil. Een AI-lezing; geen jurist keek ze na.',
  'asbestosRemoval.title': 'Je eigen asbestverwijdering',
  'asbestosRemoval.off':
    'Je bedrijf registreert geen eigen asbestverwijdering. Een beheerder kan dit aanzetten bij de bedrijfskeuzes.',
  'asbestosRemoval.method': 'Verwijder je zelf asbest bij dit werk?',
  'asbestosRemoval.methodHint':
    'Eenvoudige handelingen zijn die van de codex over het welzijn op het werk, bijlage VI.3-2, A.',
  'asbestosRemoval.method.none': 'Nee, of niet bekend',
  'asbestosRemoval.method.simple': 'Ja, alleen eenvoudige handelingen',
  'asbestosRemoval.method.other': 'Ja, met een andere techniek',
  'asbestosRemoval.lastDay':
    'Gepland op {start}: de melding aan de arbeidsinspectie gebeurt ten laatste op {last}.',
  'asbestosRemoval.sentOn': 'Melding verstuurd op',
  'asbestosRemoval.startOn': 'Start die in de melding staat',
  'asbestosRemoval.startHint':
    'Verschuift het werk, meld dat dan aan de inspectie en pas daarna deze dag aan.',
  'asbestosRemoval.reference': 'Referentie van de melding (optioneel)',
  'asbestosRemoval.agreedOn': 'Schriftelijk akkoord voor dringend werk op (optioneel)',
  'asbestosRemoval.agreedHint':
    'Dringend werk mag alleen vroeger starten met het schriftelijke akkoord van de inspectie.',
  'asbestosRemoval.sent': 'Melding verstuurd op {date}.',
  'asbestosRemoval.notSent': 'Geen melding geregistreerd.',
  'asbestosRemoval.issue.missing': 'Er is nog geen melding geregistreerd.',
  'asbestosRemoval.issue.late':
    'Er is geen melding geregistreerd en de laatste dag is voorbij. Verplaats het werk, of vraag de inspectie een schriftelijk akkoord als het dringend is.',
  'asbestosRemoval.issue.short':
    'De melding vertrok minder dan 15 kalenderdagen voor de start die erin staat, en er is geen schriftelijk akkoord geregistreerd.',
  'asbestosRemoval.issue.moved':
    'De melding vermeldt {start}, niet de geplande dag. Meld de wijziging zo snel mogelijk aan de inspectie, met de reden.',
  'asbestosRemoval.before':
    'Raadpleeg het comité, of anders de werknemers, voor de melding vertrekt. Geef een kopie aan de werkgever op de plaats en verwittig je preventieadviseurs.',
  'asbestosRemoval.training':
    'Wie het werk doet, heeft de basisopleiding gevolgd en elk jaar de bijscholing. Registreer beide in het Dossier.',
  'asbestosRemoval.source':
    'Codex over het welzijn op het werk, art. VI.3-27, VI.3-28, VI.3-67 en VI.3-68. Flie verstuurt niets en zegt niet dat het werk mag starten. Een AI-lezing; geen jurist keek ze na.',
  'choices.publicSiteEvents.title': 'Gebeurtenissen bij overheidsopdrachten, genoteerd op de werf',
  'choices.publicSiteEvents.question':
    'Mogen ploegleiders op de werf noteren wat tijd of geld kan kosten bij een overheidsopdracht?',
  'choices.publicSiteEvents.off': 'Nee. Alleen het kantoor noteert het, bij het project.',
  'choices.publicSiteEvents.on':
    'Ja, op de pagina van een werf waarvan het project een overheidsopdracht is. Ook zonder signaal.',
  'choices.publicSiteEvents.what':
    'Wat er gebeurde, de dag, het uur van een mondeling bevel, de invloed in het kort en de werf. Het kantoor ziet het bij het project.',
  'choices.publicSiteEvents.law':
    'Het koninklijk besluit van 14 januari 2013 geeft korte termijnen: 48 uur om een mondeling bevel te bevestigen, 30 dagen om een onvoorziene omstandigheid te melden. Een AI-lezing; geen jurist keek ze na.',
  'choices.recoveryYear.title': 'Jaar voor de inhaalrust',
  'choices.recoveryYear.question': 'Wanneer begint jullie jaar om inhaalrust te geven?',
  'choices.recoveryYear.off': 'Op 1 april',
  'choices.recoveryYear.on':
    'Op 1 juli: wij installeren verwarming, ventilatie, airconditioning of sanitair.',
  'choices.recoveryYear.what': 'Alleen deze keuze. De pagina Uren per jaar telt vanaf die dag.',
  'choices.recoveryYear.law':
    'Cao van PC 124 van 12 juni 2014, art. 6. Ze zegt niet welk jaar geldt voor een bedrijf dat ook andere werken doet: vraag het aan je sociaal secretariaat. Een AI-lezing; geen jurist keek ze na.',
  'overtime.loading': 'De inhaalperiode en de rustdagen worden gelezen…',
  'overtime.voluntary': 'Vrijwillige overuren in {year}',
  'overtime.estimate':
    'Dit is een schatting op basis van de geregistreerde tijd: het echte aantal vrijwillige uren kan lager of hoger zijn. Het maximum is 360 uur per kalenderjaar (Arbeidswet, art. 25bis).',
  'overtime.year2026':
    'Voor 2026 tellen we vanaf 1 januari. De FOD Werkgelegenheid zegt dat relance-uren van januari tot maart meetellen voor de 360. Voor andere vrijwillige uren uit die maanden is dit onze lezing van “per kalenderjaar”.',
  'overtime.voluntaryHours':
    'Uren boven de grenzen terwijl een akkoord over vrijwillige overuren liep: {hours}',
  'overtime.voluntaryCompanyWeek':
    'Geteld vanaf de kortere normale week van je bedrijf: {hours}. Die telling geldt als een cao die week vastlegt.',
  'overtime.above':
    'Boven 360 in deze telling. Kijk na welke van deze uren vrijwillig waren: uren volgens koninklijk besluit nr. 213, een buitengewone vermeerdering van werk, een onvoorziene noodzaak of een wisselend rooster tellen niet mee.',
  'overtime.older':
    'Dit akkoord begon vóór 1 juni 2026. Is het gegeven vóór 1 april 2026, of voor zes maanden, dan stopte het op zijn einddatum en werd het niet vanzelf verlengd: er is een nieuw schriftelijk akkoord voor een jaar nodig (wet van 18 mei 2026, art. 8). Een akkoord voor een jaar dat vanaf 1 april 2026 getekend is, blijft geldig.',
  'overtime.noneAgreed':
    'Dit jaar geen geregistreerde tijd voor een werknemer met een akkoord over vrijwillige overuren.',
  'overtime.without':
    'Werknemers met uren boven de grenzen zonder ingevuld akkoord over vrijwillige overuren dit jaar: {n}. Zonder schriftelijk akkoord vooraf is geen enkel uur een vrijwillig overuur.',
  'overtime.noArrangements':
    'De ingevulde akkoorden konden niet gelezen worden, dus vrijwillige overuren zijn niet geteld.',
  'overtime.recovery': 'Inhaalperiode {from} tot {to}',
  'overtime.recoveryAbout':
    'Voor arbeiders van PC 124 (cao van 12 juni 2014, art. 6). Een beheerder kiest bij Keuzes van het bedrijf of het jaar op 1 april of 1 juli begint.',
  'overtime.due':
    'Deze periode eindigt op {to}. Werknemers met 8 uur of meer boven de grenzen: {n}. Kijk na of ze nog rust moeten krijgen.',
  'overtime.over': 'Uren boven de grenzen: {hours}',
  'overtime.overAgreed':
    'Uren boven de grenzen: {hours}, waarvan {agreed} terwijl een akkoord over vrijwillige overuren liep',
  'overtime.rest': 'Inhaalrustdagen: {given} gegeven, {planned} gepland',
  'overtime.construction': 'Bouwinhaalrust, apart: {n} dagen',
  'overtime.internal':
    'De gewerkte uren mogen op geen enkel moment in de periode meer dan 143 uur boven het gemiddelde liggen (Arbeidswet, art. 26bis § 1bis; 280 voor bepaalde wegenwerken). Flie berekent dit niet: kijk het na met je sociaal secretariaat.',
  'overtime.recoveryNone': 'Geen uren boven de grenzen en geen inhaalrust in deze periode.',
  'overtime.noSubtract':
    'Flie trekt de twee niet van elkaar af. Vrijwillige overuren vragen geen rust. Voor sommige andere uren kan de werknemer kiezen om geen rust te nemen. Een rustdag hier kan gegeven zijn voor werk op zondag of een feestdag. Volgens de wet mag het gemiddelde over het jaar niet boven 40 uur per week liggen, of boven de kortere week van een cao; vrijwillige overuren tellen niet mee, en feestdagen en afwezigheden tellen als gewerkt.',
  'overtime.restBy':
    'In de regel moet de rust voor deze periode gegeven zijn tegen {to}. In sommige gevallen geeft de wet meer tijd (Arbeidswet, art. 26bis § 3). Rust gekozen volgens koninklijk besluit nr. 213 heeft een eigen termijn: twaalf maanden na de periode waarin de uren gewerkt zijn.',
  'overtime.late':
    'Voor een buitengewone vermeerdering van werk (art. 25) of dringend werk voor een derde (art. 26 § 2) mogen hoogstens 65 uren nog ingehaald worden tot {until}, maar niet met een flexibel rooster (art. 20bis).',
  'overtime.source':
    'Alleen advies. Geteld uit de geregistreerde tijd, goedgekeurd of niet; elk uur telt op zijn eigen datum, dus deze cijfers kunnen wat verschillen van de tellingen hierboven. Flie weet niet op welke wettelijke grond een uur boven de grenzen gewerkt is. Een AI-lezing van de officiële teksten; geen jurist keek ze na.',
  'teamWork.listed':
    'Aangevinkt op basis van je lijsten van studenten en leerlingen. Vink het uit als het niet klopt.',
  'teamWork.listsUnread':
    'Je lijsten van studenten en leerlingen konden niet gelezen worden, dus Flie vinkte niemand aan. Vink ze zelf aan.',
  'teamWork.notTicked':
    'Die dag op je lijst van studenten of leerlingen, maar hier niet aangevinkt: {names}. Kijk na of dat klopt.',
  'trainings.qualify': 'Kwalificaties noteren',
  'trainings.qualifyOne': 'Kwalificaties noteren uit {title}',
  'trainings.qualifyHint':
    'Vink alleen aan wie het attest behaalde: een opleiding volgen is niet hetzelfde als slagen. De datum van behalen is de laatste dag van de opleiding.',
  'trainings.qualifyWho': 'Wie behaalde het?',
  'trainings.qualifyPerson': '{name}, {hours} uur op {date}',
  'trainings.qualifyRecorded': '{name}, {hours} uur op {date} (al genoteerd)',
  'trainings.qualifySave': 'Kwalificaties bewaren',
  'trainings.qualifySaved': 'Bewaarde kwalificaties: {n}.',
  'trainings.needs': 'Kwalificaties die een opleiding vragen',
  'trainings.needsHint':
    'Veiligheidskwalificaties van actieve werknemers die het voorbije jaar afliepen of binnen {days} dagen aflopen, zonder een nieuwere.',
  'trainings.needsShow': 'Toon de lijst',
  'trainings.needsPlan': 'Opleiding plannen',
  'trainings.needsPlanOne': 'Opleiding plannen: {title}',
  'trainings.needsNone': 'Voor geen enkele kwalificatie is nu een opleiding nodig.',
  'trainings.needsEnded': '{name}: afgelopen op {date}',
  'trainings.needsEnds': '{name}: loopt af op {date}',
  'welcome.mentorPicked':
    'Al gekozen: de begeleider op het werk uit je lijst van leerlingen. Kies iemand anders als dat nodig is.',
  'welcome.mentorAway':
    'De begeleider op het werk uit je lijst van leerlingen staat niet in deze lijst. Kies een andere collega.',
  'contracts.visitMonths': 'Een bezoek om de … maanden',
  'contracts.visitMonthsHint':
    'Wat het contract de klant belooft. Laat leeg als er geen bezoeken in staan.',
  'contracts.visits': 'Bezoeken',
  'contracts.visits.none': 'Nog geen bezoek gepland vanuit dit contract.',
  'contracts.visits.planned': 'Het bezoek staat in de ontwerpplanning.',
  'contracts.visits.next': 'Eén bezoek om de {months} maanden. Het volgende is gepland op {date}.',
  'contracts.visits.due':
    'Eén bezoek om de {months} maanden. Het volgende valt op {date} en is nog niet gepland.',
  'contracts.visits.unknown':
    'Eén bezoek om de {months} maanden. Er is hier geen bezoek gepland, dus Flie weet niet wanneer het laatste was.',
  'contracts.visits.plan': 'Bezoek plannen',
  'contracts.visits.add': 'Bezoek in de planning zetten',
  'contracts.visits.crewHint': 'De werknemer moet die dag aan deze werf toegewezen zijn.',
  'contracts.visits.hint':
    'Werknemers zien een bezoek zodra je de planning publiceert. Verplaatsen of schrappen doe je daar. Flie weet wat gepland was, niet of het bezoek plaatsvond.',
  'contracts.visits.ended':
    'Dit contract is stopgezet, dus je kunt er geen bezoek meer uit plannen.',
  'contracts.next.visit': 'Bezoek te plannen tegen {date}',
  'worksheet.title': 'Rekenblad voor inhaalrust',
  'worksheet.about':
    'Flie vult in wat geregistreerd is; jij typt wat Flie niet kan weten. Niets op dit rekenblad wordt bewaard.',
  'worksheet.rest': 'Uren waar nog geen rust tegenover staat',
  'worksheet.above': 'Uren boven de grenzen',
  'worksheet.aboveHint':
    'Geteld in deze periode. Rust die nog openstaat uit de vorige periode zit er niet in. Je kunt 12:30 of 12,5 typen.',
  'worksheet.noRest': 'Waarvan uren die hier geen rust vragen',
  'worksheet.noRestHint':
    'Vrijwillige overuren (art. 25bis), werk bij een ongeval of dringende herstelling van eigen machines (art. 26 § 1, 1° en 2°), uren uitbetaald op vraag van de werknemer (art. 26bis § 2bis) en uren volgens koninklijk besluit nr. 213, dat eigen regels heeft. Uren boven de grenzen terwijl een akkoord over vrijwillige overuren liep: {agreed}.',
  'worksheet.days': 'Volle rustdagen al gegeven voor deze uren',
  'worksheet.daysHint':
    'Inhaalrustdagen in Flie: {given} gegeven, {planned} gepland. Tel rust voor werk op zondag of een feestdag niet mee, en ook geen rustdagen volgens koninklijk besluit nr. 213.',
  'worksheet.left':
    'Nog geen rust voor: {hours}. Dat zijn {days} volle dagen van 8 uur en {remainder} over.',
  'worksheet.restNote':
    'Dit is een optelsom, niet wat de wet vraagt. Het echte aantal kan hoger of lager zijn, want de wet kijkt naar de gemiddelde werkweek over de hele periode, waarin feestdagen en afwezigheden als arbeidsduur gelden. Bij elke 8 uur hoort een volle rustdag (Arbeidswet, art. 26bis § 3); de wet zegt niet wat er met een kleinere rest gebeurt.',
  'worksheet.limit': 'De grens van 143 uur',
  'worksheet.start': 'Tellen vanaf',
  'worksheet.startHint':
    'De eerste dag van de periode, of de eerste dag in dienst als die later valt. Eerste dag met geregistreerde tijd: {date}. Ontbreekt werk van vóór die dag in Flie, dan is dit cijfer te laag.',
  'worksheet.startNone': 'Flie heeft geen geregistreerde tijd voor deze werknemer in deze periode.',
  'worksheet.recorded': 'Geregistreerd van {from} tot {to}: {hours}',
  'worksheet.leftOut': 'Geregistreerde uren die niet meetellen voor de grens',
  'worksheet.leftOutHint':
    'Uren uitbetaald op vraag van de werknemer (art. 26bis § 2bis) en, volgens de FOD Werkgelegenheid, vrijwillige overuren.',
  'worksheet.average': 'Gemiddeld aantal uren per week',
  'worksheet.averageHint':
    '40, of de kortere week van een cao. Nooit de contracturen van een deeltijdse werknemer.',
  'worksheet.limitHours': 'Grens in uren',
  'worksheet.limitHint':
    '143; 280 alleen voor arbeiders aan bepaalde wegenwerken (cao van 30 september 2019 in PC 124).',
  'worksheet.absent': 'Uren van feestdagen en afwezigheden',
  'worksheet.absentHint':
    'Of deze meetellen voor deze grens staat niet vast. Vul ze in om een tweede, strenger cijfer te zien. Tel nooit inhaalrustdagen mee.',
  'worksheet.higher': 'Op {date}: {hours} boven het gemiddelde, naast een grens van {limit}.',
  'worksheet.lower':
    'Op {date}: niet boven het gemiddelde ({hours} eronder), naast een grens van {limit}.',
  'worksheet.strict': 'Met feestdagen en afwezigheden meegeteld: {result}',
  'worksheet.reached':
    'Volgens deze cijfers is de grens bereikt. Uren die ervoor meetellen mogen er niet boven gaan. Volgens de FOD Werkgelegenheid kan er pas nieuw overwerk van die soort zijn nadat inhaalrust gegeven is. Kijk het na met je sociaal secretariaat.',
  'worksheet.limitNote':
    'Dit cijfer geldt alleen voor {date}. De wet stelt de grens voor elk ogenblik van de periode (Arbeidswet, art. 26bis § 1bis), en het kan op een andere dag hoger geweest zijn. Een deel van een week telt naar het aantal dagen; dat is een keuze van Flie.',
  'worksheet.tooEarly':
    'Sinds die dag is nog geen volledige week voorbij, of de dag valt buiten de periode.',
  'worksheet.unreadable': 'Vul in elk veld een aantal uren in, zoals 12:30 of 12,5.',
  'worksheet.source':
    'Alleen advies: op basis hiervan wordt niets geweigerd, ingediend of betaald. Een AI-lezing van de officiële teksten zoals bewaard tot 1 juni 2026; geen jurist keek ze na.',
  'letterMail.title': 'Versturen per e-mail',
  'letterMail.notConfigured':
    'Deze installatie heeft geen e-maildienst, dus Flie kan deze brief niet versturen.',
  'letterMail.from': 'Vertrekt van {address}.',
  'letterMail.to': 'E-mailadres',
  'letterMail.subject': 'Onderwerp',
  'letterMail.text': 'Tekst',
  'letterMail.openPlaces': 'Vul eerst de plaatsen met puntjes in of haal ze weg.',
  'letterMail.send': 'Versturen…',
  'letterMail.confirm': 'Deze brief versturen naar {address}? Een e-mail kun je niet terughalen.',
  'letterMail.yes': 'Ja, versturen',
  'letterMail.back': 'Nog niet',
  'letterMail.close': 'Sluiten',
  'letterMail.earlier': 'Eerder gemaild',
  'letterMail.retry': 'Opnieuw proberen',
  'letterMail.remove': 'Verwijderen',
  'letterMail.removeNamed': 'De e-mail verwijderen: {mail}',
  'letterMail.confirmRemove':
    'Deze e-mail uit Flie verwijderen? In de mailbox van wie hem kreeg, blijft hij staan: {mail}',
  'letterMail.removed': 'Verwijderd uit Flie.',
  'letterMail.state.unconfirmed':
    'Geen antwoord van de e-maildienst. De brief is misschien wel, misschien niet verstuurd.',
  'letterMail.state.sent': 'Verstuurd.',
  'letterMail.failed.unauthorized':
    'Niet verstuurd: de e-maildienst aanvaardt de sleutel van deze installatie niet.',
  'letterMail.failed.rejected': 'Niet verstuurd: de e-maildienst weigerde hem. Kijk het adres na.',
  'letterMail.failed.rate-limited':
    'Niet verstuurd: de e-maildienst vraagt om te wachten. Probeer later.',
  'letterMail.failed.unavailable': 'Niet verstuurd: de e-maildienst antwoordde niet.',
  'letterMail.error.unread': 'Flie kon niet lezen welke e-mails verstuurd zijn.',
  'letterMail.error.general': 'Dit lukte niet. Probeer opnieuw.',
  'letterMail.error.recipient': 'Vul één geldig e-mailadres in.',
  'letterMail.error.switched-off': 'Het bedrijf zette dit uit bij Bedrijfskeuzes.',
  'letterMail.error.mail-not-configured': 'Deze installatie heeft geen e-maildienst.',
  'letterMail.error.site-archived': 'Deze werf is gearchiveerd.',
  'letterMail.error.not-waiting': 'Deze versie van de offerte wacht niet meer op een antwoord.',
  'letterMail.error.not-renewing':
    'Dit contract verlengt niet meer vanzelf, of de laatste dag om zich te verzetten is voorbij.',
  'letterMail.error.no-claim':
    'Voor deze factuur kun je nog geen rente en kosten vragen. Kijk het soort klant en de eerste herinnering na.',
  'letterMail.error.disputed': 'De klant betwist deze factuur, dus er vertrekt geen brief.',
  'letterMail.error.nothing-open': 'Op deze factuur staat niets meer open.',
  'letterMail.error.too-many-records': 'Op deze factuur is geen plaats meer voor een notitie.',
  'letterMail.error.too-many-mails': 'De grens van 50 brieven in 24 uur is bereikt.',
  'letterMail.error.other-day':
    'Deze brief is op een andere dag geschreven. Laad de pagina opnieuw en schrijf hem met de datum van vandaag.',
  'letterMail.error.other-provider':
    'De installatie gebruikt nu een andere e-maildienst. Schrijf de brief opnieuw.',
  'customerDefects.title': 'Een gebrek melden',
  'customerDefects.received': 'ontvangen',
  'customerDefects.inProgress': '{company} werkt eraan',
  'customerDefects.done': 'klaar',
  'customerDefects.notTakenOn': 'niet aanvaard; vraag {company} waarom',
  'customerDefects.where': 'Waar',
  'customerDefects.choose': 'Kies een plaats',
  'customerDefects.note': 'Wat is er mis?',
  'customerDefects.hint':
    'Beschrijf wat u ziet en in welke kamer. {company} leest het en neemt contact met u op. Bij gevaar, zoals een gasgeur, belt u meteen om hulp.',
  'customerDefects.send': 'Naar het kantoor sturen',
  'customerDefects.sent': 'Het kantoor heeft uw melding.',
  'customerDefects.tooMany':
    'Er staan nog tien meldingen van u open, of de lijst is vol. Neem contact op met het kantoor.',
  'afterSales.byCustomer': 'gemeld door klant {name}',
  'choices.customerDefects.title': 'Gebreken gemeld door klanten',
  'choices.customerDefects.question': 'Mogen klanten een gebrek melden vanuit hun eigen pagina?',
  'choices.customerDefects.off': 'Nee: ze bellen of schrijven',
  'choices.customerDefects.on': 'Ja: elke melding opent een klachtendossier',
  'choices.customerDefects.what':
    'Een klant met toegang tot een project beschrijft wat er mis is. Dat opent een dossier onder Klachten en herstellingen; die keuze moet dus ook op Ja staan. De klant ziet de eigen woorden en hoever het staat, nooit je notities of waarom je weigerde. Flie zegt de klant niets over een waarborg en stuurt geen bericht. De woorden van de klant verdwijnen met het dossier, of wanneer je de klant wist; het dossier zelf blijft dan, dus verbeter of verwijder het als de klant er nog in staat.',
  'choices.customerDefects.law':
    'Geen wet vraagt dit. Een melding hier kan tellen als kennisgeving van een gebrek, dus bekijk de lijst vaak. Gelezen door AI; geen jurist keek het na.',
  'choices.customerDefects.link': 'Klachten en herstellingen openen',
  'choices.letterMails.title': 'Brieven per e-mail',
  'choices.letterMails.question': 'Mogen beheerders brieven mailen vanuit Flie?',
  'choices.letterMails.off': 'Nee: het kantoor drukt ze af of kopieert ze',
  'choices.letterMails.on': 'Ja: een beheerder kijkt elke brief na en drukt op versturen',
  'choices.letterMails.what':
    'De uitnodiging om de straat te bekijken, de papieren over een klacht, de herinnering van een factuur, de brief met rente en kosten, de vraag over een offerte en de verwittiging dat een onderhoudscontract verlengt. Per brief bewaart Flie het adres, de tekst, de dag en of hij verstuurd is. Alleen beheerders zien het. Een brief verdwijnt met het dossier waarover hij gaat, brieven over facturen en uitnodigingen ook na de jaren gekozen voor betalingen en voor foto’s van de straat. Er vertrekt niets vanzelf, en alleen als deze installatie mails kan sturen. Kies je later Nee, dan zijn de brieven verborgen, niet gewist.',
  'choices.letterMails.law':
    'Geen wet vraagt dit. De eerste herinnering aan een consument mag per e-mail: de veertien dagen beginnen dan de dag na het versturen (art. XIX.2 WER). Gelezen door AI; geen jurist keek het na.',
  'choices.letterMails.link': 'Offertes zonder antwoord openen',
  'followUps.mailSubject': 'Onze offerte: {title}',
  'apprentices.siteNote':
    'Dit is een hulp op basis van de gepubliceerde planning, alleen voor jouw werven. Spreek met kantoor af wat er moet veranderen.',
  'choices.apprenticeSiteNotes.title': 'Meldingen over leerlingen voor werfleiders',
  'choices.apprenticeSiteNotes.question':
    'Mogen werfleiders de meldingen over leerlingen en jonge werknemers op hun eigen werven zien?',
  'choices.apprenticeSiteNotes.on': 'Ja, voor vandaag en morgen',
  'choices.apprenticeSiteNotes.what':
    'Niets nieuws. Een werfleider ziet in de controle Klaar om te starten alleen de melding, zoals een schooldag, geen begeleider op de werf of te lange uren voor een minderjarige. Uit een melding kan blijken dat iemand minderjarig is. De verjaardag, de schooldagen, de begeleider en de overeenkomst blijven bij kantoor. Dit werkt alleen zolang je leerlingen noteert.',
  'choices.apprenticeSiteNotes.law':
    'De Arbeidswet beschermt werknemers onder 18 jaar met kortere dagen en meer rust (art. 31 tot 34ter). Zeg de betrokkenen wie deze meldingen ziet. Flie waarschuwt alleen en blokkeert niets. Een AI-lezing; geen jurist keek ze na.',
  'choices.apprenticeSiteNotes.link': 'Open de leerlingen en jonge werknemers',
};
