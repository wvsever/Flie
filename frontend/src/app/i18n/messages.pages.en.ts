/**
 * English messages of the signed-in pages. They load with the first page,
 * not with the app shell, so the first download stays small.
 */
export const pagesEn = {
  'siteRole.crew': 'Crew',
  'siteRole.supervisor': 'Supervisor',
  'state.active': 'Active',
  'state.archived': 'Archived',
  'common.archive': 'Archive',
  'common.restore': 'Restore',
  'common.end': 'End',
  'today.greeting': 'Hello, {name}',
  'today.date': 'Today is {date}.',
  'today.adminTitle': 'Your company',
  'today.admin.people': 'Invite members and set their roles',
  'today.admin.workers': 'Workers, subcontractors and logins',
  'today.admin.payroll': 'Approved hours as a payroll file',
  'today.admin.vehicles': 'Vans, drivers and mileage',
  'today.admin.official': 'Declarations and daily presence',
  'today.admin.settings': 'Name, language and retention',
  'today.admin.noWorker':
    'You have no worker record, so Today shows no working time of your own. If you also work on sites, add yourself on Workers with your member account.',
  'people.title': 'People',
  'people.members': 'Members',
  'people.memberCount': '{count} members',
  'people.you': 'you',
  'people.roleFor': 'Role for {name}',
  'people.deactivate': 'Deactivate',
  'people.reactivate': 'Reactivate',
  'people.confirmDeactivate':
    'Deactivate {name}? They are signed out everywhere immediately. Their history is kept.',
  'people.invite': 'Invite someone',
  'people.inviteName': 'Name',
  'people.inviteRole': 'Role',
  'people.inviteCreate': 'Create invitation',
  'people.inviteReady':
    'Send this link to {name}. It works once and expires in 7 days. It is shown only now.',
  'people.invitations': 'Invitations',
  'people.noInvitations': 'No invitations yet.',
  'people.revoke': 'Revoke',
  'people.expires': 'Expires {date}',
  'settings.title': 'Company settings',
  'settings.name': 'Company name',
  'settings.language': 'Default language',
  'settings.timezone': 'Time zone',
  'settings.timezoneHint': 'Used to show times and dates for your sites.',
  'settings.saved': 'Settings saved.',
  'time.title': 'Working time',
  'declarations.title': 'Declaration of works',
  'declarations.today': 'Today:',
  'declarations.provider.ciao':
    'arrivals and departures are registered in Check In and Out at Work (CIaO).',
  'declarations.provider.ciaw':
    'a daily presence is registered in Checkin@Work (CIAW), by an administrator.',
  'declarations.decisionNone': 'no official registration ({reason}).',
  'declarations.decisionReview': 'a person must decide ({reason}).',
  'declarations.reason.activity-not-covered': 'this activity is not covered',
  'declarations.reason.below-threshold': 'the amount is below the threshold',
  'declarations.reason.before-cleaning-start': 'before cleaning was covered',
  'declarations.reason.activity-unknown': 'no declaration of works for today',
  'declarations.reason.activity-not-modelled': 'Flie does not model this activity',
  'declarations.reason.declaration-unknown': 'the declaration is incomplete',
  'declarations.reason.start-date-unknown':
    'the CIaO start date for construction is not configured',
  'declarations.reason.concrete-before-ciao-start': 'ready-mixed concrete before the CIaO start',
  'declarations.reason.cleaning-before-decree':
    'cleaning before its royal decree applied (1 September 2024)',
  'declarations.mockEnabled':
    'The test provider is on in this local installation: nothing is sent to the government.',
  'declarations.notEnabled':
    'No official service is connected in this installation, so Flie registers nothing. Workers use the official link.',
  'declarations.none': 'No declaration recorded.',
  'declarations.add': 'Add a declaration',
  'declarations.activity': 'Activity',
  'declarations.activity.construction': 'Construction works',
  'declarations.activity.ready-mixed-concrete': 'Ready-mixed concrete',
  'declarations.activity.cleaning': 'Cleaning',
  'declarations.activity.other': 'Other activity',
  'declarations.levels': 'Subcontracting',
  'declarations.levels0': 'No subcontractor',
  'declarations.levels1': 'One subcontractor',
  'declarations.levels2': 'Two or more subcontractors',
  'declarations.reference': 'Declaration reference',
  'declarations.referenceHint': '13 digits or letters, without I or O.',
  'declarations.amount':
    'Total amount of the works on this site, excluding VAT (€) — the whole site, not only your contract',
  'declarations.startsOn': 'From',
  'declarations.endsOn': 'Until (optional)',
  'declarations.save': 'Save declaration',
  'declarations.saved': 'Declaration saved.',
  'declarations.remove': 'Remove',
  'declarations.removeOne': 'Remove declaration {reference}',
  'declarations.removed': 'Declaration removed.',
  'declarations.badReference': 'The reference must be 13 digits or letters, without I or O.',
  'declarations.badAmount': 'Enter the total amount excluding VAT, in euros.',
  'declarations.levelsRequired': 'Choose the subcontracting level for cleaning.',
  'declarations.endBeforeStart': 'The end date is before the start date.',
  'declarations.overlaps': 'Another declaration of this site covers some of these days.',
  'official.title': 'Official registration',
  'official.mock':
    'Test provider: nothing is sent to the government. This only shows how an official registration will work.',
  'official.separate':
    'This is separate from your working time. Tap when you arrive and when you leave the site.',
  'official.arrival': 'Register arrival',
  'official.departure': 'Register departure',
  'official.offline':
    'An official registration needs a connection, and nothing is sent later. When you are connected, register here or with the site’s official link or QR code.',
  'official.noAnswer':
    'No answer arrived, so it may or may not be registered. Try again now: the same registration is sent, never a second one.',
  'official.retry': 'Try again',
  'official.tooOld':
    'Too late: Flie sends an official registration only up to 10 minutes after the tap, so nothing was registered. Register with the site’s official link or QR code, and tell your supervisor.',
  'official.notPlanned':
    'You are not planned on this site today, so Flie registered nothing. Register with the site’s official link or QR code, and tell your supervisor.',
  'official.notEnabled':
    'No official service is connected to Flie, so nothing was registered. Register with the site’s official link or QR code.',
  'official.todayList': 'Your official registrations today',
  'official.state.prepared': 'Prepared, not sent yet',
  'official.state.dispatching': 'Being sent',
  'official.state.received': 'Received by the service, reference {reference}',
  'official.state.rejected': 'Refused by the service ({codes}). Not registered.',
  'official.state.outcome-unknown':
    'Not known whether the service received it. Do not register again; an administrator checks it.',
  'settings.officialSubmissionYears': 'Keep official attendance registrations for',
  'settings.mileageYears': 'Keep vehicle trips for',
  'settings.mileageHint': "Counted from the trip's date, with its corrections.",
  'settings.officialSubmissionHint':
    'Counted from when a registration was received or refused by the service. One whose outcome is not known is never deleted.',
  'declarations.openDay': 'Open official attendance for the day',
  'officialDay.title': 'Official attendance',
  'officialDay.intro':
    'What applies at each declared site, the daily presence registrations and anything whose outcome is not known yet.',
  'officialDay.dayTitle': 'Day',
  'officialDay.date': 'Date',
  'officialDay.mock':
    'Test provider: nothing is sent to the government. This only shows how official registration will work.',
  'officialDay.noDeclarations': 'No site has a declaration of works for this day.',
  'officialDay.nobodyPlanned': 'Nobody is planned here on this day.',
  'officialDay.register': 'Register presence',
  'officialDay.registerFor': 'Register the daily presence of {name}',
  'officialDay.presence': 'Daily presence',
  'officialDay.line': '{name} · {action} · {site} · {date}',
  'officialDay.dateNotAllowed':
    'Flie registers a daily presence for today only. Nothing was registered.',
  'officialDay.unsettledTitle': 'Needs checking',
  'officialDay.unsettledHint':
    'Not known whether the service received these. Check with the service: Flie asks it and never sends them again.',
  'officialDay.check': 'Check with the service',
  'officialDay.checkOne': 'Check with the service: {what}',
  'officialDay.stillUnknown': 'The service could not confirm it yet: {state}',
  'officialDay.settled': 'Checked: {state}',
  'officialDay.submissionsTitle': 'Registrations on this day',
  'officialDay.noSubmissions': 'No official registrations on this day.',
  'officialIds.title': 'Official identifiers',
  'officialIds.intro':
    'What an official registration needs and Flie keeps apart: each worker’s national number, each employer’s official number and each site’s place of work. Only administrators see this page.',
  'officialIds.workersTitle': 'National numbers',
  'officialIds.workersHint':
    'Stored encrypted and never shown again, only its last four digits. Enter it from the worker’s own documents.',
  'officialIds.noKey':
    'Flie cannot store national numbers yet: ask whoever runs Flie to add the key for them.',
  'officialIds.notSet': 'Not set',
  'officialIds.setEnding': 'Set, ending in {last4}',
  'officialIds.removeNumberOf': 'Remove the national number of {name}',
  'officialIds.remove': 'Remove',
  'officialIds.nationalNumber': 'National number',
  'officialIds.nationalHint': '11 digits; spaces, dots and dashes are ignored.',
  'officialIds.employersTitle': 'Employer numbers',
  'officialIds.numberKind': 'Kind',
  'officialIds.enterprise': 'Enterprise number',
  'officialIds.foreignVat': 'Foreign VAT number',
  'officialIds.number': 'Number',
  'officialIds.sitesTitle': 'Places of work',
  'officialIds.sitesHint':
    'What a registration names as the place of work: the site’s address or its coordinates, never a worker’s position.',
  'officialIds.site': 'Site',
  'officialIds.placeKind': 'Given as',
  'officialIds.address': 'Address',
  'officialIds.coordinates': 'Coordinates',
  'officialIds.postCode': 'Post code',
  'officialIds.municipality': 'Municipality',
  'officialIds.street': 'Street',
  'officialIds.houseNumber': 'Number',
  'officialIds.boxNumber': 'Box',
  'officialIds.latitude': 'Latitude',
  'officialIds.longitude': 'Longitude',
  'officialIds.saved': 'Saved.',
  'officialIds.savedEnding': 'Saved. The number ending in {last4} is stored encrypted.',
  'officialIds.removed': 'Removed.',
  'officialIds.badNationalNumber': 'This is not a valid national number: check the 11 digits.',
  'officialIds.badEnterpriseNumber': 'This is not a valid enterprise number: check the 10 digits.',
  'officialIds.badForeignVat': 'Enter the foreign VAT number, at most 30 characters.',
  'officialIds.badPostCode': 'Enter a Belgian post code of 4 digits.',
  'officialIds.badCoordinates': 'Enter a latitude from −90 to 90 and a longitude from −180 to 180.',
  'ciaw.instruction':
    'Register in Checkinatwork, the government’s online service, the daily presence of each planned worker and of anyone else who enters the site on your instruction, each day before they enter the site.',
  'ciaw.open': 'Open Checkinatwork',
  'ciaw.note':
    'Opens the official service in a new tab, where you sign in with the company’s secured access. Flie sends nothing there, keeps no result and does not register anyone.',
  'ciaw.offline': 'Checkinatwork needs a connection. Flie keeps nothing to send later.',
  'officialLink.title': 'Official attendance (Check In and Out at Work)',
  'officialLink.hint':
    'Paste the site’s link or QR target from the declaration of works. Workers planned here then see Register official attendance on Today, which opens the government service. Flie sends nothing there.',
  'officialLink.label': 'Official link',
  'officialLink.save': 'Save link',
  'officialLink.clear': 'Remove link',
  'officialLink.saved': 'Official link saved.',
  'officialLink.cleared': 'Official link removed.',
  'officialLink.needsHttps':
    'The link must be a complete https:// address, without a user name or port.',
  'officialLink.wrongHost':
    'The link must point to checkinout.socialsecurity.be, the government service.',
  'officialLink.tooLong': 'The link is too long (at most 500 characters).',
  'time.start': 'Start work',
  'time.officialRegister': 'Register official attendance',
  'time.officialNote':
    'Opens Check In and Out at Work, the government service where you register yourself. Flie sends nothing there and does not register you.',
  'time.officialOffline':
    'Registering official attendance needs a connection. Your hours here are kept on this phone, but they are not an official registration.',
  'time.break': 'Take a break',
  'time.resume': 'Resume work',
  'time.stop': 'Stop work',
  'time.at': 'at {site}',
  'time.plannedToday': 'Planned today: {site}',
  'time.sitePending': 'Site not chosen yet',
  'time.changeSite': 'Change site',
  'time.chooseSite': 'Choose the site',
  'time.chooserTitle': 'Where are you working?',
  'time.useLocation': 'Use my location',
  'time.locating': 'Finding your location…',
  'time.locationNearest': 'Nearest site: {site}. Check before you start.',
  'time.locationNoSites': 'None of these sites has a location yet.',
  'time.locationDenied': 'Location is off for Flie. Choose from the list.',
  'time.locationFailed': 'Your location could not be found. Choose from the list.',
  'time.scanned': 'Site {site} selected from the code. Tap Start work to confirm.',
  'time.scanUnknown': 'This code does not match an open site.',
  'sites.qrTitle': 'Site code',
  'sites.qrHint': 'Print and post this at the site. Scanning only selects the site.',
  'sites.qrPrint': 'Print code',
  'sites.qrAlt': 'QR code that opens Flie with {site} selected',
  'time.plannedSites': 'Planned for you today',
  'time.otherSites': 'Other sites',
  'time.searchSites': 'Search sites',
  'time.searchHint': 'Type part of the site name. Planned sites stay listed.',
  'time.searchCount': 'Other sites matching: {count} of {total}',
  'time.searchNone': 'No other site matches "{query}".',
  'time.pendingOption': 'Not known yet, choose later',
  'time.useSite': 'Use this site',
  'time.off': 'You are not working.',
  'time.working': 'Working since {time}',
  'time.onBreak': 'On a break since {time}',
  'time.workedToday': 'Worked today: {duration}',
  'time.duration': '{h} h {m} min',
  'time.sessionLine': '{from}–{to} · {site} · {duration}',
  'time.now': 'now',
  'time.linkedAfter': 'site set afterwards',
  'time.internalNote':
    'This records your working time for the company. It is not an official attendance registration.',
  'time.recorded': 'Recorded at {time}.',
  'time.waiting': '{count} action(s) recorded on this device, waiting to be sent.',
  'time.syncNow': 'Send now',
  'time.rejected': 'Not accepted: {action} at {time}.',
  'time.discard': 'Discard',
  'time.noStorage':
    'This browser does not let Flie store data on the device. Your actions are lost if you close the app before they are sent.',
  'time.signInAgain':
    'Your sign-in has expired. Your actions are kept on this device; sign in again to send them.',
  'time.throttled':
    'Flie asked this phone to slow down. Your actions are kept on this device and sent again in a minute.',
  'timesheets.title': 'Hours to review',
  'timesheets.hintAdmin':
    'Everyone’s internal working time for the week. Approve weeks to include them in the export.',
  'timesheets.hintSupervisor': 'Working time at the sites you supervise this week.',
  'timesheets.week': 'Week',
  'timesheets.previous': 'Previous week',
  'timesheets.next': 'Next week',
  'timesheets.weekOf': '{from} to {to}',
  'timesheets.export': 'Download CSV',
  'timesheets.exportHint': 'Approved weeks only.',
  'timesheets.empty': 'Nobody to review for this week.',
  'timesheets.hoursFor': 'Hours worked by {name} per day',
  'timesheets.total': 'Total',
  'timesheets.approve': 'Approve week',
  'timesheets.approveAll': 'Approve all ready weeks ({n})',
  'timesheets.approvedAll': 'Weeks approved: {n}.',
  'timesheets.approvedSome':
    'Weeks approved: {n} of {total}. The others changed meanwhile; check them below.',
  'timesheets.reopen': 'Reopen',
  'timesheets.reopenReason': 'Why reopen the week of {name}? (at least 3 characters)',
  'timesheets.state.draft': 'Not handed in',
  'timesheets.state.submitted': 'Handed in',
  'timesheets.state.approved': 'Approved',
  'timesheets.noTime': 'No time recorded this week.',
  'timesheets.outsideScope':
    'Part of this week is at sites you do not supervise; an administrator approves it.',
  'time.handIn': 'Hand in this week',
  'time.handedIn': 'Week handed in for review.',
  'plan.catchUpRestLink': 'Catch-up rest owed for Sunday and public-holiday work',
  'plan.catchUpRest': 'Catch-up rest day (counts as rest given for Sunday or public-holiday work)',
  'plan.catchUpRestShort': 'Catch-up rest',
  'plan.economic': 'No work, economic reasons (PC 124 economic unemployment)',
  'plan.economicShort': 'Economic',
  'plan.economicDaysLink': 'Economic unemployment per worker',
  'timesheets.economicDaysLink': 'Economic unemployment per worker',
  'catchUp.back': 'Plan',
  'catchUp.title': 'Catch-up rest',
  'catchUp.intro':
    'Rest owed for Sunday and public-holiday work in the recorded time of the last six weeks, with the day it is due by. A planned absence marked as a catch-up rest day, or an approved request for compensatory rest, counts as given. Rest only before or only after 13:00 counts as half a day. Advice only: nothing is refused, paid or filed.',
  'catchUp.summary': 'Overdue: {overdue} · Open: {open} · Given: {granted}',
  'catchUp.none': 'No Sunday or public-holiday work recorded in the last six weeks.',
  'catchUp.loading': 'Reading the recorded time…',
  'catchUp.workedSunday': '{day}: {hours} of Sunday work',
  'catchUp.workedHoliday': '{day}: {hours} of work on {name}',
  'catchUp.owedSundayFull':
    'If the Sunday work was allowed, a full day of catch-up rest by {date} (Labour Act, art. 16).',
  'catchUp.owedSundayHalf':
    'If the Sunday work was allowed, at least half a day of catch-up rest by {date}, before or after 13:00, with at most five hours of work that day (Labour Act, art. 16).',
  'catchUp.owedHolidayFull':
    'If the holiday work was allowed, a full day of catch-up rest by {date} (Public Holidays Act, art. 11).',
  'catchUp.owedHolidayHalf':
    'If the holiday work was allowed, at least half a day of catch-up rest by {date}, before or after 13:00, with at most five hours of work that day (Public Holidays Act, art. 11).',
  'catchUp.halfOnly':
    'Only half a day of rest is planned, on {date}. A full day is owed, morning and afternoon.',
  'catchUp.workedOnFull':
    '{hours} of work is recorded on {date}, the rest day. A full day of rest leaves no room for work.',
  'catchUp.workedOnHalf':
    '{hours} of work is recorded on {date}, the rest day. With half a day of rest, at most five hours are allowed.',
  'catchUp.next':
    'Plan an absence on the Plan page and tick Catch-up rest day, or approve the worker’s request for compensatory rest.',
  'catchUp.open': 'Open',
  'catchUp.overdue': 'Overdue',
  'catchUp.granted': 'Given on {date}',
  'catchUp.unsettled': 'Not settled',
  'catchUp.constructionTitle': 'Construction catch-up rest',
  'catchUp.constructionHint':
    'Approved under royal decree no. 213 or a PC 124 agreement on working-time reduction. It does not count as rest for Sunday or public-holiday work.',
  'catchUp.source':
    'Labour Act of 16 March 1971, art. 16, and Public Holidays Act of 4 January 1974, art. 11, as read by the project; not checked by a specialist. Flie does not know whether a derogation or a sector agreement sets another rule. Construction catch-up rest is listed apart. When the contract was suspended, for example by illness, rest for holiday work is due within six weeks after the suspension ends, and before the end of a notice period (Public Holidays Act, art. 11); Flie does not see this, so check an overdue line first. For a part-time worker the rest equals the time actually worked on the holiday (royal decree of 18 April 1974, art. 1bis). The employer tells the official the King designates within eight days after the holiday, and before the rest is given (Public Holidays Act, art. 13 § 3).',
  'timesheets.yearlyLink': 'Yearly hours (construction): Saturday hours and hours above the limits',
  'arrangements.yearlyLink':
    'Yearly hours (construction): the counts of royal decree no. 213 for this year',
  'yearly.back': 'Hours',
  'yearly.title': 'Yearly hours (construction)',
  'yearly.intro':
    'Advice only, for the blue-collar workers of a company under joint committee 124 (construction). Counted from the recorded time, approved or not, as on Hours. Flie cannot tell which hours were extra hours under art. 7 § 1 rather than another derogation such as voluntary overtime (Labour Act, art. 25bis), so it counts all time above the limits of art. 19. On a date a recorded 9-hour day covers, Flie counts from 9 hours, the daily limit the Labour Act’s art. 20 § 1 lets be raised to nine hours, and where the result differs it also shows the stricter count from 8 hours, since art. 7 § 1 names only the limits of art. 19: hours above 8 rather than 9, and days above 9:30 rather than 10:30. The saved texts do not settle which count applies. Extra hours are allowed only in the summer period or a period of intense activity. Saturday hours are deducted from the 180 (art. 7 § 2); the text does not count them among the first 130 extra hours, and Flie does not either. Nothing is paid, refused or filed.',
  'yearly.year': 'Year',
  'yearly.loading': 'Reading the recorded time of the year…',
  'yearly.summary':
    'Workers: {workers} · Above 96 Saturday hours: {saturday} · Above 130 extra hours: {union} · Above 180 hours: {extra}',
  'yearly.none': 'No recorded time above the limits or on Saturdays this year.',
  'yearly.saturday': 'Saturday hours: {hours} of 96',
  'yearly.counted': 'Hours above the limits, Saturdays included: {hours} of 180',
  'yearly.aboveSaturday': 'Above the 96 Saturday hours a year.',
  'yearly.aboveExtra': 'Above the 180 hours a year.',
  'yearly.firstUnion':
    "The first 130 extra hours need the prior agreement of the majority of the union delegation, or the joint committee's chair informed where there is none (art. 7 § 1).",
  'yearly.aboveUnion':
    'Above 130 extra hours: for the hours beyond 130, § 2, fourth to sixth paragraphs, apply (majority of the delegation, or an accession protocol countersigned by the regional union secretaries).',
  'yearly.longDays':
    'More than 1:30 above the day limit (8 hours, or 9 on a recorded 9-hour day) on: {dates}',
  'yearly.countedFromNine':
    'Counted from 9 hours on recorded 9-hour days, Saturdays included: {hours} of 180',
  'yearly.fromEight':
    'Stricter count, from 8 hours on recorded 9-hour days too: {counted} of 180, of which {extra} extra hours against the first 130. The saved texts do not settle which count applies (royal decree no. 213, art. 7 § 1, or the Labour Act, art. 20 § 1).',
  'yearly.aboveExtraFromEight': 'Above the 180 hours a year in the stricter count from 8 hours.',
  'yearly.aboveUnionFromEight': 'Above 130 extra hours in the stricter count from 8 hours.',
  'yearly.longDaysFromEight':
    'More than 9:30 on a recorded 9-hour day (stricter count, 1:30 above 8 hours) on: {dates}',
  'yearly.summaryFromEight':
    'Stricter count from 8 hours on recorded 9-hour days · Above 130 extra hours: {union} · Above 180 hours: {extra}',
  'yearly.source':
    'Royal decree no. 213 of 26 September 1983, art. 7, as read by the project; not checked by a specialist.',
  'yearly.leftOut':
    'Left out: {n} workers recorded as other staff, or whose company records another committee for its manual workers. Royal decree no. 213 is written for manual workers of PC 124.',
  'pc124.ifUnder':
    'If this worker is under PC 124: the company has not recorded whether this worker is a manual worker, or its joint committee for manual workers.',
  'workingTime.hint': 'Working-time notes from the daily totals: {count}',
  'workingTime.title': 'Working-time notes',
  'workingTime.intro':
    'Advice from the recorded time against the Labour Act. Nothing is refused, paid or filed. Flie knows only the derogations the company recorded as working-time arrangements.',
  'workingTime.none': 'No notes for this week.',
  'workingTime.source':
    'Labour Act of 16 March 1971 and Public Holidays Act of 4 January 1974, as read by the project; not checked by a specialist.',
  'workingTime.dayCeiling': '{day}: {hours}, above the 11-hour ceiling (art. 27)',
  'workingTime.weekCeiling': '{hours} this week, above the 50-hour ceiling (art. 27)',
  'workingTime.dayNormal': 'Above 8 hours on {count} days: {days} (art. 19)',
  'workingTime.weekNormal': '{hours} this week, above 40 hours (art. 19)',
  'workingTime.shortRest':
    '{day}: {hours} of rest before the first start, less than 11 hours (art. 38ter)',
  'workingTime.noBreak': '{day}: {hours} without a break (art. 38quater)',
  'workingTime.sunday': '{day}: {hours} of Sunday work (art. 11)',
  'workingTime.holiday': '{day}: {hours} of work on {name}',
  'workingTime.night': 'Work between 20:00 and 06:00 on {days} (art. 35)',
  'workingTime.open': '{day}: a session is still open, so its time is not counted',
  'workingTime.next.ceiling':
    'Above this ceiling only for work to deal with an accident that happened or threatens or urgent work on machines or equipment (art. 26 § 1, 1° and 2°, and § 2), or, for work that by its nature cannot be interrupted, up to 12 hours a day and 50 a week, 56 when no day is above 8 hours (art. 27 §§ 1 and 2). A royal decree may allow more than 50 hours in a sector (§ 3). Check the entries.',
  'workingTime.next.derogation':
    'Check whether a derogation applies, such as a sector agreement or the work rules.',
  'workingTime.next.break': 'A break is due once work goes beyond six hours. Check the entries.',
  'workingTime.next.sundayFull':
    'Sunday work is allowed only in the cases the Act lists; if one applies, a full day of catch-up rest is due by {date} (art. 16).',
  'workingTime.next.sundayHalf':
    'Sunday work is allowed only in the cases the Act lists; if one applies, at least half a day of catch-up rest is due by {date}, before or after 13:00, with at most five hours of work that day (art. 16).',
  'workingTime.next.holiday':
    'Work on a public holiday is allowed only where Sunday work is (Public Holidays Act, arts. 4 and 10); if it was, catch-up rest is due within six weeks, by {date} (art. 11). The employer tells the official the King designates within eight days after the holiday, and before the rest is given (art. 13 § 3).',
  'workingTime.next.holidayReplaced':
    'This holiday fell on a Sunday or a usual day off and is replaced by another day (Public Holidays Act, art. 6); whether the art. 11 rest is owed for this day or for the replacement day is not settled by the texts read.',
  'workingTime.next.night':
    'Since 1 June 2026: hours between 20:00 and 06:00 are night work (art. 35). They and the timetable must be set through the work-rules procedure (art. 36); a regime with night work needs a collective agreement or that procedure (art. 38). Young workers may not work at night, apart from the exceptions of art. 34bis. In the distribution sector and related sectors named in art. 35 § 5, night work runs from 23:00 to 06:00 (art. 35 § 2).',
  'workingTime.next.open': 'Add the missing stop below, or ask the worker to stop the session.',
  'workingTime.arrangementsLink': 'Working-time arrangements',
  'workingTime.dayNine':
    "Above 9 hours on {count} days: {days} (the company's 9-hour day, art. 20)",
  'workingTime.companyWeek': "{hours} this week, above the company's normal week of {normal}",
  'workingTime.saturday': '{day}: {hours} of Saturday work',
  'workingTime.next.overtime':
    "The worker's voluntary overtime agreement from {date} applies if the extra hours were at the worker's request (art. 25bis): since 1 April 2026, at most 360 hours a calendar year, which Flie does not count.",
  'workingTime.next.companyWeek':
    "Within the Act's 40 hours. Check how the work rules or the sector agreement make up for these hours; Flie computes no pay.",
  'workingTime.next.saturday':
    'In construction (PC 124), royal decree no. 213, art. 7 § 2, allows Saturday work for blue-collar workers in three cases, without prejudice to other derogations the law allows (Act of 6 April 1960, art. 5). It needs the agreement of the majority of the union delegation, or without one an accession protocol signed with at least one worker and countersigned by the regional union secretaries. It also needs the worker\'s voluntary written agreement, signed by worker and employer before the work starts and kept on site. At most 96 hours a year. Record a signed one as a working-time arrangement. When such a derogation puts work outside the Saturday limit of the Act of 6 April 1960 (art. 4), art. 5 requires that "de Minister tot wiens bevoegdheid de arbeid behoort" (the Minister responsible for labour) be informed in the manner and within the time the King sets, unless the arrangement is provided for in the work rules; the royal decree of 30 May 1960, art. 2, asks for a letter to the social inspector of the district where the works are carried out, at the latest the day before the derogation is used; when that was not possible, the Minister of Labour is informed within 24 hours of the start of the works (art. 2, second paragraph). An employer without work rules available at the place of the works cannot rely on these derogations (Act of 6 April 1960, art. 5).',
  'workingTime.next.saturdayAgreement':
    "The worker's Saturday agreement from {date} applies (royal decree no. 213, art. 7 § 2): at most 96 hours a year, which Flie does not count. It does not replace the union delegation's agreement or the accession protocol, nor the three listed cases.",
  'arrangements.back': 'Settings',
  'arrangements.title': 'Working-time arrangements',
  'arrangements.linkHint': 'the derogations the company relies on, for the working-time notes',
  'arrangements.intro':
    'The derogations the company relies on, with their dates. They change the wording of the working-time notes on Hours, never the hours counted, an approval or an export. Flie checks none of them: keep the signed documents and the work rules where the law asks.',
  'arrangements.listTitle': 'Recorded arrangements',
  'arrangements.none':
    'No arrangements recorded: the notes say "check whether a derogation applies".',
  'arrangements.referenceShown': 'Kept: {reference}',
  'arrangements.remove': 'Remove',
  'arrangements.removeOne': 'Remove {name}, {period}',
  'arrangements.addTitle': 'Add an arrangement',
  'arrangements.kind': 'Arrangement',
  'arrangements.kind.normal-week': "The company's normal week",
  'arrangements.kind.nine-hour-day': '9-hour day',
  'arrangements.kind.overtime-agreement': 'Voluntary overtime agreement',
  'arrangements.kind.saturday-agreement': 'Saturday agreement',
  'arrangements.hint.normal-week':
    'A normal week below 40 hours, as the work rules or a sector agreement set it. A week above it, but within 40 hours, gets a note.',
  'arrangements.hint.nine-hour-day':
    'Days of up to 9 hours, where the week has a half or a whole rest day besides Sunday (Labour Act, art. 20 § 1). Notes start above 9 hours.',
  'arrangements.hint.overtime-agreement':
    "The worker's written agreement to work voluntary overtime, at most 360 hours a calendar year since 1 April 2026 (Labour Act, art. 25bis). The notes above 8 and 40 hours name it.",
  'arrangements.hint.saturday-agreement':
    "The worker's written, voluntary agreement to work on Saturdays, kept on site, at most 96 hours a year (royal decree no. 213, art. 7 § 2, blue-collar workers in construction). It does not replace the union delegation's agreement or the accession protocol, nor the three listed cases.",
  'arrangements.kind.saturday-in-rules': 'Saturday work in the work rules',
  'arrangements.kind.sunday-in-rules': 'Sunday work in the work rules',
  'arrangements.kind.holiday-in-rules': 'Public-holiday work in the work rules',
  'arrangements.hint.saturday-in-rules':
    'Your work rules provide for this work, so no letter to the social inspector is needed (Act of 6 April 1960, art. 5). Keep the work rules available on site. It does not replace the derogation itself.',
  'arrangements.hint.sunday-in-rules':
    'Your work rules provide for this work, so no letter to the social inspector is needed (Act of 6 April 1960, art. 5). Keep the work rules available on site. It does not replace the derogation itself.',
  'arrangements.hint.holiday-in-rules':
    'Your work rules provide for this work, so no letter to the social inspector is needed (Act of 6 April 1960, art. 5). Keep the work rules available on site. It does not replace the derogation itself.',
  'arrangements.worker': 'Worker',
  'arrangements.workerChoose': 'Choose a worker',
  'arrangements.unknownWorker': 'a former worker',
  'arrangements.hours': 'Hours a week',
  'arrangements.weekHours': '{hours} a week',
  'arrangements.from': 'From',
  'arrangements.until': 'Until',
  'arrangements.untilHint':
    'Leave empty while it runs. To end it, remove it and add it again with its last day.',
  'arrangements.reference': 'Where the document is kept (optional)',
  'arrangements.referenceHint': 'For example the binder at the office. No file is uploaded.',
  'arrangements.add': 'Add',
  'arrangements.added': '{name} added.',
  'arrangements.removed': '{name} removed.',
  'arrangements.since': 'From {from}',
  'arrangements.period': '{from} to {until}, ended',
  'arrangements.periodRunning': '{from} to {until}',
  'arrangements.source':
    'Labour Act of 16 March 1971, arts. 19, 20 and 25bis, and royal decree no. 213, art. 7, as read by the project; not checked by a specialist.',
  'workRules.back': 'Settings',
  'workRules.title': 'Hours in the work rules',
  'workRules.linkHint': 'the days and hours your work rules state, checked against the plan',
  'workRules.intro':
    'Type the hours your work rules state once. Since 1 June 2026 the work rules may state a framework instead of fixed hours: the days of the week, a daily window, minimum and maximum daily hours, and normal and maximum weekly hours (Work Rules Act, art. 6, § 1, 1°). The plan then shows a quiet note on a shift outside them. Optional: with nothing entered, no note appears.',
  'workRules.fixedHint':
    'If your work rules state fixed hours, tick their days and enter their start and end as the window.',
  'workRules.todayTitle': 'In force today',
  'workRules.todayNone': 'No hours entered. The plan shows no notes.',
  'workRules.todayCleared': 'No hours stated since {from}. The plan shows no notes.',
  'workRules.since': 'from {from}',
  'workRules.notStated': 'No hours stated',
  'workRules.minDaily': 'at least {hours} h a day',
  'workRules.maxDaily': 'at most {hours} h a day',
  'workRules.normalWeekly': 'normally {hours} h a week',
  'workRules.maxWeekly': 'at most {hours} h a week',
  'workRules.listTitle': 'Hours from a date',
  'workRules.none': 'Nothing entered yet.',
  'workRules.remove': 'Remove',
  'workRules.removeOne': 'Remove the hours from {from}',
  'workRules.suggest.title': 'Start from your plan',
  'workRules.suggest.hint':
    'Flie can show the days and hours that your plan of the last 26 weeks fits, as a start for the form below. It shows what was planned, not what your work rules say or may say.',
  'workRules.suggest.look': 'Look at the last 26 weeks',
  'workRules.suggest.none': 'Nothing was planned in the last 26 weeks.',
  'workRules.suggest.days': 'Shifts planned: {count}. Per day: {days}.',
  'workRules.suggest.hours':
    'From {start} to {end}. Per person: {min} to {max} h a day, at most {week} h a week, breaks included.',
  'workRules.suggest.take': 'Fill in the form',
  'workRules.suggest.taken':
    'Filled in below. Compare it with your work rules, correct it and save.',
  'workRules.addTitle': 'Enter the hours from a date',
  'workRules.from': 'From',
  'workRules.days': 'Days of the week',
  'workRules.windowStart': 'Earliest start',
  'workRules.windowEnd': 'Latest end',
  'workRules.otherDays': 'Days with other hours',
  'workRules.otherDaysHint':
    'Only for a day that differs from the hours above, such as a shorter Friday. Leave the others empty.',
  'workRules.dayStart': '{day}: start',
  'workRules.dayEnd': '{day}: end',
  'workRules.minDailyLabel': 'Minimum hours a day (optional)',
  'workRules.maxDailyLabel': 'Maximum hours a day (optional)',
  'workRules.normalWeeklyLabel': 'Normal hours a week (optional)',
  'workRules.normalWeeklyHint':
    "Below 40, the working-time notes on Hours also use it as the company's normal week.",
  'workRules.maxWeeklyLabel': 'Maximum hours a week (optional)',
  'workRules.reference': 'Where the work rules are kept (optional)',
  'workRules.add': 'Save the hours',
  'workRules.clear': 'No hours stated from this date',
  'workRules.clearHint': 'Stops the notes from the date above; earlier hours stay as they were.',
  'workRules.added': 'Saved the hours from {from}.',
  'workRules.cleared': 'Recorded that no hours are stated from {from}.',
  'workRules.removed': 'Removed the hours from {from}.',
  'workRules.dateTaken':
    'Hours already start on that date. Remove them first, then enter the new ones.',
  'workRules.invalid':
    'Check the days, the window and the hours: the window ends after it starts, and a maximum is not below its minimum or normal hours.',
  'workRules.noDays': 'Tick at least one day.',
  'workRules.source':
    'Flie checks the planned shifts against what you entered. It does not read or judge your work rules, drafts or files no change and decides no derogation; not checked by a specialist.',
  'planWorkRules.title': 'Hours in your work rules',
  'planWorkRules.allClear': 'The planned shifts this week are within the hours in your work rules.',
  'planWorkRules.day': '{name}, {date} {time}: {weekday} is outside your work rules',
  'planWorkRules.early': '{name}, {date} {time}: starts before {limit}',
  'planWorkRules.late': '{name}, {date} {time}: ends after {limit}',
  'planWorkRules.dailyMax': '{name}, {date}: {hours} h planned, above {limit} h',
  'planWorkRules.dailyMin': '{name}, {date}: {hours} h planned, below {limit} h',
  'planWorkRules.weeklyMax': '{name}, this week: {hours} h planned, above {limit} h',
  'planWorkRules.next':
    'Outside the hours in your work rules: a schedule outside them needs a work-rules change (Work Rules Act arts. 11 and 12) or a derogation.',
  'planWorkRules.temporary':
    'A reading not yet reviewed (Work Rules Act art. 14): a temporary change of the start or end of the normal working day or of the breaks, made under a derogation from the working-time rules, skips the procedure of arts. 11 to 13, but the workers concerned must be told at least 24 hours ahead by a dated and signed notice posted in the premises that states the date the change takes effect. Whether a construction site counts as the premises, and whether an electronic notice is enough, is not established.',
  'planWorkRules.reminder':
    'An employer who has no work rules available at the place of the works cannot rely on the derogations from the hours of the Act of 6 April 1960 (art. 5, third paragraph). A printout of the hours Flie recorded does not replace the work rules.',
  'planWorkRules.planned':
    'Planned time runs from start to end, without breaks. Advice only: the plan still publishes.',
  'planWorkRules.settingsLink': 'Hours in the work rules',
  // Weekend and holiday work, and notes from the plan (BC22, ADR 0044).
  'planTime.title': 'Working time in this plan',
  'planTime.letterLink': 'Write the letter or say that the work rules cover it',
  'planTime.workers': 'Notes for {n} workers',
  'planTime.next.ceiling':
    'The planned length, breaks included, is above the ceiling of the Labour Act, art. 27. Above it is allowed only in cases such as an accident or urgent work on machines. Check the breaks or change the plan.',
  'planTime.source':
    'Advice from the plan; the plan still publishes. The rest before Monday’s first shift is not checked here. Labour Act of 16 March 1971, Public Holidays Act of 4 January 1974 and Act of 6 April 1960, as read by the project; not checked by a specialist.',
  'weekendWork.title': 'Weekend and public-holiday work',
  'weekendWork.intro':
    'Construction work on a Saturday, Sunday or public holiday that your work rules do not provide for must be announced by letter to the social inspector. Flie fills in the letter from the plan. You print and send it.',
  'weekendWork.none':
    'No Saturday, Sunday or public-holiday work is planned in the last two weeks or the next four.',
  'weekendWork.planned': 'Workers: {n} · {from} to {to}',
  'weekendWork.covered': 'Covered by the work rules. Keep them available on site.',
  'weekendWork.notified': 'Notified on {date}',
  'weekendWork.due': 'Notice to the social inspector due by {date}',
  'weekendWork.afterStart':
    'No notice recorded. If the day before was not possible, it is due within 24 hours after the start: by {date} at {time}',
  'weekendWork.missed':
    'No notice recorded. The last moment was {date} at {time}. If you did send a letter, record it with its date.',
  'weekendWork.changed':
    'The plan now has more workers or longer hours than the letter. Consider a new letter.',
  'weekendWork.write': 'Write the letter',
  'weekendWork.inRules': 'Covered by the work rules',
  'weekendWork.inRulesSaved':
    'Recorded: {kind} is in the work rules from this date. You can change it under Working-time arrangements.',
  'weekendWork.printAgain': 'Print again',
  'weekendWork.remove': 'Remove the notice',
  'weekendWork.removed': 'Notice removed for every day of the letter.',
  'weekendWork.suggestion':
    'Letters this year for {kind}: {n}. If you put this work in your work rules and keep them available on site, no letter is needed (Act of 6 April 1960, art. 5).',
  'weekendWork.kind.saturday': 'Saturday work',
  'weekendWork.kind.sunday': 'Sunday work',
  'weekendWork.kind.public-holiday': 'public-holiday work',
  'weekendWork.letter': 'Letter to the social inspector',
  'weekendWork.to': 'Social inspector of the district of the works',
  'weekendWork.toHint':
    'Name of the office and its address. Flie fills in the last one you used for this site, or for another site.',
  'weekendWork.ground': 'Why the work may be done on this day',
  'weekendWork.groundHint':
    'Name the derogation you rely on. Pick an example or type your own; Flie does not check whether it applies.',
  'weekendWork.ground.saturday-hours':
    'Royal decree no. 213 of 26 September 1983, art. 7, § 2: Saturday hours in construction',
  'weekendWork.ground.more-work':
    'Labour Act of 16 March 1971, art. 25: extraordinary increase of work, with the permission it requires',
  'weekendWork.ground.urgent':
    'Labour Act of 16 March 1971, art. 26: accident, urgent work on machines or equipment, or unforeseen necessity',
  'weekendWork.ground.sunday':
    'Labour Act of 16 March 1971, art. 12: work that may be done on a Sunday',
  'weekendWork.ground.holiday':
    'Public Holidays Act of 4 January 1974, art. 10: work allowed because it may be done on a Sunday',
  'weekendWork.on': 'Date of the letter',
  'weekendWork.language':
    'Switch Flie to Dutch or French first: the letter uses the language of your screen.',
  'weekendWork.record': 'Print the letter and record the notice',
  'weekendWork.recordHint':
    'Flie sends nothing. The texts read do not say whether e-mail counts as a letter.',
  'weekendWork.recorded': 'Recorded: notified on {date}. Now send the printed letter.',
  'weekendWork.subject': 'Notice of construction works on a Saturday, Sunday or public holiday',
  'weekendWork.body':
    'Under article 5 of the Act of 6 April 1960 and article 2 of the royal decree of 30 May 1960, we inform you that works will be or were carried out at this site on the following days:',
  'weekendWork.letterDay': '{date}, from {from} to {to}, number of workers: {n}',
  'weekendWork.letterGround': 'Derogation relied on: {ground}',
  'weekendWork.sign': 'Name and signature:',
  'weekendWork.source':
    'Act of 6 April 1960 on construction works, arts. 4 and 5, and royal decree of 30 May 1960, art. 2, as read by the project; not checked by a specialist. The Act covers the works it lists, from ground works to metal construction. An employer without work rules available on site cannot rely on a derogation. Only planned shifts are shown, not recorded time without a planned shift.',
  'committees.back': 'Settings',
  'committees.title': 'Joint committee',
  'committees.linkHint': 'the committee your social secretariat uses, per staff group',
  'committees.intro':
    'The joint committee your social secretariat uses for manual workers and for other staff, each from a date. Flie decides no committee, reads no RSZ data and blocks nothing; nothing here names a worker.',
  'committees.todayTitle': 'In force today',
  'committees.todayNone':
    '{group}: not recorded. Your social secretariat knows the committee it uses.',
  'committees.todayCleared':
    '{group}: none stated since {from}. Your social secretariat knows the committee it uses.',
  'committees.todayValue': '{group}: joint committee {committee}, since {from}',
  'committees.notConstruction':
    "Flie's construction notes are written for joint committee 124 (construction) and may not apply to these workers.",
  'committees.otherUsually':
    'For white-collar staff of a construction company this is normally joint committee 200; your social secretariat confirms it.',
  'committees.group.manual': 'Manual workers',
  'committees.group.other': 'Other staff',
  'committees.listTitle': 'Recorded values',
  'committees.none': 'Nothing recorded yet.',
  'committees.committeeShown': 'joint committee {committee}',
  'committees.notStated': 'none stated',
  'committees.since': 'From {from}',
  'committees.remove': 'Remove',
  'committees.removeOne': 'Remove {name}, {from}',
  'committees.addTitle': 'Record a value',
  'committees.group': 'Staff group',
  'committees.committee': 'Joint committee (optional)',
  'committees.committeeHint':
    'The number your social secretariat uses, such as 124. Leave it empty to record that none is stated from this date.',
  'committees.from': 'From',
  'committees.add': 'Record',
  'committees.added': '{name} recorded.',
  'committees.removed': '{name} removed.',
  'committees.dateTaken':
    'This staff group already has a value from that date. Remove it first to change it.',
  'committees.numberFormat':
    'Type the number as your social secretariat writes it, such as 124 or 149.01, or leave it empty.',
  'committees.helpTitle': 'Which committee?',
  'committees.helpIntro':
    'Flie decides no committee. Your social secretariat knows the committee it uses for your company. These are the scope articles and border rules as the project read them.',
  'committees.helpMore': 'The scope rules and the bad-weather list',
  'committees.help.constructionTitle': 'Construction',
  'committees.help.scope':
    'Royal decree of 4 March 1975, art. 1: the construction committee covers the workers who mainly do manual work, and their employers, in the listed trades, among them ground works, masonry, roofing, joinery, painting, tiling, heating, sanitary work, scaffolding and demolition. Its collective agreements are registered under number 124 (for example 156421/CO/124); the decree itself does not show the number.',
  'committees.help.office':
    'White-collar staff are not covered by the construction committee (same article).',
  'committees.help.electricians':
    "Electricians (royal decree of 13 March 1985, art. 1, 1): the electricians' sub-committee excludes companies under the construction committee. Electrical installation in buildings is not in the construction list; laying underground lines such as electrical cables is.",
  'committees.help.metal':
    "Metal joinery (royal decree of 5 July 1978, art. 1, § 1, 1): it stays with the metal committee, except for companies that place more than half of their yearly production with their own staff, where placing takes more than 35% of their workers' hours. The text does not name the committee those companies fall under.",
  'committees.help.wood':
    "Placing wooden items (royal decree of 18 May 1973, art. 1, 3°): workers who place wooden building items made in woodworking get the construction committee's working conditions.",
  'committees.help.cleaning':
    'Cleaning (royal decree of 9 February 1971, art. 1): the cleaning committee is not competent for construction work.',
  'committees.help.otherTitle': 'Other staff',
  'committees.help.other':
    'For white-collar staff of a construction company this is normally joint committee 200, the auxiliary joint committee for white-collar workers: the sector agreements for white-collar staff in construction are made there, the pension agreement 192922/CO/200 until the end of 2026 and 202739/CO/200 from 1 January 2027 for “PC 200 white-collar staff working in the construction business activity”. The royal decree of 4 November 1974 (art. 1, as replaced from 17 April 2014) covers employees who mainly do intellectual work and fall under no committee of their own, and does not name construction. FOD WASO (not law) says the employer’s main activity decides the committee. Your social secretariat confirms which committee applies.',
  'committees.help.weatherTitle': 'Bad-weather wages',
  'committees.help.weather':
    'The royal decree of 16 December 1981, art. 1, covers manual workers of construction employers whose normal activity is on its list, among them ground works, foundations, roads and paving, masonry, concrete and sewers, demolition, asphalt, scaffolding, underground pipes, fences, pointing and roofing. Painting, tiling, joinery and sanitary or heating work are not listed. Flie does not compare this list with your activity.',
  'committees.source':
    'Royal decrees of 4 March 1975, 18 May 1973, 5 July 1978, 13 March 1985, 9 February 1971, 4 November 1974 and 16 December 1981, and agreements 192922/CO/200 and 202739/CO/200, as read by the project; not checked by a specialist.',
  'corrections.open': 'Correct',
  'corrections.entries': 'Entries this week',
  'corrections.added': 'added by a reviewer',
  'corrections.void': 'Void',
  'corrections.voided': 'no longer counts',
  'corrections.voidedList': 'Voided entries',
  'corrections.change': 'Change time',
  'corrections.changeButton': 'Save change',
  'corrections.cancel': 'Cancel',
  'corrections.voidReason': 'Why should "{entry}" no longer count? (at least 3 characters)',
  'corrections.addTitle': 'Add a missing entry',
  'corrections.type': 'Entry',
  'corrections.when': 'Date and time',
  'corrections.site': 'Site',
  'corrections.reason': 'Reason',
  'corrections.addButton': 'Add entry',
  'corrections.kind.start': 'Start',
  'corrections.kind.break': 'Break',
  'corrections.kind.resume': 'Resume',
  'corrections.kind.stop': 'Stop',
  'today.siteTitle': 'Your site today',
  'today.sitesTitle': 'Your sites today',
  'today.noSite':
    'No site is planned for you today. You will be able to start work and choose the site yourself.',
  'today.supervising': 'You supervise this site',
  'sites.title': 'Sites',
  'sites.projects': 'Projects',
  'sites.newProject': 'New project',
  'sites.projectName': 'Project name',
  'sites.sites': 'Sites',
  'sites.newSite': 'New site',
  'sites.siteName': 'Site name',
  'sites.address': 'Address',
  'sites.project': 'Project',
  'sites.noProject': 'No project',
  'sites.crew': 'Crew',
  'sites.noCrew': 'Nobody is assigned to this site.',
  'sites.assign': 'Assign to this site',
  'sites.worker': 'Worker',
  'sites.siteRole': 'Role on site',
  'sites.startsOn': 'First day',
  'sites.endAssignment': 'End assignment for {name}',
  'sites.endShort': 'End assignment',
  'sites.endPrompt': 'Last working day for {name} at this site (YYYY-MM-DD):',
  'sites.supervisedOnly': 'Sites you supervise today.',
  'sites.noneSupervised': 'You do not supervise a site today.',
  'sites.archived':
    'Archived sites are kept for history and exports but are not offered for new work.',
  'sites.back': 'All sites',
  'sites.ended': 'Ended',
  'workers.title': 'Workers',
  'workers.employers': 'Employers',
  'workers.newEmployer': 'Add subcontractor',
  'workers.employerName': 'Company name',
  'workers.ownCompany': 'Your company',
  'workers.list': 'Workers',
  'workers.newWorker': 'Add worker',
  'workers.name': 'Name',
  'workers.employer': 'Employer',
  'workers.startsOn': 'Start date',
  'workers.login': 'Member account',
  'workers.noLogin': 'No login',
  'workers.hasLogin': 'Has login',
  'workers.deactivate': 'Deactivate',
  'workers.reactivate': 'Reactivate',
  'workers.inactive': 'Inactive',
  'workers.engagement': '{employer} from {from}',
  'workers.engagementEnded': '{employer}, {from} to {to}',
  'workers.endEngagement': 'End engagement',
  'workers.endPrompt': 'Last working day for {name} with {employer} (YYYY-MM-DD):',
  'workers.hint': 'Workers are the people on site. Subcontractors can be added without an account.',
  'workOrders.title': 'Work orders',
  'workOrders.none': 'No work orders for today.',
  'workOrders.noneSite': 'No work orders at this site yet.',
  'workOrders.planned': 'Planned {date}',
  'workOrders.for': 'For {name}',
  'workOrders.unassigned': 'Not assigned yet',
  'workOrders.start': 'Start',
  'workOrders.complete': 'Mark complete',
  'workOrders.completeNote': 'Note for the supervisor (optional)',
  'workOrders.accept': 'Accept',
  'workOrders.return': 'Send back',
  'workOrders.returnReason': 'What still needs doing?',
  'workOrders.assign': 'Assign',
  'workOrders.reassign': 'Reassign',
  'workOrders.assignTo': 'Assign to',
  'workOrders.chooseWorker': 'Choose a worker',
  'workOrders.noCrew': 'Assign workers to this site first.',
  'workOrders.new': 'New work order',
  'workOrders.titleField': 'Title',
  'workOrders.description': 'Description',
  'workOrders.plannedOn': 'Planned date',
  'workOrders.create': 'Create',
  'workOrders.created': 'Work order created.',
  'workOrders.note': 'Note: {note}',
  'workOrders.changed':
    'Someone changed this work order in the meantime. The latest version is shown; check it and try again.',
  'workOrders.cancel': 'Cancel',
  'workOrders.send': 'Send',
  'workOrders.waiting': 'Waiting to be sent from this device.',
  'workOrders.notSent': '{action} was not accepted: {reason}',
  'workOrders.notSentGone': '“{title}” is no longer in your work orders.',
  'workOrders.changedMeanwhile':
    'the order changed meanwhile, for example it was reassigned or sent back.',
  'workOrders.tryAgain': 'Try again',
  'workOrders.discard': 'Discard',
  'workOrders.gone': 'This work order is no longer yours. Your action was discarded.',
  'workOrderState.draft': 'Draft',
  'workOrderState.assigned': 'Assigned',
  'workOrderState.in-progress': 'In progress',
  'workOrderState.completed': 'Completed',
  'workOrderState.accepted': 'Accepted',
  'overview.title': 'Overview',
  'overview.asOf': 'As of {time}.',
  'overview.allClear': 'Nobody is working right now and nothing is waiting.',
  'overview.refresh': 'Refresh',
  'overview.working': 'Working now',
  'overview.sitePending': 'site not chosen yet',
  'overview.since': 'since {time}',
  'overview.onBreakSince': 'on a break since {time}',
  'overview.pendingSites': 'Starts without a site',
  'overview.approvals': 'Weeks to approve',
  'overview.toAccept': 'Work orders to accept',
  'overview.week': 'week of {date}',
  'compliance.title': 'Obligations',
  'compliance.todayTitle': 'Obligations today',
  'compliance.openPage': 'Reasons, next steps and evidence',
  'compliance.intro':
    'What the recorded rules say for each site. “Not decided yet” means Flie can’t tell yet, because a fact or a checked rule is missing; the line says what to fill in or whom to ask.',
  'compliance.date': 'For {date}, for the company.',
  'compliance.dayNav': 'Day shown',
  'compliance.previousDay': 'Previous day',
  'compliance.nextDay': 'Next day',
  'compliance.today': 'Today',
  'compliance.noProject': 'Sites without a project',
  'compliance.counts': '{required} required, {unknown} not decided yet',
  'compliance.noSites': 'No active sites to check.',
  'compliance.abroad':
    'Outside Belgium: {names}. Flie’s obligations are written for sites in Belgium, so Belgian rules are not evaluated for these sites, and Flie checks no rule of the country where the work is done.',
  'compliance.next': 'Next:',
  'compliance.toDecide': 'To decide:',
  'compliance.installation': 'For the whole installation',
  'compliance.installationLine':
    'Not decided yet for the whole installation: {obligations}. To decide: {next}.',
  'compliance.why': 'Why:',
  'compliance.notApplicable': 'Not applicable ({count})',
  'compliance.sources': 'Rules and sources',
  'compliance.version': 'version {version}',
  'compliance.validFrom': 'decides from {date}',
  'compliance.noInstrument':
    'The law behind this rule is not recorded yet, so it always shows as not decided yet.',
  'compliance.notAdvice':
    'This is a reading of the recorded sources, not legal advice. Check with your adviser or social secretariat.',
  'compliance.obligation.attendance-ciaw': 'Daily presence in Checkinatwork (CIAW)',
  'compliance.obligation.attendance-ciao-construction':
    'Arrival and departure in Check In and Out at Work (CIaO), construction',
  'compliance.obligation.attendance-ciao-cleaning':
    'Start, end and breaks in Check In and Out at Work (CIaO), cleaning',
  'compliance.obligation.declaration-of-works': 'Declaration of works',
  'compliance.state.required': 'Required',
  'compliance.state.not-applicable': 'Not applicable',
  'compliance.state.unknown': 'Not decided yet',
  'compliance.reason.threshold-reached': 'The recorded facts are in scope and reach the threshold.',
  'compliance.reason.activity-not-covered': 'The declared activity is not covered by this rule.',
  'compliance.reason.below-threshold':
    'The recorded total of the works on the site is below the threshold. Check it is the whole site’s amount, not only your contract.',
  'compliance.reason.below-declaration-threshold':
    'The contract value of the works entrusted to your company is below the amount from which they are declared (royal decree of 27 December 2007, art. 31).',
  'compliance.reason.before-cleaning-start': 'Before the start date for cleaning.',
  'compliance.reason.before-ciao-start':
    'Before 1 January 2027: until then the law registers presence each day, not each arrival and departure (royal decree of 16 September 2026, art. 8).',
  'compliance.reason.from-ciao-start':
    'From 1 January 2027 the law registers each arrival and departure instead (Programme Act of 30 May 2026, arts. 124 to 127; royal decree of 16 September 2026, art. 8).',
  'compliance.reason.not-in-force': 'This rule is no longer in force on this day.',
  'compliance.reason.other-region': 'This rule belongs to another region.',
  'compliance.reason.no-duty-for-party':
    'Flie records no separate duty for this party under this rule.',
  'compliance.reason.several-subcontractors':
    'The company engaged two or more subcontractors on this project: no amount is exempt.',
  'compliance.reason.prior-notice-works':
    'The works need a prior notice under the Welfare Act. The texts read do not settle whether that ends the exemption below the amounts for construction works: the Act of 27 June 1969, art. 30bis, § 9, third paragraph, names only the ‘other works’ of § 1, 1°, b). Ask your adviser. The texts read set no charge for declaring; not declaring works that must be declared costs 5% of their amount excluding VAT (art. 30bis, § 8). The prior notice itself is due either way (royal decree of 25 January 2001, arts. 45 and 46).',
  'compliance.reason.engaged-subcontractor':
    'The company, as a subcontractor, engaged a subcontractor of its own on this project.',
  'compliance.reason.no-subcontractor':
    'The company, as a subcontractor, engaged no subcontractor on this project.',
  'compliance.reason.contract-role-unknown':
    'The project does not record whether the company is main contractor or subcontractor.',
  'compliance.reason.contract-role-conflict':
    'The chain marks the company as the client. Whoever carries out works itself for its own account, or does or orders works for its own account in order to sell the property, is treated as the contractor and declares the works (art. 30bis, § 7, fifth paragraph); otherwise the contractor declares. Correct the chain or ask your adviser.',
  'compliance.reason.contract-value-unknown':
    'The project has no contract value excluding VAT recorded.',
  'compliance.reason.subcontractors-unknown':
    'Neither the chain of companies nor the subcontracting levels of the project are recorded.',
  'compliance.reason.subcontractor-count-unclear':
    'Below €5,000 it depends on whether a subcontractor’s own subcontractors count, which the texts read do not settle (royal decree of 27 December 2007, art. 31).',
  'compliance.reason.prior-notice-unknown':
    'Below the thresholds it depends on whether the works need a prior notice under the Welfare Act, which is not recorded.',
  'compliance.reason.activity-unknown':
    'This site has no declaration of works for this day, and the declared activity and amount decide which of these apply.',
  'compliance.reason.activity-not-modelled': 'Flie does not model this activity.',
  'compliance.reason.declaration-unknown':
    'The declaration of works is missing its reference, amount or subcontracting level.',
  'compliance.reason.start-date-unknown':
    'The date CIaO starts for construction is not set in this installation, so Flie cannot tell whether CIAW or CIaO applies.',
  'compliance.reason.concrete-before-ciao-start':
    'Whether CIAW covers this concrete delivery before the CIaO start is not settled.',
  'compliance.reason.cleaning-before-decree':
    'The cleaning chapter of the Programme Act of 26 December 2022 applied from 1 January 2024 (art. 48), but the royal decree that says how to register applied only from 1 September 2024 (art. 13). What applied in between is not settled by the saved texts.',
  'compliance.reason.ciao-in-law-before-configured-start':
    'In law, each arrival and departure is registered from 1 January 2027 (Welfare Act arts. 31ter, § 2, and 31sexies, § 1, as amended by the Programme Act of 30 May 2026; royal decree of 16 September 2026, art. 8). Your installation starts CIaO later; how to register until then is not settled by the saved texts — ask RSZ.',
  'compliance.reason.region-unknown':
    'The site has no region recorded, and these rules depend on the region.',
  'compliance.reason.rule-not-validated':
    'Flie has not yet recorded the law behind this rule and the date it takes effect, so it cannot say whether it applies.',
  'compliance.reason.period-not-validated':
    'No version of this rule has been checked for this day.',
  'compliance.reason.other': 'No explanation is available for this result.',
  'compliance.action.register-ciaw-before-work':
    'make sure every person who enters the site on your instruction is registered in Checkinatwork each day before entering it',
  'compliance.action.provide-registration-means':
    'make sure each person on the site can register and does so',
  'compliance.action.register-arrival-departure':
    'each person registers every arrival and departure personally',
  'compliance.action.register-start-end-breaks':
    'each person registers start, end and breaks personally',
  'compliance.action.record-declaration': 'record the declaration of works for this site',
  'compliance.action.record-region': 'record the region of this site',
  'compliance.action.configure-ciao-start':
    'ask whoever runs the installation to set the CIaO start date',
  'compliance.action.declare-works-before-start':
    'declare the works to the NSSO before they start, and record the declaration in the chain',
  'compliance.action.inform-contractor-before-subcontracting':
    'tell your contractor in writing before you engage a subcontractor',
  'compliance.action.record-contract-and-chain': 'record the project’s contract and chain',
  'compliance.action.ask-adviser': 'ask your adviser or social secretariat whether it applies',
  'personDuties.title': 'People on site ({count})',
  'personDuties.none': 'No one is assigned to this site on this day.',
  'personDuties.fromAssignments':
    'Listed from assignments: someone working here without an assignment is not shown.',
  'personDuties.unknown': 'not known yet: {obligations}',
  'personDuties.noDuty': 'No personal registration under the recorded rules.',
  'personDuties.ciawOwnDuty':
    'Until 31 December 2026 each person who comes to a site under CIAW must also register their own presence immediately and daily (Welfare Act, art. 31sexies, § 1), unless the registration is made elsewhere than on the site (§ 3). Flie asks workers for no CIAW step: the company registers them in Checkinatwork before they enter.',
  'personDuties.action.register-arrival-departure':
    'registers every arrival and departure personally (CIaO)',
  'personDuties.action.register-start-end-breaks':
    'registers start, end and breaks personally (CIaO)',
  'myDuties.title': 'My duties today',
  'myDuties.action.register-arrival-departure':
    'Register every arrival and departure yourself in Check In and Out at Work (CIaO), when it happens.',
  'myDuties.action.register-start-end-breaks':
    'Register your start, end and breaks yourself in Check In and Out at Work (CIaO).',
  'myDuties.notAdvice':
    'From the rules and facts Flie has recorded. Flie does not register for you.',
  'myDuties.offline': 'Your duties for today are shown when you are online.',
  'materials.title': 'Material used',
  'materials.none': 'none booked',
  'materials.add': 'Book material',
  'materials.item': 'Item',
  'materials.quantity': 'Quantity',
  'materials.unit': 'Unit',
  'materials.book': 'Book',
  'materials.cancel': 'Cancel',
  'materials.rows': 'All bookings ({count})',
  'materials.bookedBy': 'by {name}, {time}',
  'materials.undoneBy': 'undone by {name}, {time}',
  'materials.undo': 'Undo',
  'materials.undoLabel': 'Undo the booking of {item}',
  'materials.booked': 'Booked. A mistake is undone with Undo, never edited.',
  'materials.undone': 'The booking of {item} was undone.',
  'materials.waiting': 'Waiting to send',
  'materials.waitingLabel': 'Bookings on this phone',
  'materials.retry': 'Try again',
  'materials.discard': 'Discard',
  'materials.itemMissing': 'Name the item.',
  'materials.quantityInvalid': 'Enter a quantity above zero, with at most three decimals.',
  'materials.offline': 'Undo needs a connection. Try again when you are online.',
  'materials.refused.not-bookable':
    'Material is booked only on work in progress or completed, not before it starts or once accepted.',
  'materials.refused.too-many-materials':
    'This order has reached the number of bookings this installation allows.',
  'materials.refused.worker-inactive': 'Your worker record is no longer active.',
  'materials.refused.already-reversed': 'That booking was already undone.',
  'materials.refused.not-reversible':
    'An undo cannot itself be undone; book the material again instead.',
  'materials.delivered':
    'Arrived for this work. Take over what was used, and lower the quantity if some is left:',
  'materials.deliveredBooked': '{amount} already booked',
  'materials.takeOver': 'Take over',
  'materials.takeOverLabel': 'Take over {item} from the delivery',
  'materials.refused.mutation-reused': 'This delivery was already booked on this work order.',
  'materials.refused.other': 'The booking was refused.',
  'materials.unit.piece': 'pieces',
  'materials.unit.metre': 'm',
  'materials.unit.square-metre': 'm²',
  'materials.unit.cubic-metre': 'm³',
  'materials.unit.kilogram': 'kg',
  'materials.unit.tonne': 't',
  'materials.unit.litre': 'l',
  'materials.unit.bag': 'bags',
  'materials.unit.roll': 'rolls',
  'materials.unit.box': 'boxes',
  'materials.unit.pack': 'packs',
  'quotes.nav': 'Quotations',
  'quotes.title': 'Quotations',
  'quotes.intro':
    'Itemised quotations per project: labour, materials, machine hours and other lines, with your own cost estimate. Send a version for review, record the customer’s answer, and the accepted version becomes the project budget.',
  'quotes.noBudget': 'No accepted quotation yet, so no budget.',
  'quotes.projectBudget': 'Project budget from accepted quotations: {amount} before tax.',
  'quotes.none': 'No quotations yet.',
  'quotes.newTitle': 'New quotation',
  'quotes.needTaxCode': 'Add at least one tax code below before you add lines.',
  'quotes.project': 'Project',
  'quotes.chooseProject': 'Choose a project',
  'quotes.titleField': 'Title',
  'quotes.copy': 'Copy the lines of',
  'quotes.copyNone': 'No quotation, start empty',
  'quotes.copyHint':
    'The new draft gets the lines of the accepted version, or else the latest one. Check every price, cost, quantity and tax code: they belong to the other job. The safety plan and the premium facts are not copied.',
  'quotes.start': 'Start quotation',
  'quotes.startMissing': 'Choose a project and type a title.',
  'taxCodes.title': 'Tax codes',
  'taxCodes.intro':
    'Your company’s own labels and rates, for quotations and invoices alike. Flie suggests no rate and no legal statement: type what your accountant gives you. A rate never changes once saved; for another rate, add a new code and archive the old one.',
  'taxCodes.archived': 'archived',
  'taxCodes.archive': 'Archive',
  'taxCodes.restore': 'Restore',
  'taxCodes.archiveOne': 'Archive {name}',
  'taxCodes.restoreOne': 'Restore {name}',
  'taxCodes.none': 'No tax codes yet.',
  'taxCodes.label': 'Label',
  'taxCodes.rate': 'Rate (%)',
  'taxCodes.rateHint': 'For example 6 or 12,5.',
  'taxCodes.note': 'Statement to print on invoices (optional)',
  'taxCodes.add': 'Add tax code',
  'taxCodes.invalid': 'Type a label and a rate from 0 to 100 with at most two decimals.',
  'taxCodes.added': 'Tax code {name} added.',
  'taxCodes.archivedDone': 'Tax code {name} archived.',
  'taxCodes.restored': 'Tax code {name} restored.',
  'taxCodes.editNote': 'Change statement',
  'taxCodes.editNoteOne': 'Change the statement of {name}',
  'taxCodes.noteOf': 'Statement on invoices with {name}',
  'taxCodes.noteHint':
    'At most 2,000 characters. Invoice lines added from now on carry the new statement; lines that already have the old one keep it.',
  'taxCodes.noteSaved': 'Statement of {name} saved.',
  'quotes.versionState': 'Version {number}: {state}',
  'quotes.state.draft': 'draft',
  'quotes.state.in-review': 'sent for review',
  'quotes.state.accepted': 'accepted',
  'quotes.state.rejected': 'refused',
  'quotes.budgetVersion': 'Budget: version {number}, {amount} before tax',
  'quotes.back': 'Quotations',
  'quotes.versions': 'Versions',
  'quotes.isBudget': 'Accepted and frozen: this version is the project budget.',
  'quotes.wasBudget': 'Accepted earlier; a later accepted version is now the budget.',
  'quotes.inReviewHint':
    'Sent for review. Print the customer copy, then record whether the customer accepted it.',
  'quotes.rejectedHint': 'Refused by the customer. Amend it to prepare a new version.',
  'quotes.draftHint': 'Draft: only a draft can be changed.',
  'quotes.editTitle': 'Lines',
  'quotes.line': 'Line {number}',
  'quotes.kind': 'Kind',
  'quotes.kind.labour': 'Labour',
  'quotes.kind.material': 'Material',
  'quotes.kind.machine': 'Machine',
  'quotes.kind.other': 'Other',
  'quotes.description': 'Description',
  'quotes.quantity': 'Quantity',
  'quotes.unit': 'Unit',
  'quotes.unit.hour': 'hours',
  'quotes.unit.day': 'days',
  'quotes.unit.lump-sum': 'lump sum',
  'quotes.unitPrice': 'Price per unit (€)',
  'quotes.unitCost': 'Your cost per unit (€)',
  'quotes.taxCode': 'Tax code',
  'quotes.amount': 'Amount',
  'quotes.lineAmount': 'Line amount: {amount} before tax',
  'quotes.lineIncomplete': 'Complete the description, quantity, price and tax code.',
  'quotes.lineInvalid':
    'Line {number} is not complete: check its description, quantity, prices and tax code.',
  'quotes.removeLine': 'Remove line',
  'quotes.removeLineOne': 'Remove line {number}',
  'quoteChange.title': 'Change all prices by a percentage',
  'quoteChange.intro':
    'Lowers or raises the price per unit of every line, for example after talking to the customer or to bring an older quotation up to date. Your costs and prevention lines stay as they are. The customer sees only the new prices.',
  'quoteChange.way': 'Change',
  'quoteChange.lower': 'Lower the prices',
  'quoteChange.raise': 'Raise the prices',
  'quoteChange.rate': 'By (%)',
  'quoteChange.apply': 'Change the prices',
  'quoteChange.undo': 'Undo',
  'quoteChange.done':
    '{count} prices changed, {kept} lines left as they were. Check the totals and save.',
  'quoteChange.undone': 'The earlier prices are back.',
  'quotes.addLine': 'Add line',
  'quotes.send': 'Send for review',
  'quotes.unsaved': 'Unsaved changes: save before sending.',
  'quotes.linesTitle': 'Lines',
  'quotes.accept': 'Customer accepted',
  'quotes.reject': 'Customer refused',
  'quotes.amend': 'Amend into a new version',
  'quotes.confirmAccept':
    'Record that the customer accepted this version? It is then frozen and becomes the project budget.',
  'quotes.totalsTitle': 'Totals',
  'quotes.net': 'Total before tax',
  'quotes.taxOn': '{label} ({rate}) on {base}',
  'quotes.taxTotal': 'Tax',
  'quotes.gross': 'Total including tax',
  'quotes.cost': 'Your estimated cost',
  'quotes.margin': 'Expected margin before tax',
  'quotes.costUnknown': 'unknown: a line has no cost',
  'quotes.roundingRule':
    'Each line is rounded to the cent; tax is worked out once per tax code on the sum of its lines. The server checks every amount again.',
  'quotes.costsPrivate':
    'Costs and margins are shown to administrators only, never on the customer copy.',
  'quotes.copyTitle': 'Quotation',
  'quotes.holdsHint': 'Printed on this copy. An empty day is not printed.',
  'quotes.print': 'Print customer copy',
  'quotes.saved': 'Draft saved.',
  'quotes.moved.in-review': 'Sent for review.',
  'quotes.moved.accepted': 'Accepted: this version is now the project budget.',
  'quotes.moved.rejected': 'Recorded as refused.',
  'quotes.amended': 'New draft made from this version. The earlier version is unchanged.',
  'quotes.error.stale': 'Someone changed this quotation in the meantime. It has been read again.',
  'quotes.error.open': 'Another version is still open. Finish it first.',
  'quotes.error.noLines': 'Save at least one line before sending.',
  'quotes.error.invalid': 'A field is not valid. Check the lines and try again.',
  'quotes.plan.title': "The customer's safety and health plan",
  'quotes.plan.requested': 'The request contains a safety and health plan',
  'quotes.plan.advice':
    'With such a plan, a bidder adds two papers to the quotation: how the plan is taken into account, and a separate price for its prevention measures. A public buyer asks for them only where the safety coordinator shows they are needed. Check whether the documents make these papers compulsory. Flie does not judge whether the plan is met.',
  'quotes.plan.source':
    'Source: royal decree of 25 January 2001, art. 30 (AI reading, not checked by a specialist). Smaller sites with a written agreement instead of a plan fall outside it.',
  'quotes.plan.reference': 'Plan reference',
  'quotes.plan.parts': 'Papers or parts the request asks for (optional)',
  'quotes.plan.asked': 'The request asks for: {parts}',
  'quotes.plan.approach': 'How we take the plan into account',
  'quotes.plan.approachHint':
    "The measures you mark on the lines and the coordinator's company are printed with this text. Do not type names of people.",
  'quotes.plan.addHeadings': 'Add headings',
  'quotes.plan.headings':
    'Order of the work:\n\nMeasures per risk:\n\nAccess to the site:\n\nCoordination with others:\n\nCommunication:',
  'quotes.plan.copyFrom': 'Copy a text from another quotation',
  'quotes.plan.chooseText': 'Choose a quotation',
  'quotes.plan.copy': 'Add this text',
  'quotes.plan.showTexts': 'Show earlier texts',
  'quotes.plan.noTexts': 'No other quotation has such a text yet.',
  'quotes.plan.tooLong':
    'Together the texts are longer than 4,000 characters. Shorten yours first.',
  'quotes.plan.prevention': 'Prevention measure of the safety plan',
  'quotes.premium.title': 'Facts for a renovation premium',
  'quotes.premium.open': 'Still open for the premium sheet: {fields}.',
  'quotes.premium.low':
    '{field} is below {limit}, the lowest value the region accepts under the rules in Flie today.',
  'quotes.premium.high':
    '{field} is above {limit}, the highest value the region accepts under the rules in Flie today.',
  'quotes.premium.hint':
    'Optional. The premium sheet of the invoice takes these over. They are not on the customer’s copy.',
  'quotes.plan.tag': 'prevention',
  'quotes.plan.total': 'Prevention measures: {amount} before tax, included in the total',
  'quotes.plan.noLines':
    'No line is marked as a prevention measure, so the separate price is missing.',
  'quotes.plan.noApproach':
    'Approach not written: the paper on how you take the plan into account is missing.',
  'quotes.plan.noReference': "The plan's reference is not recorded.",
  'quotes.plan.canSend': 'You can send the quotation anyway.',
  'quotes.plan.priceTitle': 'Separate price for the prevention measures',
  'quotes.plan.included':
    'These amounts are included in the price of the quotation. They are not added to it.',
  'quotes.plan.priceTotal': 'Total of the prevention measures before tax',
  'quotes.plan.approachTitle': 'How we take the safety and health plan into account',
  'quotes.plan.quotation': 'Quotation',
  'quotes.plan.project': 'Project',
  'quotes.plan.notRecorded': 'not recorded',
  'quotes.plan.measures': 'Prevention measures in our quotation',
  'quotes.plan.coordinator': "Safety coordinator's company",
  'quotes.plan.coordinatorFailed':
    "The coordinator's company could not be read from the sites. Reload the page before printing.",
  'quotes.plan.print': 'Print both papers',
  'extras.measure': 'Orders more of the prevention measure “{description}” in',
  'measures.title': 'Prevention measures ordered later',
  'measures.intro':
    'When the customer orders more of a marked measure, start extra work here. It becomes a quotation of its own at the price of the line, for the customer to approve. The accepted version does not change.',
  'measures.quoted': 'In this version: {amount} before tax',
  'measures.quantity': 'Ordered later ({unit})',
  'measures.start': 'Start extra work',
  'measures.startNamed': 'Start extra work: {description}',
  'measures.newTitle': 'Extra: {description}',
  'measures.noQuantity': 'Type how much was ordered.',
  'measures.noTaxCode':
    'The tax code of this line is switched off and no other one has its rate. Add one first.',
  'contract.title': 'Private customer: contract checks',
  'contract.intro':
    'For a contract with a private customer. Advice from the law texts named below, not checked by a lawyer. Nothing here stops the quotation or an invoice.',
  'contract.unrecorded': 'Not recorded',
  'contract.answer.yes': 'Yes',
  'contract.answer.no': 'No',
  'contract.answer.adviser': 'Ask the adviser',
  'contract.article': 'art. {article}',
  'contract.tone.warn': 'Check this',
  'contract.tone.ask': 'Not known',
  'contract.tone.ok': 'In order',
  'contract.tone.info': 'Good to know',
  'contract.source.insurance': 'Act of 31 May 2017 on ten-year liability insurance',
  'contract.source.breyne': 'Breyne Act of 9 July 1971',
  'contract.source.breyne-decree': 'Royal decree of 21 October 1971',
  'contract.source.consumer': 'Economic Law Code',
  'contract.fact.architectRequired': 'Works on a home that need an architect by law',
  'contract.hint.architectRequired':
    'For a home in Belgium. The architect or the municipality can tell.',
  'contract.fact.breyne': 'Housing contract under the Breyne Act',
  'contract.hint.breyne':
    'Building or supplying a home the customer starts paying before it is finished. Renovation or extension only when the contract also transfers ownership and the works cost at least 80% of the sale price and more than €18,600 (royal decree of 21 October 1971, art. 1, § 5).',
  'contract.fact.offPremises': 'Signed away from your premises',
  'contract.hint.offPremises':
    'For example at the customer’s home, or agreed there and signed right after. Accepted by e-mail, telephone or online? Then choose “Ask the adviser”: the customer may have 14 days too (Economic Law Code, art. VI.47).',
  'contract.fact.newOrConverted': 'New building or substantial conversion',
  'contract.hint.newOrConverted':
    'The Code does not say when a conversion is substantial. When in doubt, ask your adviser.',
  'contract.fact.depositCents': 'Deposit asked at signing (€, tax included)',
  'contract.fact.worksDoneCents': 'Value of the works done so far (€, tax included)',
  'contract.fact.askedCents': 'Asked so far, deposit included (€, tax included)',
  'contract.fact.guarantee': 'Guarantee for the customer',
  'contract.guarantee.deposit': '5% security: we meet the contractor recognition requirements',
  'contract.guarantee.completion': 'Completion guarantee: we do not meet them',
  'contract.fact.signedOn': 'Contract signed on',
  'contract.fact.conditionMetOn': 'Learned that the suspensive condition was met on',
  'contract.fact.guaranteeProofOn': 'Proof of the guarantee given on',
  'contract.fact.certificateGivenOn': 'Insurance certificate given on',
  'contract.fact.provisionalOn': 'Provisional acceptance deed signed on',
  'contract.fact.firstReleaseOn': 'Release of the first half asked on',
  'contract.fact.finalOn': 'Final acceptance deed signed on',
  'contract.fact.secondReleaseOn': 'Release of the second half asked on',
  'contract.items.title': 'What the contract must hold',
  'contract.item.present': 'In the contract',
  'contract.item.missing': 'Missing',
  'contract.item.owner': 'Who owns the land and the existing buildings',
  'contract.item.permit':
    'Date and conditions of the building permit, or the condition of obtaining it',
  'contract.item.financing':
    'Whether the contract depends on the customer’s financing, for at most three months',
  'contract.item.description': 'Exact description of the private and common parts',
  'contract.item.plans': 'Plans and detailed specifications, signed by an architect, as an annex',
  'contract.item.price': 'Total price, how it is paid, and that it can be revised',
  'contract.item.subsidies':
    'The regional housing subsidies, with their basic conditions as an annex',
  'contract.item.term': 'Start date, term, and compensation for delay of at least a normal rent',
  'contract.item.acceptance': 'How acceptance takes place',
  'contract.item.fifteen-days':
    'That both parties have known these details and documents for fifteen days',
  'contract.item.nullity':
    'The right to invoke nullity in a separate paragraph in bold, with the full text of arts. 7 and 12',
  'contract.save': 'Save checks',
  'contract.saved': 'Checks saved.',
  'contract.stale':
    'Someone changed this in the meantime. It has been read again; check it and save once more.',
  'contract.badAmount':
    'Type amounts as euros with at most two decimals, for example 1250 or 1250,50.',
  'contract.note.architect-ask':
    'Not known whether an architect is required, so not known whether the contract must name your ten-year insurance. Ask the architect or your adviser.',
  'contract.note.architect-no': 'No architect required: this Act asks no insurance mention.',
  'contract.note.insurance-missing':
    'Every contractual document must name the insurer, its enterprise number and the policy number. Your insurance is not recorded yet.',
  'contract.note.insurance-mention':
    'Printed on the customer copy: {insurer}, enterprise number {number}, policy {policy}. Put it on every other contractual document too.',
  'contract.note.certificate-due':
    'Give the insurance certificate to the customer and the architect before the works start.',
  'contract.note.certificate-given':
    'Insurance certificate given on {date}. Keep a copy on the site.',
  'contract.note.breyne-ask':
    'Not known whether the Breyne Act applies, so the checklist is unknown. Ask your adviser before the customer signs or pays.',
  'contract.note.breyne-no': 'Recorded as not a Breyne contract: no checklist.',
  'contract.note.items-missing': 'Missing from the contract: {items}.',
  'contract.note.items-unknown': 'Not checked yet: {items}.',
  'contract.note.items-complete': 'Every item of the checklist is recorded as in the contract.',
  'contract.note.deposit-high':
    'The deposit of {deposit} is more than 5% of the total price, which is {limit}.',
  'contract.note.deposit-ok':
    'The deposit of {deposit} is within 5% of the total price, which is {limit}.',
  'contract.note.deposit-unknown':
    'Deposit not compared yet. It may be at most 5% of the total price: {limit} for this version.',
  'contract.note.claim-high':
    'You asked {asked} in total, more than the {done} of works done. Partial payments may not exceed the price of the works done.',
  'contract.note.claim-ok': 'You asked {asked} in total, within the {done} of works done.',
  'contract.note.claim-unknown':
    'Type the value of the works done to compare it with what you asked. Partial payments may not exceed it.',
  'contract.note.guarantee-ask':
    'Choose the guarantee: 5% security when you meet the contractor recognition requirements for these works, otherwise a completion guarantee.',
  'contract.note.guarantee-deposit':
    'Security of 5% of the building price, rounded up to the next thousand, with the Deposit and Consignment Office. Half is released at each acceptance.',
  'contract.note.guarantee-completion':
    'A credit institution, mortgage company or insurer stands surety for finishing the works.',
  'contract.note.proof-unknown':
    'The customer gets proof of the guarantee within 30 days of signing. Type the day of signing to see the last day.',
  'contract.note.proof-due': 'Give the customer proof of the guarantee by {due}.',
  'contract.note.proof-overdue': 'The proof of the guarantee was due by {due} and is not recorded.',
  'contract.note.proof-given': 'Proof of the guarantee given on {date}.',
  'contract.note.proof-late': 'Proof of the guarantee given on {date}, after the last day, {due}.',
  'contract.note.acceptance-deed':
    'Provisional and final acceptance are proved only by a written deed drawn up by both parties.',
  'contract.note.final-from':
    'Final acceptance from {from} at the earliest, one year after the provisional one.',
  'contract.note.final-early':
    'Final acceptance on {date} is too early: a year after the provisional one is {from}.',
  'contract.note.release-first':
    'The customer releases the first half of the security by {due}, 15 days after your request.',
  'contract.note.release-second':
    'The customer releases the second half of the security by {due}, 15 days after your request.',
  'contract.note.completion-ends': 'The completion guarantee ends at provisional acceptance.',
  'contract.note.premises-ask':
    'Not known where the contract is signed, so not known whether the customer can withdraw. Ask your adviser when in doubt.',
  'contract.note.premises-no':
    'Signed at your premises: the withdrawal right for contracts signed elsewhere does not come in. Accepted by e-mail, telephone or online? Then the customer may still have 14 days (art. VI.47): ask your adviser.',
  'contract.note.withdrawal-ask':
    'Not known whether this is a new building or a substantial conversion, so not known whether the customer can withdraw. Ask your adviser before signing.',
  'contract.note.withdrawal-none':
    'No withdrawal text: there is no withdrawal right for a new building or a substantial conversion. Tell the customer so before signing.',
  'contract.note.withdrawal-applies':
    'The customer can withdraw within 14 days. Give the withdrawal information and the model form before signing; without them the customer has 12 months more. Urgent repairs the customer called you for are an exception.',
  'contract.note.withdrawal-until':
    'Signed: the customer can withdraw up to and including {date}, for a contract for services.',
  'contract.note.withdrawal-moved':
    'Signed: the customer can withdraw up to and including {date}, for a contract for services. The 14 days end on {counted}, a weekend day or public holiday, so the period runs to the next working day (Regulation 1182/71, art. 3).',
  'contract.copy.insurance':
    'Ten-year liability insurance: {insurer}, enterprise number {number}, policy number {policy}.',
  'contract.copy.dutchOnly':
    'The withdrawal text below is the official Dutch model; Flie holds no official French text. For a customer who reads another language, use the official model in that language. Fill in the dotted lines by hand.',
  'contract.insurance.title': 'Ten-year liability insurance',
  'contract.insurance.intro':
    'Typed once, as on your certificate. A quotation for works on a home that need an architect names it.',
  'contract.insurance.name': 'Insurer',
  'contract.insurance.number': 'Insurer’s enterprise number',
  'contract.insurance.policy': 'Policy number',
  'contract.insurance.numberDoubt':
    'This is not a valid Belgian enterprise number. Check it on your certificate; a foreign insurer may have another number.',
  'contract.insurance.save': 'Save insurance',
  'contract.insurance.saved': 'Insurance saved.',
  'contract.insurance.incomplete': 'Fill in the insurer, its number and the policy number.',
  'contract.insurance.link': 'Record it on Quotations',
  'signature.title': 'Customer signature',
  'signature.ask': 'Ask the customer to sign',
  'signature.signedBy': 'Signed by {name}',
  'signature.earlierVersion': 'For an earlier version: the current work is not signed',
  'signature.drawingOf': 'Signature of {name}',
  'signature.waiting': 'Waiting to send',
  'signature.discard': 'Discard',
  'signature.note': 'Note: {note}',
  'signature.today': 'Date: {date}',
  'signature.purpose': 'I confirm this work was completed as described.',
  'signature.name': 'Your name',
  'signature.draw': 'Sign below with your finger (optional)',
  'signature.pad': 'Signature area',
  'signature.privacy':
    'The company keeps your name, signature and, if you give it, your e-mail address with this work order, as long as it keeps the order, to send you your copy.',
  'signature.sign': 'Sign',
  'signature.clear': 'Clear',
  'signature.cancel': 'Cancel',
  'signature.nameMissing': 'Type the customer’s name.',
  'signature.thanks': 'Signed. Thank you.',
  'signature.refused.stale-version':
    'The order changed after the customer saw it. Ask them to sign again.',
  'signature.refused.not-signable': 'Only completed work can be signed.',
  'signature.refused.changed-since-shown':
    'The work changed after the customer saw it. Ask them to sign again.',
  'signature.refused.already-signed': 'This version of the work is already signed.',
  'signature.refused.other': 'The signature was refused.',
  'compliance.timing.before-work-each-day': 'Due: each day, before entering the site.',
  'compliance.timing.in-real-time':
    'Due: when it happens. Flie sends a registration only up to 10 minutes after the tap.',
  'compliance.timing.before-works-start':
    'Due: before the works start (Act of 27 June 1969, art. 30bis, § 7). Where the site needs a prior notice, that notice is due at least 15 calendar days before the works start, or on the first day for urgent works (royal decree of 25 January 2001, arts. 46 and 47).',
  'myDuties.realTime':
    'Register at the moment itself. Flie sends a registration only up to 10 minutes after the tap; a later one is not sent.',
  'copy.show': 'Copy for the customer',
  'copy.hide': 'Hide the copy',
  'copy.title': 'Completed work, signed by the customer',
  'copy.signed': 'Signed by {name} on {time}.',
  'copy.version': 'Work order version {version}.',
  'copy.digest': 'Fingerprint of what was signed (SHA-256): {digest}',
  'copy.noLegal':
    'A record of the customer’s confirmation, kept with the work order. Flie makes no claim about its legal effect.',
  'copy.print': 'Print or save as PDF',
  'signature.email': 'E-mail address for your copy (optional)',
  'signature.emailInvalid': 'This does not look like an e-mail address.',
  'copy.mailFromPhone': 'E-mail from my phone',
  'copy.shareImage': 'Share as image',
  'copy.mailFromCompany': 'E-mail from the company',
  'copy.address': 'Customer’s address: {address}',
  'copy.sent': 'E-mailed to {address} on {time}.',
  'copy.failed': 'Not sent to {address} on {time}.',
  'copy.sentNow': 'E-mailed to {address}.',
  'copy.failedNow': 'The e-mail to {address} was not sent.',
  'copy.noShare': 'This phone cannot share the copy as a picture.',
  'copy.error.unauthorized': 'The mail service refused the company’s key.',
  'copy.error.rejected': 'The mail service refused the message or the address.',
  'copy.error.rate-limited': 'The mail service’s limit is reached; try again later.',
  'copy.error.unavailable': 'The mail service could not be reached; try again later.',
  'catena.title': 'Compare with Catena (RSZ)',
  'catena.hint':
    'Fetches your company’s declarations from RSZ and compares them with the chain above. Fetching stores nothing and changes nothing at RSZ.',
  'catena.mock': 'Test data: nothing comes from RSZ',
  'catena.simulation': 'RSZ simulation',
  'catena.fetch': 'Fetch from Catena',
  'catena.busy': 'Reading…',
  'catena.none': 'Catena shows no declaration in which your company takes part.',
  'catena.choose': 'Choose the declaration of this project.',
  'catena.from': 'from {day}',
  'catena.compare': 'Compare',
  'catena.compareWith': 'Compare with {reference}',
  'catena.more':
    'The first {shown} of {total} are shown. Look for another one in RSZ’s own service.',
  'catena.compared': 'Compared with {reference}',
  'catena.notJudged':
    'Companies are matched by company number. Either side can be out of date; Flie does not judge which.',
  'catena.status': 'Status at RSZ: {status}.',
  'catena.partial': 'Not everything could be read, so a company can be missing here.',
  'catena.both': 'In both',
  'catena.same': 'no differences found',
  'catena.onlyCatena': 'Only in Catena',
  'catena.onlyFlie': 'Only in Flie',
  'catena.withoutNumber': 'In Flie without a company number, so not compared',
  'catena.use': 'Use this reference',
  'catena.useFor': 'Use this reference for {name}',
  'catena.unnamed': 'A company without a name or number',
  'catena.notShown': 'Catena shows your company no declaration {reference}.',
  'catena.ownNumber': 'Add your own company to the chain first, with its company number.',
  'catena.refused': 'RSZ refused the request ({code}). Nothing was read.',
  'catena.unreadable': 'RSZ’s answer was not in the published form, so Flie shows none of it.',
  'catena.unavailable': 'RSZ gave no answer. Nothing was read; you can try again.',
  'catena.noToken':
    'RSZ gave no access. Whoever manages this installation checks the Catena settings.',
  'catena.differs.starts': 'Starts on {flie} in Flie, on {catena} in Catena.',
  'catena.differs.ends': 'Ends on {flie} in Flie, on {catena} in Catena.',
  'catena.differs.amount':
    '{flie} without VAT in Flie, {catena} in Catena, which does not say whether VAT is included.',
  'catena.differs.hiredBy': 'Hired by {flie} in Flie, by company number {catena} in Catena.',
  'catenaDeclare.sent': 'Sent to Catena',
  'catenaDeclare.title': 'Declare as a subcontractor in Catena',
  'catenaDeclare.start': 'Declare in Catena',
  'catenaDeclare.startFor': 'Declare {name} in Catena',
  'catenaDeclare.hirerFirst':
    'the company that hired it is not in this declaration, so declare that one first.',
  'catenaDeclare.notContractor':
    'Only the contractor that declared these works can add subcontractors. Tell that contractor about yours before they start.',
  'catenaDeclare.under': 'Hired by {hirer} under',
  'catenaDeclare.startsOn': 'First day of its work',
  'catenaDeclare.endsOn': 'Last day of its work (required when the works have an end)',
  'catenaDeclare.activities': 'What it does (at least one, from RSZ’s list)',
  'catenaDeclare.risks': 'Risks of its work (from RSZ’s list)',
  'catenaDeclare.check': 'Check before sending',
  'catenaDeclare.period': 'from {from} to {to}',
  'catenaDeclare.confirm':
    'Tell RSZ that {hirer} hired {name} ({number}) for the works declared as {reference}?',
  'catenaDeclare.noUndo':
    'Flie sends this once and cannot take it back. You change or delete it in RSZ’s own service.',
  'catenaDeclare.yes': 'Yes, declare it',
  'catenaDeclare.change': 'Change something',
  'catenaDeclare.state.declared': 'declared, contract {reference}.',
  'catenaDeclare.state.unconfirmed':
    'no clear answer from RSZ, so it may or may not be declared. Look it up before you do anything else.',
  'catenaDeclare.state.refused': 'RSZ refused it ({code}). Nothing was declared.',
  'catenaDeclare.state.noToken': 'RSZ gave no access, so nothing was sent.',
  'catenaDeclare.state.absent': 'you looked it up and Catena did not have it.',
  'catenaDeclare.lookUp': 'Look it up',
  'catenaDeclare.lookUpFor': 'Look up {name} in Catena',
  'catenaDeclare.foundLine': 'Catena has this company, {period}.',
  'catenaDeclare.thisOne': 'That is this one',
  'catenaDeclare.notFound':
    'Catena does not show it now. A request can arrive late, so confirm this only after ten minutes.',
  'catenaDeclare.absent': 'It is not there',
  'catenaDeclare.error.notInCatena': 'Catena does not show this any more. Fetch it again.',
  'catenaDeclare.error.hirer':
    'In Catena another company stands where this one’s hirer should be. Fetch the declaration again and correct the chain first.',
  'catenaDeclare.error.alreadyThere':
    'Catena already has this company here. Fetch the declaration again.',
  'catenaDeclare.error.alreadySent': 'This company was sent before. Look that one up first.',
  'catenaDeclare.error.otherReference':
    'The chain says this company is declared under another reference. Correct that first.',
  'catenaDeclare.error.delivery':
    'Flie does not declare for deliveries of concrete. Use RSZ’s own service.',
  'catenaDeclare.error.tooSoon': 'It was sent less than ten minutes ago. Look again later.',
  'catenaDeclare.error.outside':
    'These days fall outside the period that Catena has for the company that hired it.',
  'catenaDeclare.error.start': 'Fill in the first day.',
  'catenaDeclare.error.end': 'These works have an end, so RSZ asks for the last day.',
  'catenaDeclare.error.order': 'The last day is before the first.',
  'catenaDeclare.error.activity': 'Choose at least one activity.',
  'catenaDeclare.error.refused': 'RSZ refused the request ({code}). Nothing was sent.',
  'catenaDeclare.error.unavailable':
    'Catena could not be read, so nothing was sent. You can try again.',
  'catenaDeclare.error.unread':
    'What was sent to Catena before could not be read. Reload the page.',
  'handover.back': 'Projects & sites',
  'handover.title': 'Handover dossier',
  'handover.loading': 'Reading the project’s lists…',
  'handover.intro':
    'What Flie holds for this project’s handover. What is not recorded is named, so you see what is still open. Flie certifies nothing and does not say that the dossier is complete.',
  'handover.cut':
    'This project has more material bookings or accepted work orders than Flie lists at once. Older ones may be missing below.',
  'handover.file': 'Dossier file',
  'handover.download': 'Download as CSV',
  'handover.earlier': 'Compare with an earlier download',
  'handover.earlierHint': 'Choose the CSV file. It stays on this device.',
  'handover.same': 'Nothing changed since {day}.',
  'handover.changes': '{count} changes since {day}',
  'handover.added': 'New: {now}',
  'handover.gone': 'No longer in the dossier. Before: {before}',
  'handover.changed': 'Before: {before}. Now: {now}',
  'handover.none': 'Nothing recorded.',
  'handover.bundle': 'Everything in one download',
  'handover.bundleHint':
    'One ZIP file with the dossier, a list of its files and what you tick here. Photos can show people, and signatures hold a name, so check them before you pass the file on.',
  'handover.bundleWith': 'Put in the file',
  'customerHandover.bundleHint':
    'Or everything in one ZIP file, with the documents you can open: {count}.',
  'bundle.download': 'Download as one file (ZIP)',
  'bundle.working': 'Reading file {done} of {total}…',
  'bundle.done': 'Saved {name}. Files in it, besides the lists: {count}.',
  'bundle.missing': '{count} files are no longer in Flie. files.csv names them too:',
  'bundle.tooLarge':
    'The files are larger than {max} MB together, more than this device puts in one file.',
  'bundle.offline': 'Nothing was saved: no connection. Try again when you are online.',
  'bundle.failed': 'Nothing was saved, because a file could not be read. Try again.',
  'handover.notHeld':
    'Not held in Flie: plans nobody added above, and whatever has no file here. Add those yourself.',
  'handover.open': 'Open the handover dossier',
  'handover.photos': 'Photos: {count}',
  'handover.proofs': 'Deliveries, material and photos linked: {count}',
  'handover.file.not-a-dossier': 'This is not a handover file from Flie.',
  'handover.file.other-project': 'This file is from another project.',
  'handover.section.certificates': 'Certificates and warranties',
  'handover.section.work': 'Work orders',
  'handover.section.signatures': 'Customer’s signature on accepted work',
  'handover.section.photos': 'Photos of the work',
  'handover.section.materials': 'Materials used',
  'handover.section.energy': 'Evidence for the energy performance declaration',
  'handover.section.documents': 'Product, as-built and maintenance documents',
  'handover.section.snags': 'Snags',
  'handover.state.present': 'Present',
  'handover.state.not-applicable': 'Not applicable',
  'handover.state.not-recorded': 'Not recorded',
  'handover.state.signed': 'Signed',
  'certificates.title': 'Certificates and warranties',
  'certificates.intro':
    'Keep track of the documents others issue for this project, by reference. Flie issues none, keeps no copy and does not say which ones the project needs.',
  'certificates.summary': '{present} present, {none} not applicable, {open} not recorded',
  'certificates.present': 'Present',
  'certificates.notRecorded': 'Not recorded',
  'certificates.notApplicable': 'Not applicable',
  'certificates.notApplicableOne': 'Not applicable: {name}',
  'certificates.record': 'Record',
  'certificates.recordOne': 'Record: {name}',
  'certificates.remove': 'Remove',
  'certificates.removeOne': 'Remove: {name}',
  'certificates.addWarranty': 'Add a warranty',
  'certificates.addOther': 'Add another document',
  'certificates.label': 'Name of the warranty or document',
  'certificates.reference': 'Reference (optional)',
  'certificates.issuer': 'Issued by, a company or body (optional)',
  'certificates.issuedOn': 'Date (optional)',
  'certificates.save': 'Save',
  'certificates.saved': 'Recorded: {name}.',
  'certificates.removed': 'Removed: {name}.',
  'certificates.named': '{kind}: {label}',
  'certificates.taken': 'This document is already recorded. Remove it first to correct it.',
  'certificates.electrical.title': 'Electrical installation: check before use',
  'certificates.electrical.before':
    'New installation: a recognised body checks it on site before it is used (section 6.4.1). Whoever supplies the power first makes sure the report is there (6.4.6.2).',
  'certificates.electrical.change':
    'Major change or extension: the same check before use, for the new or changed part (6.4.7.3).',
  'certificates.electrical.papers':
    'Homes: whoever is responsible for the works draws the single-line diagrams and location plans. When the installation passes, they and the recognised body sign and date them. The owner gets the report and the signed plans (3.1.2.1).',
  'certificates.electrical.faults':
    'Faults found at this check: do not use the installation, or that part of it (9.1.3.1).',
  'certificates.electrical.site':
    'Your own temporary installation on site: checked before every use when it is put together from separate parts, such as distribution boards and cables, and at first use when it is one fixed unit, such as a site cabin (6.4.7.2).',
  'certificates.electrical.again':
    'After that: every 25 years for homes, every year for temporary installations, every 5 years for most others (6.5.2).',
  'certificates.electrical.note':
    'AREI, Book 1, version 07 of 15 September 2026. A selection: outside homes there are exceptions for urgent operating needs. Not validated by a specialist. Flie checks and sends nothing.',
  'certificates.energy.title': 'Energy performance declaration (EPB / PEB)',
  'certificates.energy.flanders':
    'Flanders: works start only after the reporter has filed the start declaration. When the client, who owes the declaration, asks for data on the materials and installations really used, give them at once. For a new building the declaration is due within twelve months of first use or the end of the works, and at the latest six years after the permit; for other works, within six years of the permit.',
  'certificates.energy.flanders.source':
    'Energy Decree of 8 May 2009, arts. 11.1.7, 11.1.8 and 11.1.11',
  'certificates.energy.wallonia':
    'Wallonia: you must give the PEB manager every document or detail that person needs, and let them onto the site. For a new building or a major renovation, the final declaration is due within twelve months of the end of the works; for a new building, first occupation can also start that period.',
  'certificates.energy.wallonia.source': 'Decree of 28 November 2013, arts. 20, 24 and 26',
  'certificates.energy.brussels':
    'Brussels: the PEB adviser has free access to the site and is told in writing of every change to the project. For new units and major renovations, the client gives notice at the latest eight days before the works start, and files the declaration at the latest two months after the works end or after provisional acceptance.',
  'certificates.energy.brussels.source':
    'Air, Climate and Energy Code (COBRACE), arts. 2.2.8, 2.2.9 and 2.2.11',
  'certificates.energy.note':
    'Read on 23 December 2026 and not validated by a specialist. Not every project needs a declaration, and exceptions exist: ask the reporter, manager or adviser. Flie calculates and sends nothing.',
  'certificates.gas.title': 'New gas installation',
  'certificates.gas.flanders':
    'Flanders: before a wholly or partly new indoor installation is used, the network user gives the network operator a conformity certificate. It shows that the installation meets the NBN standards in force. The decree doesn’t say who issues it.',
  'certificates.gas.flanders.source':
    'Flemish government decree of 29 May 2026, art. 72, in force since 26 July 2026',
  'certificates.gas.wallonia':
    'Wallonia: the installer gives the network operator a declaration of conformity with a diagram of the installation. An accredited inspection body checks it on site and confirms it in a report. The operator doesn’t ask for that report when a certified installer (“installateur habilité”) did the work.',
  'certificates.gas.wallonia.source': 'Walloon government decree of 12 July 2007, art. 98, § 3',
  'certificates.gas.brussels':
    'Brussels: before the connection is put into service, the network user gives the network operator a report by a certified installer (“installateur habilité”) or an accredited inspection body. The report shows that the installation meets the rules.',
  'certificates.gas.brussels.source':
    'Technical regulation for gas, art. 3.20, § 2, in the version that applies from 1 January 2027 (Brugel decision 414). The version before that date was not read.',
  'certificates.gas.note':
    'Read on 23 December 2026 and not validated by a specialist. Flie checks and sends nothing. Ask the network operator which papers it needs.',
  'certificates.kind.electrical-inspection': 'Electrical inspection report',
  'certificates.kind.gas-installer': 'Gas: installer’s declaration',
  'certificates.kind.gas-inspection': 'Gas: inspection body’s report',
  'certificates.kind.energy-performance': 'Energy performance certificate or declaration',
  'certificates.kind.airtightness': 'Airtightness test report',
  'certificates.kind.asbestos': 'Asbestos certificate or inventory',
  'certificates.kind.demolition': 'Demolition certificate',
  'certificates.kind.warranty': 'Warranty',
  'certificates.kind.other': 'Other document',
  'worksCopy.title': 'Copy of the declaration of works',
  'worksCopy.own':
    'Your company declared the works. Keep a copy on the site, where staff and others concerned can easily read it, from the first to the last day.',
  'worksCopy.other':
    '{name} declared the works. If the declaration names your company as the first construction company (joint committee 124) at work here, you get a copy and keep it on the site, where staff and others concerned can easily read it.',
  'worksCopy.reference': 'Reference: {reference}.',
  'worksCopy.day': 'Declared on {day}.',
  'worksCopy.source':
    'Agreement of 4 December 2014 of joint committee 124, art. 4, binding by royal decree of 2 July 2015. For companies of that committee. An AI read this text; no lawyer checked it. Flie does not record whether the copy is there.',
  'claimStatement.open': 'Detailed statement',
  'claimStatement.openOne': 'Detailed statement of {name}',
  'claimStatement.back': 'Projects & sites',
  'claimStatement.intro':
    'A claim is supported by a statement of the works carried out. Type the quantity of each item for this claim only; Flie adds the earlier claims. Nothing is sent to the authority.',
  'claimStatement.loading': 'Loading…',
  'claimStatement.missing': 'This claim no longer exists.',
  'claimStatement.items': 'Items of the priced list',
  'claimStatement.itemsHint':
    'Taken from the project’s accepted quotations and from earlier statements.',
  'claimStatement.noItems': 'This project has no accepted quotation. Add the items yourself below.',
  'claimStatement.listed': 'In the list: {quantity} at {price}',
  'claimStatement.earlier': 'Earlier claims: {quantity}',
  'claimStatement.quantity': 'Quantity in this claim ({unit})',
  'claimStatement.toDate': 'To date: {quantity} · this claim: {amount}',
  'claimStatement.above': 'Above the listed quantity: {quantity}',
  'claimStatement.recorded': 'Recorded in Flie',
  'claimStatement.recordedNone': 'Choose what fits',
  'claimStatement.recordedLeft': 'Recorded to date: {total}. Not in earlier claims: {left}.',
  'claimStatement.recordedUse': 'Use {quantity}',
  'claimStatement.recordedHint':
    'Your crews recorded material on this project’s work orders. What they used is not always what was carried out: check a quantity before you use it.',
  'claimStatement.hours': 'Approved hours at this project’s sites',
  'claimStatement.hoursHint':
    'The approved hours are those of all workers and all kinds of work together, up to the day the authority received this claim. Use them only for an item the contract pays by the hour, and for one item only.',
  'claimStatement.hoursTooLong':
    'This job is longer than Flie counts hours for at once, so it proposes none. Type the hours yourself.',
  'claimStatement.recordedCut': 'Only the newest 500 records count here. Add older ones yourself.',
  'claimStatement.others': 'Other lines',
  'claimStatement.kind': 'Kind of line',
  'claimStatement.kind.item': 'Item of the priced list',
  'claimStatement.kind.order': 'Extra work on a written order',
  'claimStatement.kind.proposed': 'Work at a proposed price, not accepted yet',
  'claimStatement.kind.revision': 'Price revision',
  'claimStatement.revisionHint':
    'Only when your contract has a revision clause. Type the coefficient p that its formula gives; Flie holds no index values and does not check whether a revision is due.',
  'claimStatement.revisionFactor': 'Revision coefficient (for example 1.0345)',
  'claimStatement.revisionBase': 'Amount it applies to (€), when not the total of the lines above',
  'claimStatement.revisionCalculator': 'Open the price revision calculator in a new tab',
  'claimStatement.revisionLine': 'Price revision of {base} at coefficient {factor}',
  'claimStatement.description': 'Description',
  'claimStatement.unit': 'Unit',
  'claimStatement.price': 'Unit price without VAT (€)',
  'claimStatement.listedQuantity': 'Quantity in the priced list',
  'claimStatement.plainQuantity': 'Quantity in this claim',
  'claimStatement.add': 'Add a line',
  'claimStatement.remove': 'Remove line {number}',
  'claimStatement.line': 'Line {number}',
  'claimStatement.total': 'Total of this claim without VAT: {amount}',
  'claimStatement.differs':
    'The claim is recorded at {claim}, but this statement adds up to {statement}. Saving sets the claim to the statement’s total.',
  'claimStatement.save': 'Save the statement',
  'claimStatement.saved': 'Statement saved; the claim is now {amount}.',
  'claimStatement.clear': 'Remove the statement',
  'claimStatement.cleared': 'Statement removed; the claim keeps its amount.',
  'claimStatement.bad':
    'Check line “{name}”: a description, a price and a quantity other than 0 are needed.',
  'claimStatement.empty': 'Type at least one quantity.',
  'claimStatement.tooLow': 'The total must be more than zero.',
  'claimStatement.tooMany': 'A statement can have at most 300 lines.',
  'claimStatement.conflict':
    'Somebody changed this claim meanwhile. Reload the page; what you typed is not saved.',
  'claimStatement.document': 'Claim with detailed statement',
  'claimStatement.saveFirst': 'Save your changes to print the statement.',
  'claimStatement.print': 'Print',
  'claimStatement.download': 'Download as CSV',
  'claimStatement.to': 'To: {authority}',
  'claimStatement.reference': 'Contract reference: {reference}',
  'claimStatement.column.listed': 'Listed',
  'claimStatement.column.earlier': 'Earlier',
  'claimStatement.column.now': 'This claim',
  'claimStatement.column.toDate': 'To date',
  'claimStatement.column.price': 'Unit price',
  'claimStatement.column.amount': 'Amount',
  'claimStatement.date': 'Date:',
  'claimStatement.signature': 'Name and signature of the contractor:',
  'claimStatement.source':
    'Royal decree of 14 January 2013, art. 95, § 1; no specialist has checked this. The authority checks the statement and may correct it. Your contract documents can ask for another form.',
  'claimAccepted.title': 'What the authority accepted',
  'claimAccepted.hint':
    'The authority can correct your statement. Its written record names the works it accepts and the amount it says is due; it asks you for an invoice for that amount (royal decree of 14 January 2013, art. 95, § 2). Type only the lines it corrected, without VAT. Your claim and its document stay as they are.',
  'claimAccepted.line': '{name}: claimed {amount}, accepted (€)',
  'claimAccepted.bad': 'Type an amount, for example 1250.00.',
  'claimAccepted.less': '{amount} less than claimed',
  'claimAccepted.more': '{amount} more than claimed',
  'claimAccepted.same': 'the same as claimed',
  'claimAccepted.none': 'No correction noted.',
  'claimAccepted.total':
    'With the other lines as claimed, {amount} is accepted: {difference}. Compare it with the amount in the record.',
  'claimAccepted.save': 'Save the corrections',
  'claimAccepted.saved': 'Corrections saved; the claim itself stays {amount}.',
  'tender.title': 'Public tender',
  'tender.intro':
    'For a quotation you submit to a public authority. Copy the days from the invitation and the letters, and Flie works out the last day for each step. It files no tender, sends nothing and calls no price normal.',
  'tender.mark': 'This is a public tender',
  'tender.save': 'Save tender',
  'tender.saved': 'Tender saved.',
  'tender.unmark': 'Not a public tender',
  'tender.unmarked': 'The tender’s dates are removed. The quotation stays.',
  'tender.confirmUnmark': 'Remove the tender’s dates from this quotation?',
  'tender.stale':
    'Another administrator changed this tender. Their version is shown; enter your change again.',
  'tender.badValue': 'Check the amounts and the numbers of days.',
  'tender.badOrder': 'An answer cannot come before the letter it answers. Check the days.',
  'tender.noDates': 'Fill in the last day to submit to see the dates.',
  'tender.field.authority': 'Authority',
  'tender.field.reference': 'Its reference (optional)',
  'tender.field.procedure': 'Procedure',
  'tender.field.specialSectors': 'Special sectors (water, energy, transport, post)? See the notice',
  'tender.field.closesOn': 'Last day to submit',
  'tender.field.estimateCents': 'Estimated value without VAT (€)',
  'tender.field.bindingDays': 'Days your price binds you',
  'tender.field.priceCheck':
    'Do the documents apply article 36 (special sectors: 44) on price questions?',
  'tender.field.priceQuestionOn': 'Date of the letter that questions a price',
  'tender.field.priceAnswerDays': 'Days that letter gives you',
  'tender.field.priceAnsweredOn': 'Answered on',
  'tender.field.refusedOn': 'Date of the letter that you were not chosen',
  'tender.field.awardCents': 'Amount awarded without VAT (€)',
  'tender.field.reasonsAskedOn': 'Reasons asked on',
  'tender.field.reasonsSentOn': 'Date of the letter with the reasons',
  'tender.procedure.open': 'Open procedure',
  'tender.procedure.restricted': 'Restricted procedure',
  'tender.procedure.competitive-negotiated':
    'Competitive procedure with negotiation (special sectors: negotiated with a prior call)',
  'tender.procedure.simplified-negotiated':
    'Simplified negotiated procedure with prior publication',
  'tender.procedure.negotiated-without-notice': 'Negotiated procedure without prior publication',
  'tender.procedure.unknown': 'Not known',
  'tender.priceCheck.unknown': 'Not known',
  'tender.priceCheck.yes': 'Yes',
  'tender.priceCheck.no': 'No',
  'tender.date.errors': 'Report errors in the documents by',
  'tender.date.bound': 'Your price binds you at least until',
  'tender.date.price': 'Answer the price question by',
  'tender.date.reasons': 'Ask for the reasons by',
  'tender.date.suspension': 'Ask a court to suspend the decision by',
  'tender.source.errors':
    'Royal decree of 18 April 2017, art. 81; special sectors: of 18 June 2017, art. 79. Report an error as soon as you find it.',
  'tender.source.bound':
    'Royal decree of 18 April 2017, art. 58; special sectors: of 18 June 2017, art. 64. The period can stop for a while during the standstill before the contract is signed.',
  'tender.source.price':
    'Royal decree of 18 April 2017, art. 36, § 2; special sectors: of 18 June 2017, art. 44, § 2. Counted from the date of the letter. You must be able to prove that you sent your answer.',
  'tender.source.reasons':
    'Act of 17 June 2013, art. 29/1, § 1, counted from the day the authority sent its letter.',
  'tender.source.suspension':
    'Act of 17 June 2013, art. 23, counted from the last letter sent, once the reasons were given. Do not wait for this day: without a standstill the authority may sign the contract at once, and as a rule a court can then no longer suspend it (art. 30). For works up to and including €2,702,000 no standstill is mandatory in 2026 and 2027.',
  'tender.other.workingDay': 'That day is not a working day; the last one before it is {date}.',
  'tender.other.short': 'In some cases (art. 18) the period is ten days: {date}.',
  'tender.missing.procedure-unknown': 'not known; choose the procedure.',
  'tender.missing.sector-unknown':
    'not known; say whether this is a tender in the special sectors, where the legal amount differs.',
  'tender.missing.negotiated': 'no legal date for this procedure; read the documents.',
  'tender.missing.documents':
    'no legal date for this procedure and value unless the documents apply article 36 (special sectors: 44). Answer within the days of the letter.',
  'tender.missing.estimate-unknown': 'not known; fill in the estimated value.',
  'tender.missing.award-unknown': 'not known; fill in the amount awarded.',
  'tender.missing.amounts-unknown': 'not known; the legal amounts for that year are not in Flie.',
  'tender.missing.low-value': 'no legal date, because the estimate is below €30,000.',
  'tender.missing.comes-with-letter':
    'no need to ask. Above €140,000, or €432,000 in the special sectors, the authority sends its reasons itself.',
  'tender.missing.no-reasons': 'the period starts once the authority has given its reasons.',
  'tender.contest':
    'Do you want to contest the decision? Call a lawyer now. The periods are short and Flie does not know your case.',
  'tender.before': 'Before you submit',
  'tender.before.recognition':
    'Recognition: {own}. Works above €75,000 for a category, or €50,000 for a subcategory, need one.',
  'tender.before.recognitionClass':
    'Recognition: {own}. The amount of your bid decides the class, not the estimate; a bid as high as the estimate needs class {class}. You must hold the recognition when the contract is concluded. Works above €75,000 for a category, or €50,000 for a subcategory, need one.',
  'tender.before.noRecognition': 'none recorded for that day',
  'tender.before.debts': 'Subcontractors you name: look at their last debt check.',
  'tender.before.debtsLink': 'Open the debt checks',
  'tender.before.ownDebts':
    'Your own company: check that no debt above €3,000 is open for social security, nor for taxes, unless it is deferred and you pay on time. The authority looks this up itself; after its notice you have five working days, once, to put it right (Act of 17 June 2016, art. 68; royal decree of 18 April 2017, arts. 62 and 63).',
  'tender.before.special':
    'Special sectors: a public authority must turn you down for such debts; another buyer may, if its documents say so. A private company with special or exclusive rights does not fall under the article on recognition (royal decree of 18 June 2017, art. 71, § 5).',
  'tender.before.safety':
    'Safety and health plan: check whether the documents ask for papers with your price.',
  'tender.counting':
    'The day of the letter does not count. A last day on a Saturday, Sunday or public holiday moves to the next working day; a day counted backwards does not move. No specialist has checked these dates.',
  'tender.special.buyer':
    'Special sectors: these dates hold when the buyer is a public authority, or a public undertaking buying for its public service. For a private company with special or exclusive rights, a public undertaking’s other contracts and electricity production, the law sets them only from €5,404,000. Below that, follow the documents.',
  'tender.letters': 'Letters to print',
  'tender.letter.errors': 'Errors in the tender documents',
  'tender.letter.price': 'Price justification',
  'tender.letter.reasons': 'Request for the reasons',
  'tender.letter.to': 'To: {authority}',
  'tender.letter.reference': 'Your reference: {reference}',
  'tender.letter.notKept': 'What you write here is only for the printout. Flie does not keep it.',
  'tender.letter.print': 'Print this letter',
  'tender.letter.sign': 'Name and signature:',
  'tender.opening.errors':
    'In the documents for the tender that closes on {date} we found the errors or gaps below. They make it impossible to work out a price or to compare the tenders (royal decree of 18 April 2017, art. 81).',
  'tender.opening.errors.special':
    'In the documents for the tender that closes on {date} we found the errors or gaps below. They make it impossible to work out a price or to compare the tenders (royal decree of 18 June 2017, art. 79).',
  'tender.opening.price':
    'You questioned our prices by letter of {date}. This is our justification (royal decree of 18 April 2017, art. 36, § 2).',
  'tender.opening.price.special':
    'You questioned our prices by letter of {date}. This is our justification (royal decree of 18 June 2017, art. 44, § 2).',
  'tender.opening.reasons':
    'By letter of {date} you told us that our tender was not chosen. Please send us the reasoned decision or, if our tender was rejected, the reasons for that (Act of 17 June 2013, art. 29/1, § 1). The Act gives you fifteen days from receiving this request.',
  'tender.price.choose': 'Lines the authority asks about',
  'tender.price.noLines': 'This version has no saved lines.',
  'tender.price.showCost': 'Show cost and margin per unit',
  'tender.price.reveals': 'This sheet shows your own cost and margin to the authority.',
  'tender.part.errors': 'Errors or gaps',
  'tender.part.process': '1. Efficiency of the building process',
  'tender.part.solutions': '2. Technical solutions or unusually favourable conditions',
  'tender.part.originality': '3. Originality of the works',
  'tender.part.aid': '4. Public aid received',
  'tender.part.duties':
    'Social, labour and environmental duties, with well-being, wages and social security',
  'tender.reminder.title': 'Public tenders',
  'tender.reminder.errors': 'report errors in the documents by {date}',
  'tender.reminder.closes': 'last day to submit: {date}',
  'tender.reminder.price': 'answer the price question by {date}',
  'tender.reminder.reasons': 'ask for the reasons by {date}',
  'tender.reminder.suspension': 'last day to ask for a suspension: {date}',
  'tender.takenOver':
    'Authority, reference and estimate come from the tender on this project’s quotation. Check them.',
  'choices.neighbours.title': 'Street and neighbours before the work',
  'choices.neighbours.question':
    'Does the company record the state of the street and the neighbours in Flie, with photos?',
  'choices.neighbours.off': 'No: we keep such photos elsewhere, or take none',
  'choices.neighbours.on': 'Yes: administrators and the site’s supervisor take rounds of photos',
  'choices.neighbours.note':
    'A photo of a home tied to an address can be personal data of the people who live there. Only administrators and the site’s supervisor see the photos; workers do not. Flie prints a note you can give the neighbours. Ask your adviser what privacy law asks of you before you switch it on. Switching it off hides the photos and deletes nothing.',
  'choices.neighbours.neighbourPhotoYears': 'Years to keep a site’s photos',
  'choices.neighbours.neighbourPhotoYearsHint':
    'From 1 to 30, counted from the end of the year of the site’s last round. After that they are deleted at night, also while this is off.',
  'choices.neighbours.neighbourInteriors':
    'Also allow photos inside a neighbour’s home, when the neighbour agrees',
  'choices.neighbours.law':
    'No text read obliges a contractor to do this beside private neighbours, and none gives a number of years. For road works some rules presume that the street was in good condition when no earlier record exists.',
  'choices.neighbours.who':
    'Your data protection adviser for the ground and the period, and your insurer for what it wants to see.',
  'siteCondition.title': 'Street and neighbours',
  'siteCondition.back': 'Back to the site',
  'siteCondition.open': 'Open the photos',
  'siteCondition.none': 'No photos of the street and the neighbours yet.',
  'siteCondition.lastBefore': 'Before the work, {date}: {count} photo(s).',
  'siteCondition.lastAfter': 'After the work, {date}: {count} photo(s).',
  'siteCondition.offline':
    'No connection. What you record waits on this phone and is sent once you are online.',
  'siteCondition.rejected': 'Not recorded: {reason}',
  'siteCondition.off': 'The company does not record this in Flie.',
  'siteCondition.openSettings': 'Open the company choices',
  'siteCondition.whyTitle': 'What it is for',
  'siteCondition.why':
    'Photos from before the work show later what was already cracked or worn. Beside private neighbours no text read asks for them: they are your own evidence. Flie never says who caused damage.',
  'siteCondition.road.flanders':
    'Infrastructure works in Ghent: the client or utility company may have the state of the place recorded before the works start, with dated photos. If you invite the city, do so at least one week ahead. Without a record accepted by all, the place is presumed to have been in good condition; for works of category 3, in the same condition as its surroundings (city regulation of 2021, art. 27). Other cities were not read.',
  'siteCondition.road.brussels':
    'Works on the public road in Brussels: whoever files the start notice first puts photos of existing damage in the government’s own system. Without them the place is presumed to be in good condition (ordinance of 3 May 2018, art. 90). Photos in Flie alone do not do that: download them here and upload them there.',
  'siteCondition.road.wallonia':
    'Works on the public road in Wallonia: the place is presumed to match the general state of the site. Only if one side disputes that, a joint record is made, at the latest seven days before the works start unless the parties agree otherwise (decree of 30 April 2009, art. 31).',
  'siteCondition.jointBy':
    'If the condition is disputed: joint record by {date}, counted from the first planned day, {start}.',
  'siteCondition.keep':
    'The photos of this site stay until {years} year(s) after the end of the year of its last round. You can remove a single photo at any time.',
  'siteCondition.invitation': 'Invitation for a visit',
  'siteCondition.privacyNote': 'Privacy note for the neighbours',
  'siteCondition.before': 'Before the work',
  'siteCondition.after': 'After the work',
  'siteCondition.takenBy': 'Recorded by {name}',
  'siteCondition.waiting': 'waiting to be sent',
  'siteCondition.interior': 'inside a home',
  'siteCondition.interiorAsk': 'Inside a neighbour’s home, with the neighbour’s agreement',
  'siteCondition.photoAlt': 'Photo of {place}',
  'siteCondition.removePhoto': 'Remove photo {n} of {place}',
  'siteCondition.removePlace': 'Remove {place} with its photos',
  'siteCondition.newPlace': 'Add a place',
  'siteCondition.place': 'Place',
  'siteCondition.placeHint': 'For example: number 14, front wall. No names of people.',
  'siteCondition.remark': 'What you see',
  'siteCondition.addPlace': 'Add place',
  'siteCondition.facts': 'Invitation, presence and signature',
  'siteCondition.takenOn': 'Day of the round',
  'siteCondition.invitedOn': 'Other side invited on',
  'siteCondition.otherPresent': 'Was the other side there?',
  'siteCondition.yes': 'Yes',
  'siteCondition.no': 'No',
  'siteCondition.signedOn': 'Copy signed by both received on',
  'siteCondition.remarks': 'Remarks',
  'siteCondition.saved': 'Saved.',
  'siteCondition.report': 'Report to print and sign',
  'siteCondition.download': 'Download {count} photo(s)',
  'siteCondition.fileName': 'photos',
  'siteCondition.removeRound': 'Remove this round',
  'siteCondition.confirmRemove': 'Remove this with its photos? This cannot be undone.',
  'siteCondition.newRound': 'New round',
  'siteCondition.kind': 'When',
  'siteCondition.start': 'Start the round',
  'siteCondition.sideBySide': 'Before and after',
  'siteCondition.sideBySideHint':
    'The last round before the work beside the last one after it, for places with the same name.',
  'siteCondition.noPhoto': 'No photo',
  'siteCondition.error.switched-off': 'the company switched this off.',
  'siteCondition.error.site-archived': 'the site is archived.',
  'siteCondition.error.too-many-photos': 'a place holds at most five photos. Add another place.',
  'siteCondition.error.too-many-records': 'the maximum number is reached.',
  'siteCondition.print': 'Print',
  'siteCondition.photosLoading': 'Loading {count} photo(s)…',
  'siteCondition.visitOn': 'Day of the visit',
  'siteCondition.visitAt': 'Time',
  'siteCondition.takenAt': 'Taken {at} (phone’s clock)',
  'siteCondition.receivedAt': 'Received {at}',
  'siteCondition.reportNote':
    'This report shows what was visible on that day. It says nothing about a cause or about who is liable.',
  'siteCondition.signCompany': 'Date, name and signature for the company:',
  'siteCondition.signOther': 'Date, name and signature of the other side, with any remarks:',
  'siteCondition.invite.body':
    'Before our works start we would like to record the state of the street and of the buildings next to the site, with photos. We come by on {date} at {time}.',
  'siteCondition.invite.present':
    'You are welcome to be there and to add your remarks. You do not have to. We only take photos inside your home if you agree.',
  'siteCondition.invite.contact': 'Questions: ………………………………………… (name, phone or e-mail)',
  'siteCondition.privacy.what':
    'We take photos of the street and of the outside of the buildings next to our site, with the house number and the date. We take none inside a home without the agreement of who lives there, and we try to keep people and number plates out of the picture.',
  'siteCondition.privacy.why':
    'Why: to be able to show later what the state was before our works. We rely on our legitimate interest in having that evidence (GDPR, art. 6, 1, f).',
  'siteCondition.privacy.who':
    'Who sees them: our office and the site’s supervisor. We show them to others only when there is a question about damage, or when a rule on road works asks for them.',
  'siteCondition.privacy.years':
    'How long: until {years} year(s) after the end of the year in which the last photos of this site were taken.',
  'siteCondition.privacy.rights':
    'Your rights: you can ask to see the photos of your home, object to them or ask us to remove them. You can complain to the Data Protection Authority, Drukpersstraat 35, 1000 Brussels.',
  'siteCondition.accessTitle': 'Access over a neighbour’s land',
  'siteCondition.accessHint':
    'A neighbour must allow access when it is needed for building or repair works, after a prior notice, unless there are legitimate reasons to refuse; damage is compensated (Civil Code, art. 3.67, § 2). The right is the neighbouring owner’s, so your client signs the notice. The article gives no form or number of days. Flie sends the neighbour nothing.',
  'siteCondition.accessNew': 'New access notice',
  'siteCondition.accessNotice': 'Notice of access to your land',
  'siteCondition.confirmAccess': 'Remove the notice for {address}?',
  'siteCondition.change': 'Change',
  'siteCondition.letterButton': 'Letter',
  'siteCondition.access.address': 'Neighbour’s address (no name)',
  'siteCondition.access.purpose': 'What the access is needed for',
  'siteCondition.access.fromOn': 'From',
  'siteCondition.access.untilOn': 'To',
  'siteCondition.access.area': 'Part of the land used',
  'siteCondition.access.protection': 'How it is protected',
  'siteCondition.access.sentOn': 'Sent on',
  'siteCondition.access.answer': 'Answer',
  'siteCondition.access.answeredOn': 'Answer received on',
  'siteCondition.access.restoredOn': 'Land left as it was on',
  'siteCondition.access.none': 'No answer yet',
  'siteCondition.access.agreed': 'Agreed',
  'siteCondition.access.refused': 'Refused',
  'siteCondition.access.notSent': 'not sent yet',
  'siteCondition.access.sent': 'sent on {date}, no answer yet',
  'siteCondition.mail.label': 'E-mail it to your client',
  'siteCondition.mail.subject': 'Notice for your neighbour: {site}',
  'siteCondition.mail.intro':
    'Below is the notice for your neighbour about access over their land for the works. The right to ask for it is yours as the owner, so please complete it with your name and address, sign it and send it to your neighbour yourself, before the works start. Please tell {company} when you sent it and what the answer is.',
  'siteCondition.mail.from': 'From: [your name and address]',
  'siteCondition.mail.sign': '[Date and your signature]',
  'siteCondition.letter.from': 'From: ………………………………………… (owner)',
  'siteCondition.letter.owner': 'Address: …………………………………………',
  'siteCondition.letter.to': 'To the owner and occupant of: {address}',
  'siteCondition.letter.body':
    'I am having works carried out at {address}. For these works access over your land is needed from {from} to {to}.',
  'siteCondition.letter.purpose': 'What for: {purpose}',
  'siteCondition.letter.area': 'Part of your land used: {area}',
  'siteCondition.letter.protection': 'Protection: {protection}',
  'siteCondition.letter.law':
    'I give you this prior notice under article 3.67, § 2, of the Civil Code. The access is used in the way that burdens you least. If your land is damaged, you are entitled to compensation. If you have reasons to refuse, or prefer another day or way, please tell me.',
  'siteCondition.letter.contractor': 'The works are carried out by {company}.',
  'siteCondition.letter.sign': 'Date, name and signature of the owner who gives notice:',
  'siteCondition.letter.answer':
    'Answer of the neighbour (agreed, or reasons to refuse), date and signature:',
  'startNotices.noPhotos':
    'starts {start}; no photos of the street and the neighbours from before the work yet.',
  'startNotices.accessToSend':
    'starts {start}; a notice for access over a neighbour’s land is not recorded as sent.',
  'choices.letters.title': 'Traffic fines of company vehicles',
  'choices.letters.question':
    'Does the company record letters about its vehicles’ traffic fines in Flie, to answer in time?',
  'choices.letters.off': 'No: we follow these letters elsewhere',
  'choices.letters.on': 'Yes: administrators record each letter and see the last day to answer',
  'choices.letters.note':
    'A letter that names a worker is about an alleged offence, which privacy law protects more strictly. Only administrators see it, each reading is logged, and Flie never asks what the offence was, the speed, the place or the amount. Keep a list of who has access and have them promise secrecy: the page prints one. Switching it off hides the letters and deletes nothing.',
  'choices.letters.vehicleLetterDays': 'Days a worker’s name stays after the answer',
  'choices.letters.vehicleLetterDaysHint':
    'From 30 to 365. After that Flie removes the name for good, also while this is off. A contested letter keeps it until you close the letter.',
  'choices.letters.vehicleLetterYears': 'Years to keep a letter after the facts',
  'choices.letters.vehicleLetterYearsHint':
    'From 1 to 3. After that the letter is deleted, whatever its state.',
  'choices.letters.law':
    'A company must name the driver, or the person responsible for the vehicle, within 15 days (Road Traffic Act, art. 67ter). Data on offences may be kept to manage the company’s own disputes, with a list of who has access (GDPR, art. 10; Act of 30 July 2018, art. 10). That this covers these letters is our reading. No text read gives a number of days or years.',
  'choices.letters.who': 'Your data protection adviser, for the ground and the periods.',
  'choices.letters.link': 'Open the letters',
  'vehicleLetters.title': 'Traffic fines and parking letters',
  'vehicleLetters.hint':
    'Which vehicle a letter is about, who had it that day, and the last day to answer. You find out who drove, and you answer; Flie sends nothing.',
  'vehicleLetters.off': 'The company does not record these letters in Flie.',
  'vehicleLetters.never':
    'Do not type the offence, the speed, the place or the amount, also not in the reference. Paying does not replace naming the driver.',
  'vehicleLetters.add': 'New letter',
  'vehicleLetters.change': 'Change the letter',
  'vehicleLetters.vehicle': 'Vehicle',
  'vehicleLetters.choose': 'Choose…',
  'vehicleLetters.factsOn': 'Day of the facts',
  'vehicleLetters.factsAt': 'Time of the facts',
  'vehicleLetters.sender': 'Kind of letter',
  'vehicleLetters.sender.federal': 'Federal traffic fine',
  'vehicleLetters.sender.wallonia': 'Walloon administrative fine',
  'vehicleLetters.sender.flemish-zone': 'Flemish low-emission zone',
  'vehicleLetters.sender.brussels-zone': 'Brussels low-emission zone',
  'vehicleLetters.sender.flemish-municipal': 'Speeding fine from a Flemish municipality',
  'vehicleLetters.sender.municipal-parking': 'Municipal fine for parking',
  'vehicleLetters.sender.parking-charge': 'Parking charge',
  'vehicleLetters.sender.other': 'Something else',
  'vehicleLetters.holder': 'Plate registered to',
  'vehicleLetters.holder.company': 'The company',
  'vehicleLetters.holder.lessor': 'A leasing company',
  'vehicleLetters.holder.own-name': 'The owner in person (sole trader)',
  'vehicleLetters.sentOn': 'Letter sent on',
  'vehicleLetters.receivedOn': 'Letter received on',
  'vehicleLetters.notifiedOn': 'Notified on, as the letter says',
  'vehicleLetters.reference': 'Reference of the letter',
  'vehicleLetters.worker': 'Person you confirmed (optional)',
  'vehicleLetters.workerHint':
    'The driver, or the person responsible for the vehicle. Ask first: having the vehicle is not the same as driving it.',
  'vehicleLetters.nobody': 'Nobody yet',
  'vehicleLetters.outcome': 'What you did',
  'vehicleLetters.outcome.open': 'Not answered yet',
  'vehicleLetters.outcome.driver-named': 'Driver named',
  'vehicleLetters.outcome.responsible-named': 'Responsible person named',
  'vehicleLetters.outcome.passed-on': 'Passed on or settled',
  'vehicleLetters.outcome.contested': 'Contested',
  'vehicleLetters.answeredOn': 'Answered on',
  'vehicleLetters.closedOn': 'Dispute closed on',
  'vehicleLetters.save': 'Save the letter',
  'vehicleLetters.saved': 'Saved.',
  'vehicleLetters.removed': 'Removed.',
  'vehicleLetters.list': 'Letters',
  'vehicleLetters.kept':
    'A worker’s name goes {days} days after the answer; the letter goes {years} year(s) after the facts.',
  'vehicleLetters.none': 'No letters.',
  'vehicleLetters.edit': 'Change',
  'vehicleLetters.remove': 'Remove',
  'vehicleLetters.confirmRemove': 'Remove the letter about {name}?',
  'vehicleLetters.assignedTo': 'Assigned that day to: {names}',
  'vehicleLetters.tripBy': 'Trip recorded that day by: {names}',
  'vehicleLetters.nobodyRecorded': 'Nobody recorded for this vehicle that day.',
  'vehicleLetters.confirmed': 'You confirmed: {name}',
  'vehicleLetters.nameUntil': 'The name stays until {date}.',
  'vehicleLetters.linkEnded': 'Names are no longer kept with this letter.',
  'vehicleLetters.answerBy': 'Answer by {date}',
  'vehicleLetters.passed': 'The last day was {date}. Answer now.',
  'vehicleLetters.noDate': 'No last day known',
  'vehicleLetters.payBy': 'The fine must be paid by {date}, also when you object.',
  'vehicleLetters.why.federal':
    'Name the driver, or the person responsible for the vehicle, within 15 days counted from the day the letter was sent (Road Traffic Act, art. 67ter). The text does not say whether that day itself counts, so answer a day earlier to be safe. Not answering can cost a company €1,600 to €32,000 (art. 29ter).',
  'vehicleLetters.why.wallonia':
    'Name the driver, or the person responsible for the vehicle, within 15 days of receiving the letter (Walloon decree of 4 April 2019, art. 38).',
  'vehicleLetters.why.flemish-zone':
    'Pay or send a written defence within 30 days of the notification; a company names the driver (Flemish decree of 27 November 2015, arts. 8/1 and 10). Send the defence by registered letter or hand it over against a receipt: an ordinary letter is not enough (art. 10, § 3).',
  'vehicleLetters.why.brussels-zone':
    'Object in writing, with reasons, within 30 days from the seventh day after sending (Brussels Code of 2 May 2013, art. 3.2.23). Flie counts the seventh day itself, which is the safe reading. A company that contests must name the driver, or the person responsible for the vehicle if it does not know (art. 3.2.18, § 3). An unpaid fine rises by 20% plus interest, and the plate holder then stays liable too (arts. 3.2.18 and 3.2.22).',
  'vehicleLetters.why.flemish-municipal':
    'Pay or send a written defence within 30 days of the notification (Road Traffic Act, art. 29quater).',
  'vehicleLetters.why.flemish-municipal-company':
    'A company gets the question who drove: name the driver, or the person responsible for the vehicle, within 15 days counted from the day the letter was sent (Road Traffic Act, art. 67ter). Answer a day earlier to be safe. The fine itself goes to that person, who has 30 days from the notification (art. 29quater).',
  'vehicleLetters.why.municipal-parking':
    'Pay or send a written defence within 30 days of the notification. We read this in a judgment and in one municipality’s rules, not in the Act of 24 June 2013 itself. Follow the letter if it says otherwise.',
  'vehicleLetters.why.parking-charge':
    'A municipality or its parking company sets this period. Follow the day on the letter.',
  'vehicleLetters.why.other': 'Follow the day on the letter.',
  'vehicleLetters.why.own-name':
    'The plate is in a person’s own name, so another rule applies than for a company. Answer at once; we show no last day.',
  'vehicleLetters.missing.sentOn': 'Fill in the day the letter was sent to see the last day.',
  'vehicleLetters.missing.receivedOn':
    'Fill in the day you received the letter to see the last day.',
  'vehicleLetters.missing.notifiedOn': 'Fill in the day of the notification to see the last day.',
  'vehicleLetters.lessor':
    'The leasing company gets the first letter. For a letter it passed on, use the day the original was sent.',
  'vehicleLetters.usualDriver':
    'If a usual driver is registered for the vehicle in the Crossroads Bank for Vehicles, that person answers instead (Road Traffic Act, art. 67ter).',
  'vehicleLetters.zoneLink': 'Vehicle facts and day passes for low-emission zones',
  'vehicleLetters.justonweb':
    'Naming the driver online: go to justonweb.be/fines, sign in for the company with eID or itsme, enter the reference of the letter and name the driver. Do it for every fine, also a paid one. The driver then gets a separate letter.',
  'vehicleLetters.payingForWorker':
    'If the company pays a worker’s fine, a contribution to social security can be due. Ask your social secretariat.',
  'vehicleLetters.draft': 'Draft answer',
  'vehicleLetters.draftAs': 'You name',
  'vehicleLetters.draftDriver': 'the driver',
  'vehicleLetters.draftResponsible': 'the person responsible for the vehicle',
  'vehicleLetters.print': 'Print',
  'vehicleLetters.doc.to': 'To: …………………………………………',
  'vehicleLetters.doc.reference': 'Your letter: {reference}',
  'vehicleLetters.doc.vehicle': 'Vehicle: {vehicle}',
  'vehicleLetters.doc.when': 'Day and time in your letter: {when}',
  'vehicleLetters.doc.driver':
    'In answer to your request we name the person who drove the vehicle at that moment:',
  'vehicleLetters.doc.responsible':
    'We do not know who drove the vehicle at that moment. We name the person responsible for the vehicle:',
  'vehicleLetters.doc.name': 'Name: {name}',
  'vehicleLetters.doc.identity': 'Address and date of birth: …………………………………………',
  'vehicleLetters.doc.sign': 'Date, name and signature for the company:',
  'vehicleLetters.access': 'Who has access to these letters',
  'vehicleLetters.accessPaper': 'Paper to print and sign',
  'vehicleLetters.accessText':
    'Administrators of {company} in Flie on {date}. They use these letters only to answer the authority and to manage the company’s own disputes, and keep them secret (Act of 30 July 2018, art. 10, § 2).',
  'vehicleLetters.accessSign': '{name}, administrator, signature:',
  'vehicleLetters.error.switched-off': 'The company switched this off.',
  'vehicleLetters.error.stale-version':
    'Somebody or the nightly clean-up changed this letter. It is loaded again.',
  'vehicleLetters.error.too-many-records': 'The maximum number of letters is reached.',
  'vehicleLetters.error.not-after-today': 'A day cannot be in the future.',
  'vehicleLetters.error.before-facts': 'A day cannot be before the facts.',
  'vehicleLetters.error.before-sent':
    'The letter was received before it was sent. Check both days.',
  'vehicleLetters.error.before-answer': 'The dispute closed before the answer. Check both days.',
  'vehicleLetters.error.past-period':
    'These facts are older than the years the company keeps letters.',
  'vehicleLetters.error.link-ended':
    'Names are no longer kept with this letter. Leave the person empty.',
  'vehicleLetters.reminder': 'Letters about vehicle fines to answer:',
  'vehicleLetters.reminderAnswer': '{vehicle}: answer by {date}',
  'vehicleLetters.reminderPassed': '{vehicle}: the last day was {date}',
  'vehicleLetters.reminderNoDate': '{vehicle}: no last day known, check the letter',
  'vehicleLetters.reminderPay': '{vehicle}: pay by {date}',
  'publicContract.title': 'Public works contract',
  'publicContract.intro':
    'For a contract with a public authority: Flie works out the payment and acceptance periods from the days you record. It files no claim, computes no interest and says nothing about other contracts.',
  'publicContract.mark': 'This is a public works contract',
  'publicContract.unmark': 'Not a public contract',
  'publicContract.unmarked': 'This project is no longer marked as a public contract.',
  'publicContract.terms': 'Contract terms',
  'publicContract.changeTerms': 'Change the terms',
  'publicContract.claim': 'Claim',
  'publicContract.claimName': 'Claim {label}',
  'publicContract.addClaim': 'Add a claim',
  'publicContract.noClaims': 'No claims recorded yet.',
  'publicContract.change': 'Change',
  'publicContract.changeOne': 'Change {name}',
  'publicContract.remove': 'Remove',
  'publicContract.removeOne': 'Remove {name}',
  'publicContract.removed': '{name} removed.',
  'publicContract.saved': 'Saved.',
  'publicContract.badValue': 'Check the amounts, the percentage and the numbers.',
  'publicContract.badOrder':
    'A day comes too early: nothing on a claim can be before the authority received it, and the final acceptance cannot be before the provisional one.',
  'publicContract.late': 'Late',
  'publicEvents.title': 'Events, deadlines and letters',
  'publicEvents.intro':
    'Record what costs time or money, or what the authority holds against you. Flie shows until when to report it and drafts the letter. You check and send it yourself. Don’t name people.',
  'publicEvents.none': 'Nothing recorded.',
  'publicEvents.exemptBuyer':
    'For this buyer the royal decree of 14 January 2013 does not apply by itself (art. 6, § 1, 7°): the periods below hold only if your contract documents say so.',
  'publicEvents.belowDecree':
    'The estimated value is below €30,000. The royal decree of 14 January 2013 then does not apply by itself: the periods below hold only if your contract documents say so.',
  'publicEvents.add': 'Record an event',
  'publicEvents.kind': 'What happened',
  'publicEvents.kind.circumstance': 'Unforeseen circumstance',
  'publicEvents.kind.authority': 'Delay or fault of the authority',
  'publicEvents.kind.oral-order': 'Oral order to change the work',
  'publicEvents.kind.failure-record': 'Record of failure received',
  'publicEvents.kind.diary-entry': 'Entry in the works diary you dispute',
  'publicEvents.day.circumstance': 'Day it happened, or you could have known',
  'publicEvents.day.authority': 'Day it happened, or you could have known',
  'publicEvents.day.oral-order': 'Day of the order',
  'publicEvents.day.failure-record': 'Day the authority sent the record',
  'publicEvents.day.diary-entry': 'Day of the entry',
  'publicEvents.time': 'Time of the order (optional)',
  'publicEvents.description': 'What happened, or your answer',
  'publicEvents.effect': 'Effect on time and cost, in brief (optional)',
  'publicEvents.answerBy': 'Last day to answer, if the authority set a shorter one (optional)',
  'publicEvents.sentOn': 'Day you sent the letter (optional)',
  'publicEvents.figuresSentOn': 'Day you sent the figures (optional)',
  'publicEvents.by.circumstance':
    'Report it in writing by {day}, with its effect on time and cost. After that the claim lapses.',
  'publicEvents.by.authority':
    'Report it in writing by {day}, with its effect on time and cost. After that the claim lapses.',
  'publicEvents.by.oral-order':
    'Confirm the order to the leading official, by registered post or an electronic sending that proves the day, by {day} at the latest.',
  'publicEvents.by.failure-record':
    'Send your answer by {day}. After that, silence counts as acknowledging the facts.',
  'publicEvents.by.diary-entry':
    'Send your remarks by {day}. After that you are taken to agree with the entry.',
  'publicEvents.byTime':
    'Confirm the order to the leading official, by registered post or an electronic sending that proves the day, by {day} at {time} (48 hours).',
  'publicEvents.noTime':
    'The time of the order is not recorded, so Flie counts from the start of that day.',
  'publicEvents.newPrices':
    'Do you want other unit prices because the quantities change a lot (art. 80, § 2)? Say so in the same way by {day}, 30 days after the order.',
  'publicEvents.orderEffect':
    'Report the effect on time and cost as soon as you know it or should know it (art. 38/15).',
  'publicEvents.runsOn':
    'That day is not a working day. Under the counting rules the period runs on to {day}, but do not wait for it.',
  'publicEvents.sent': 'Sent on {day}.',
  'publicEvents.sentLate': 'Sent on {day}, after that period.',
  'publicEvents.refute':
    'The authority can refute the order within three working days after it receives your letter: until {day} if that was on {sent}, later if it arrived later. Without a refutation your letter counts as a written order (art. 80, § 1).',
  'publicEvents.passed': 'Period over',
  'publicEvents.figures.acceptance':
    'Send the figures for compensation by {day}: 90 days after you were notified of the provisional acceptance. Flie counts from the acceptance day you recorded.',
  'publicEvents.figures.warranty':
    'Send the figures for compensation by {day}: 90 days after the warranty ends, because it happened during the warranty.',
  'publicEvents.figuresLater':
    'Send the figures for compensation within 90 days after you are notified of the provisional acceptance.',
  'publicEvents.figuresTime':
    'To ask for more time or to end the contract, send the figures before the contract’s own term ends. Flie does not know that term.',
  'publicEvents.figuresSent': 'Figures sent on {day}.',
  'publicEvents.letter': 'Draft letter',
  'publicEvents.letterHint':
    'A draft. Complete it, have it checked if much is at stake, and send it yourself by registered post or an electronic sending that proves the day.',
  'publicEvents.removed': 'The event is removed.',
  'publicEvents.badOrder': 'A day lies before the day it happened.',
  'publicEvents.keepsMarking': 'Remove the claims, the events and the advance first.',
  'publicEvents.fromSite': 'Recorded on site: {site}',
  'publicEvents.site.title': 'Record what may cost time or money',
  'publicEvents.site.hint':
    'For this public works contract. Record it the same day: the office must write to the authority in time. Flie sends nothing.',
  'publicEvents.site.description': 'What happened',
  'publicEvents.site.noNames': 'Do not name people. The office can read and correct this.',
  'publicEvents.site.noContract':
    'This site has no public works contract in Flie. The office marks the project.',
  'publicEvents.source':
    'Royal decree of 14 January 2013, arts. 38/9 to 38/16, 44, 80 and 83; no specialist has checked this. A period that ends on a Saturday, Sunday or public holiday runs on to the next working day, except the 48 hours (art. 4 and European Regulation 1182/71). Have this checked for a period after which a right lapses. For your own periods Flie shows the earliest day: do not wait longer. Contract documents cannot change the 30 and 90 days if the decree covers the contract in full. For the other periods, check your contract documents. Below an estimate of €30,000 the decree does not apply, unless your contract documents make it apply (arts. 5 and 6).',
  'wageNotices.title': 'Notices about unpaid wages',
  'wageNotices.intro':
    'For a written notice from the social inspection that a company working for yours, directly or further down, seriously fails to pay its workers’ wages. Keep the notice itself elsewhere: Flie stores no names or wages from it.',
  'wageNotices.add': 'Record a notice',
  'wageNotices.none': 'No notice recorded.',
  'wageNotices.field.companyName': 'Company named in the notice',
  'wageNotices.field.companyNumber': 'Company number (optional)',
  'wageNotices.field.receivedOn': 'Day you received the notice',
  'wageNotices.field.liabilityFrom': 'Start of joint liability, as the notice says (optional)',
  'wageNotices.field.liabilityUntil': 'End of joint liability, as the notice says (optional)',
  'wageNotices.field.reference': 'Reference of the notice (optional)',
  'wageNotices.field.postedOn': 'Day you put up a copy (optional)',
  'wageNotices.received': 'Received on {day}.',
  'wageNotices.receivedReference': 'Received on {day}, reference {reference}.',
  'wageNotices.from': 'The notice says joint liability starts on {day}.',
  'wageNotices.starts':
    'If it works for you further down the chain, joint liability starts after 14 working days: on {earliest} if Saturday counts, on {latest} if it doesn’t. The law read does not say which, so use the first.',
  'wageNotices.longest':
    'It lasts one year at most, so until {day} at the latest. The notice names the exact period.',
  'wageNotices.directRule':
    'If your company hired this company itself, another rule applies. Without a statement on wages due signed by both, you can already be liable for the wages for your works. With one, you can be liable for work from 14 working days after you knew of the unpaid wages; the notice proves that you know. This rule names no limit of one year.',
  'wageNotices.until': 'The notice says it ends on {day}.',
  'wageNotices.adviserBefore':
    'Talk to your adviser before {day}, and before you pay, hold back money or end a contract.',
  'wageNotices.adviserNow':
    'That day has come. Talk to your adviser before you pay, hold back money or end a contract.',
  'wageNotices.adviserDirect':
    'Talk to your adviser now, before you pay, hold back money or end a contract.',
  'wageNotices.demand':
    'If a worker or the inspection asks you for payment by registered letter, act at once: interest runs from the fifth working day after it was sent.',
  'wageNotices.toPost': 'Put up a copy of the notice where the works are done.',
  'wageNotices.posted': 'Copy put up on {day}.',
  'wageNotices.projects': 'Projects where it is recorded',
  'wageNotices.noProjects':
    'In no active project’s chain of companies. Check who works on your sites.',
  'wageNotices.direct':
    'hired by your company: another rule applies, see the statement on wages due in the project’s chain',
  'wageNotices.hours': 'Hours on your sites',
  'wageNotices.hoursHint':
    'If a worker asks you to pay, proving the hours worked for you can limit what you owe. This is the time recorded in Flie, approved or not.',
  'wageNotices.month': 'Month',
  'wageNotices.chooseMonth': 'Choose a month',
  'wageNotices.noHours': 'No time recorded in that month.',
  'wageNotices.noSite': 'no site',
  'wageNotices.noEmployer':
    'Flie holds no time of this company’s workers: it matches no single employer in the dossier.',
  'wageNotices.removed': 'The notice is removed.',
  'wageNotices.badOrder': 'A day lies before the day that should come first.',
  'wageNotices.named':
    'Does a notice name your own company? Then put up a copy at every place where your workers work.',
  'wageNotices.source':
    'Wage Protection Act of 12 April 1965, arts. 35/1 to 35/6/4; Social Penal Code, arts. 49/1 and 49/3. No specialist has checked this. Flie does not decide whether your company is liable, pays nothing and ends no contract.',
  'publicContract.source':
    'Royal decree of 14 January 2013, arts. 25 to 33, 69, 92, 93 and 95, as in force since 1 January 2025; no specialist has checked this. A period that ends on a Saturday, Sunday or public holiday runs on to the next working day (art. 4 and European Regulation 1182/71). For your own periods Flie shows the earliest day: do not wait longer. An older contract can follow earlier rules, and your contract documents can set other terms.',
  'publicContract.noGuarantee': 'No guarantee recorded.',
  'publicContract.belowDecree':
    'The estimated value is below €30,000. The royal decree of 14 January 2013 then does not apply by itself, only what your contract documents say. Without an agreement the authority pays within 30 days of receiving the invoice; after that interest and €40 are due (Act of 2 August 2002, arts. 4 to 6).',
  'publicContract.estimateMissing':
    'Fill in the estimated value: below €30,000 the royal decree of 14 January 2013 does not apply by itself (art. 5).',
  'publicContract.guaranteeNoValue':
    'Guarantee of {percentage}. Fill in the contract value under the project’s scope to see the amounts.',
  'publicContract.guaranteeOf': 'Guarantee of {percentage} of the contract value: {amount}.',
  'publicContract.guaranteeBelow':
    'Below an award amount of €50,000 the authority may not ask for a guarantee.',
  'publicContract.guaranteePost':
    'Post the guarantee within 30 days after the contract is concluded, unless the contract documents give more time. Your company’s annual closing does not count (art. 27). If you do not, not even within 15 days of a notice of default, the authority can withhold the sum with a penalty of 2% of the contract amount, or take a stricter measure (art. 29).',
  'publicContract.dueFirst':
    'Guarantee to be returned after the provisional acceptance: {first}; after the final acceptance: {second}. Less what you may owe the authority.',
  'publicContract.dueAll':
    'Guarantee to be returned in full: {amount}, less what you may owe the authority.',
  'publicContract.releaseBy':
    'The authority releases the part of the guarantee that is due after this acceptance by {day}, also if you do not ask. After that you are entitled to interest or to the cost of the guarantee (art. 33). If you paid in cash, ask for it anyway: that request counts as your claim for the interest.',
  'publicContract.askAcceptance':
    'Finished before or after the set day? Tell the leading official by registered post, or by an electronic sending that proves the day, and ask for the provisional acceptance at the same time. The 15 days then run from its receipt (art. 92, § 2).',
  'publicContract.provisionalBy':
    'Record of provisional acceptance, or of its refusal, due by {day}, once the test results are known.',
  'publicContract.provisional': 'Provisional acceptance on {day}.',
  'publicContract.warrantyEnds':
    'Warranty ends on {day}. The record of final acceptance, or of its refusal, is made between {from} and that day.',
  'publicContract.final': 'Final acceptance on {day}.',
  'publicContract.eInvoice.expected':
    'An electronic invoice in the European standard (EN 16931) is expected, with the contract reference.',
  'publicContract.eInvoice.check': 'Electronic invoice: check the contract documents.',
  'publicContract.eInvoice.unknown':
    'Fill in the estimated value and the day of tender or order to see whether an electronic invoice is expected.',
  'publicContract.received': 'Received by the authority on {day}.',
  'publicContract.waitingRecord': 'The authority’s record has not arrived yet.',
  'publicContract.invoiceDue': 'Send the invoice by {day}: five days after the authority’s record.',
  'publicContract.invoiced': 'Invoice sent on {day}.',
  'publicContract.invoiceLate':
    'Invoice late by (days): {count}. Those days are added to the payment period.',
  'publicContract.payBy': 'Payment due by {day}.',
  'publicContract.payBySuspended':
    'Payment due by {day}, and a day later for each day the invoice is still missing.',
  'publicContract.paid': 'Paid on {day}.',
  'publicContract.lateBy':
    'Late by (days): {count}. If you met your own obligations, interest and €40 are due without a reminder (art. 69, §§ 1 and 2).',
  'publicContract.lateCount': 'Late by (days): {count}.',
  'publicContract.processing.30': '30 days',
  'publicContract.processing.60':
    '60 days, for health care or when the contract documents set it with reasons',
  'publicContract.careTerm':
    'If your contract documents set a separate period to check a claim, at most 30 days, fill it in. The 60 days to pay then begin after the check. Only an authority recognised for health care can do this, for that activity (art. 9, § 3/1).',
  'publicContract.careTermSet':
    'The authority has its own period to check a claim, in days: {count}. Then it has 60 days to pay. If the check takes longer, the payment period becomes as many days shorter (art. 9, § 3/1).',
  'publicContract.checkBy':
    'The authority checks the claim by {day}; then its 60 days to pay begin.',
  'publicContract.badCheck':
    'A separate checking period only goes with a payment period of 60 days.',
  'publicContract.field.buyer': 'Kind of buyer',
  'publicContract.buyer.unknown': 'Not recorded',
  'publicContract.buyer.authority': 'Public authority, such as a municipality or the State',
  'publicContract.buyer.undertaking':
    'Public undertaking in water, energy, transport or postal services',
  'publicContract.buyer.exempt':
    'Company with special or exclusive rights in those sectors, or a public undertaking outside its public service',
  'publicContract.buyerMissing':
    'Choose the kind of buyer: for some buyers in water, energy, transport and postal services, part of the royal decree of 14 January 2013 does not apply (art. 6).',
  'publicContract.undertaking':
    'For a public undertaking in water, energy, transport or postal services, the rules of the royal decree of 14 January 2013 on claims, payment and interest do not apply (art. 6, § 4). The payment days below count only if your contract documents set them. Without an agreement, payment is due within 30 days of receiving the invoice; after that interest and €40 are due (Act of 2 August 2002, arts. 4 to 6).',
  'publicContract.exemptBuyer':
    'For this buyer the royal decree of 14 January 2013 does not apply by itself, except for some rules on changes, subcontractors and ending the contract (art. 6, § 1, 7°, and § 2). The periods below count only if your contract documents set them. Without an agreement, payment is due within 30 days of receiving the invoice; after that interest and €40 are due (Act of 2 August 2002, arts. 4 to 6).',
  'publicContract.siteUndertaking':
    'For this buyer the payment days here count only if the contract documents set them; ask the office.',
  'publicContract.siteNoDecree':
    'The royal decree of 14 January 2013 does not apply to this contract by itself. The periods here count only if the contract documents set them; ask the office.',
  'publicContract.postBy':
    'Post the guarantee by {day}, thirty days after the contract was concluded.',
  'publicContract.postPassed':
    'The thirty days to post the guarantee ended on {day}. If you posted it, fill in that day. If not, do it now.',
  'publicContract.guaranteePosted': 'Guarantee posted on {day}.',
  'publicContract.field.verificationDays':
    'Separate period to check a claim, in days (health care only, at most 30, optional)',
  'publicContract.field.concludedOn': 'Contract concluded on (optional)',
  'publicContract.field.guaranteePostedOn': 'Guarantee posted on (optional)',
  'publicContract.field.label': 'Number or name of the claim',
  'publicContract.field.amount': 'Amount without VAT (€)',
  'publicContract.field.receivedOn': 'Received by the authority, with the detailed statement',
  'publicContract.field.recordOn': 'Authority’s record received (optional)',
  'publicContract.field.invoiceOn': 'Invoice sent (optional)',
  'publicContract.field.suspendedDays': 'Other suspended days',
  'publicContract.field.paidOn': 'Paid (optional)',
  'publicContract.field.authority': 'Contracting authority',
  'publicContract.field.reference': 'Contract reference (optional)',
  'publicContract.field.guarantee': 'Guarantee (%)',
  'publicContract.field.warrantyMonths': 'Warranty in months, 0 for a single acceptance',
  'publicContract.field.processingDays': 'Payment period',
  'publicContract.field.estimatedValue': 'Estimated contract value without VAT (€, optional)',
  'publicContract.field.orderedOn': 'Tendered or ordered on (optional)',
  'publicContract.field.completedOn':
    'Works completed, or request for acceptance received (optional)',
  'publicContract.field.provisionalOn': 'Provisional acceptance (optional)',
  'publicContract.field.finalOn': 'Final acceptance (optional)',
  'recognitions.title': 'Contractor recognitions',
  'recognitions.linkHint':
    'Your categories and classes, compared with what a public works contract needs.',
  'recognitions.intro':
    'Type them from your certificate. Flie does not look them up in the official list and does not decide which category works belong to.',
  'recognitions.list': 'Recorded recognitions',
  'recognitions.none': 'No recognition recorded.',
  'recognitions.one': '{category}, class {class}',
  'recognitions.provisional': 'Provisional',
  'recognitions.validUntil': 'Valid until {date}',
  'recognitions.ended': 'Ended on {date}',
  'recognitions.renewBy': 'Ask for the extension by {date}, three months before it ends.',
  'recognitions.open': 'Open contractor recognitions',
  'recognitions.remove': 'Remove',
  'recognitions.removeOne': 'Remove {name}',
  'recognitions.removed': '{name} removed.',
  'recognitions.add': 'Record a recognition',
  'recognitions.category': 'Category or subcategory',
  'recognitions.class': 'Class',
  'recognitions.number': 'Register number (optional)',
  'recognitions.until': 'Last day (required if provisional)',
  'recognitions.isProvisional': 'This is a provisional recognition',
  'recognitions.record': 'Record',
  'recognitions.recorded': '{name} recorded.',
  'recognitions.taken': 'This category is already recorded. Remove it first to change it.',
  'recognitions.untilNeeded': 'Fill in the last day of a provisional recognition.',
  'recognitions.law':
    'Act of 20 March 1991, art. 10; royal decree of 26 September 1991, arts. 3, 4, 5 and 14. No specialist has checked this.',
  'publicChain.title': 'Recognition and subcontractors',
  'publicChain.own': 'Your recognitions',
  'publicChain.share':
    'A subcontractor must meet the recognition rules for its own share. Flie does not know the category of that share.',
  'publicChain.print': 'Print the list of subcontractors',
  'publicChain.noSubcontractors': 'No subcontractors in this project’s chain of companies.',
  'publicChain.source':
    'Act of 20 March 1991, art. 3; royal decree of 26 September 1991, arts. 2 to 5; royal decree of 14 January 2013, arts. 12/1, 12/3 and 78/1. The limit on levels is for contracts in a fraud-sensitive sector placed by a contracting authority. Suppliers without installation, inspection bodies and temporary work agencies do not count as subcontractors there. Flie looks at the recognitions valid today; what counts is the day the contract is concluded. A temporary partnership has a rule of its own (Act, art. 11). No specialist has checked this.',
  'publicChain.together':
    'Works at the same time: class {held} allows {max} without VAT. The recorded contract values of your active projects add up to {total} ({count} counted).',
  'publicChain.together.withoutValue': 'Active projects without a recorded value: {count}.',
  'publicChain.together.shared':
    'Counted only for your own share in a temporary partnership: {count}.',
  'publicChain.together.over': 'That is above the limit.',
  'publicChain.partner': 'Working together with another contractor',
  'publicChain.partner.same':
    'With one more contractor who is also recognised in {category}, class {held}, your temporary partnership counts as class {needed}.',
  'publicChain.partner.higher':
    'A temporary partnership may do these works when one of its partners is recognised in {category}, class {needed} or higher.',
  'publicChain.partner.how':
    'Every partner must also meet the general conditions: based in the European Union, registered, not bankrupt, in liquidation or in judicial reorganisation, no serious convictions, and social and tax debts in order. No partner’s recognition may be suspended or withdrawn. Tender together, and check the rules in the contract documents. An AI reading of the Act of 20 March 1991, arts. 4 and 11; no lawyer checked it.',
  'recognitionNeeds.title': 'What class {class} asks in {category}',
  'recognitionNeeds.equity':
    'Own equity of at least {amount}: for a company, the equity on its balance sheet less what its partners, shareholders or directors owe it.',
  'recognitionNeeds.turnover':
    'A turnover from works of {amount} in total, over three of the last eight years.',
  'recognitionNeeds.references':
    'Works in {category} from the last eight years, without VAT: 2 of {two}, 3 of {three}, 4 of {four} or 5 of {five}.',
  'recognitionNeeds.staff':
    'Workers: {workers} on average, and managerial staff: {managers}, over three half-years you choose from the last five years. Recognised apprentices, self-employed helpers and working partners count as workers.',
  'recognitionNeeds.lower':
    'For {category}, turnover, works and staff may be 30% lower. The amounts above don’t take that into account.',
  'recognitionNeeds.lowerEquity': 'For D23, own equity may also be 50% lower.',
  'recognitionNeeds.general':
    'You must also meet the general conditions, such as being registered, not being bankrupt, having no serious convictions, and having social and tax debts in order.',
  'recognitionNeeds.lowest':
    'The lowest class asks only the general conditions, such as being registered, not being bankrupt, having no serious convictions, and having social and tax debts in order.',
  'recognitionNeeds.prove':
    'Without this recognition, you can also give the authority proof that you meet these conditions. The contract can then be concluded only after the regional government has decided that you do, at the authority’s request and on the advice of the recognition commission. Being on the official list of another EU country can count too, if it is equivalent.',
  'recognitionNeeds.source':
    'An AI reading of the Act of 20 March 1991, arts. 3 to 6 and 8, and the royal decree of 26 September 1991, arts. 10 to 12; no lawyer checked it. Flie doesn’t know your figures and doesn’t compare them.',
  'publicChain.exemption': 'Asking for an exemption',
  'publicChain.exemption.class':
    'Without the class needed, an exemption is possible only in three cases: there is too little competition (always so when fewer than six companies have the recognition needed), protected heritage has to be kept or restored by a craft business, or no contractor with the right recognition made a regular tender because of unacceptable prices or breaches of the rules on normal competition.',
  'publicChain.exemption.total':
    'Going above the limit for works at the same time, an exemption is possible when it is this contract that takes you over it.',
  'publicChain.exemption.how':
    'Add the request to your tender; you can’t ask for it later. The authority passes it on to the recognition commission, which gives advice. A minister or government then decides, or the provincial governor for works of a province, municipality, polder or similar body that get less than 25% in subsidies. An AI reading of the Act of 20 March 1991, art. 21, and the royal decree of 26 September 1991, art. 17; no lawyer checked it.',
  'publicChain.together.note':
    'The limit covers all your works in progress when the contract is awarded, public and private, also abroad. Flie doesn’t know how far each project is, so this is a rough sum. Of works in a temporary partnership, only your own share counts: record it with the contract terms (royal decree of 26 September 1991, art. 3, § 3).',
  'publicChain.tooDeep':
    'Deeper than {max} levels. One more level is possible with the authority’s prior written consent, or after unforeseeable circumstances reported to it in writing within thirty days.',
  'publicChain.siteTitle': 'Subcontractors on this contract',
  'publicChain.siteHint':
    'From the project’s chain of companies and their dossiers. Tell the office if another company is working here.',
  'publicChain.siteLevelUnknown': 'level not recorded',
  'publicChain.site.recorded': 'recognition recorded',
  'publicChain.site.ended': 'recorded recognition ended',
  'publicChain.site.not-recorded': 'recognition not recorded',
  'publicChain.levelOf': 'level {level}',
  'publicChain.levelUnknown': 'level not known: record who hired this company',
  'publicChain.notRecorded': 'recognition not recorded',
  'publicChain.recorded': 'recognition recorded: {label}',
  'publicChain.endedOne': 'recognition ended on {date}: {label}',
  'publicChain.unnamed': 'without a category',
  'publicChain.listTitle': 'List of subcontractors',
  'publicChain.name': 'Company',
  'publicChain.level': 'Level',
  'publicChain.hiredBy': 'Hired by',
  'publicChain.contact': 'Contact details',
  'publicChain.representatives': 'Legal representatives',
  'publicChain.listDate':
    'Drawn up on {date}. The authority receives this list at the latest when execution starts (royal decree of 14 January 2013, art. 12/1).',
  'publicChain.class.no-category':
    'Choose the category from the contract documents to see the class it needs.',
  'publicChain.class.no-value':
    'Fill in the contract value under the project’s scope to see the class it needs.',
  'publicChain.class.older':
    'Flie only knows the class amounts from 1 June 2024. Check the class for this older contract yourself.',
  'publicChain.class.below':
    'No recognition needed in {category} up to an estimated value of {amount}. Some conditions still apply when the contract is concluded, such as no exclusion and no unpaid social or tax debts (Act of 20 March 1991, art. 3).',
  'publicChain.class.covered':
    'Class {needed} or higher needed in {category} for {amount}; recorded: class {held}.',
  'publicChain.class.not-covered':
    'Class {needed} or higher needed in {category} for {amount}; recorded: class {held}. That is not enough.',
  'publicChain.class.none':
    'Class {needed} or higher needed in {category} for {amount}; no valid recognition recorded for it.',
  'publicContract.field.category': 'Recognition category in the contract documents (optional)',
  'publicContract.field.ownShare':
    'Your share in a temporary partnership (% of the recorded contract value, optional)',
  'publicContract.ownShare':
    'Temporary partnership: your share is {percentage} of the recorded contract value. Only that share counts towards your works at the same time.',
  'publicContract.categoryNone': 'Not recorded',
  'prevention.title': 'Prevention documents',
  'prevention.linkHint':
    'Your global prevention plan, yearly action plan and external prevention service, by reference.',
  'prevention.intro':
    'Record where you keep each document and which period it covers. Flie keeps no copy, writes no plan and does not judge the content.',
  'prevention.kind.global-plan': 'Global prevention plan',
  'prevention.kind.action-plan': 'Yearly action plan',
  'prevention.kind.external-service': 'External prevention service',
  'prevention.state.not-recorded': 'Not recorded',
  'prevention.state.current': 'Current',
  'prevention.state.ends-soon': 'Ends soon',
  'prevention.state.ended': 'Ended',
  'prevention.state.future': 'Not started yet',
  'prevention.draftBy':
    'If you have a Committee for prevention and protection at work, it receives the draft of the next plan by {day}.',
  'prevention.remove': 'Remove',
  'prevention.removeOne': 'Remove {name}, {period}',
  'prevention.removed': '{name} removed.',
  'prevention.add': 'Record a document',
  'prevention.kind': 'Kind',
  'prevention.organisation': 'Name of the service',
  'prevention.startsOn': 'First day',
  'prevention.endsOn': 'Last day',
  'prevention.endsOnOptional': 'Last day (optional)',
  'prevention.reference': 'Reference, such as a file number (optional)',
  'prevention.record': 'Record',
  'prevention.recorded': '{name} recorded.',
  'prevention.period': '{from} to {to}',
  'prevention.from': 'From {from}',
  'prevention.taken':
    'A document of this kind from the same day is already recorded. Remove it first to change it.',
  'prevention.badEnd': 'Fill in a last day that is not before the first day.',
  'prevention.law':
    'Code of well-being at work, arts. I.2-8 (global prevention plan, five years), I.2-9 (yearly action plan), I.2-10 and II.3-2. “Ends soon” starts 90 days before the last day; that is Flie’s choice. No specialist has checked this.',
  'chain.title': 'Chain of companies ({count})',
  'chain.empty': 'No companies recorded yet. Start with the client.',
  'chain.own': 'our company',
  'chain.declaration': 'Declaration of works',
  'chain.reference': 'Declaration reference',
  'chain.declaredOn': 'Declared on',
  'chain.note': 'Why not required (optional)',
  'chain.save': 'Save',
  'chain.cancel': 'Cancel',
  'chain.clause':
    'This written contract lists the instructions one company may give the other’s workers',
  'chain.clauseOn': 'Contract signed on (optional)',
  'chain.clauseReference': 'Contract reference (optional)',
  'chain.clauseNone': 'Instructions clause: not recorded.',
  'chain.clauseRecorded': 'Instructions clause: recorded.',
  'chain.clauseRecordedWith': 'Instructions clause: recorded ({details}).',
  'chain.recordClause': 'Record the instructions clause',
  'chain.recordClauseFor': 'Record the instructions clause for {name}',
  'chain.clauseHint':
    'Giving another employer’s workers instructions is allowed only where a written contract between the two companies lists them expressly and in detail; the duties of well-being at work, such as safety instructions, are excepted (Act of 24 July 1987, art. 31). Tick the clause on a contract your company is party to, and a crew message to that company’s workers no longer shows the note. Flie reads no contract and decides nothing; this has not been checked by a specialist.',
  'chain.clauseCouncil':
    'Your company gives the instructions under this contract, so it tells its works council about the contract without delay. Without a works council, that is the committee for prevention and protection at work, and without one, the members of the union delegation. A works council member who asks gets a copy of the part that lists the instructions; if your company refuses, the law treats the contract as not existing (Act of 24 July 1987, art. 31, § 1). Flie informs nobody and does not record that this was done.',
  'chain.statement.title': 'Statement and documents (Flanders)',
  'chain.statement.none': 'Statement and documents (Flanders): nothing recorded.',
  'chain.statement.statementReceivedOn': 'Statement received',
  'chain.statement.evidenceAskedOn': 'Documents asked for',
  'chain.statement.evidenceCompleteOn': 'Documents complete',
  'chain.statement.evidenceReportedOn': 'Missing documents reported',
  'chain.statement.today': '{step}: today',
  'chain.statement.todayFor': '{step}: today, for {name}',
  'chain.statement.edit': 'Change the days',
  'chain.statement.editFor': 'Change the days for {name}',
  'chain.statement.hint':
    'Flanders: a company that hires a contractor needs its written statement that it employs no illegally staying third-country nationals and will not, and does no self-employed work itself without a right of residence. If that contractor’s works fall under the declaration of works, the company also asks for documents and reports missing ones to the Flemish Social Inspection (Act of 30 April 1999, Flemish art. 12/4, § 1; decree of 7 December 2018, arts. 79/1 to 79/3). Record only the days: Flie keeps no document, name or nationality, reports nothing and does not decide what applies. The Flemish government advises keeping the documents for five years; the Act allows at most ten. Not validated by a specialist.',
  'chainWages.title': 'Statement on wages due: {count} of {total} not recorded',
  'chainWages.intro':
    'For construction works, your company can be called on to pay the wages that a company you hired owes its workers for your works. A written statement that you both signed takes that away. The statement tells the other company where the wages due are published, and the other company confirms that it pays them. If the company you hired hires others in turn, ask your adviser which rule applies to you.',
  'chainWages.none': 'no signed statement recorded.',
  'chainWages.signed': 'signed on {date}.',
  'chainWages.signedKept': 'signed on {date}, kept as {reference}.',
  'chainWages.signedOn': 'Signed by both on',
  'chainWages.reference': 'Where it is kept (optional)',
  'chainWages.record': 'Record the signature',
  'chainWages.recordFor': 'Record the signature of {name}',
  'chainWages.open': 'Statement to sign',
  'chainWages.openFor': 'Statement to sign with {name}',
  'chainWages.limit':
    'The statement does not cover everything. Once your company knows that the wages are not paid in full, it can be called on for work done from 14 working days later. Flie does not decide whether your works fall under this rule, and knows of no unpaid wages.',
  'chainWages.illegal':
    'Everywhere in Belgium, a contractor can also be called on for wages that its direct subcontractor owes, unless that subcontractor confirmed in writing that it employs no illegally staying third-country nationals and will not. That is another statement than this one, and it no longer protects you once you know that it is not true (same Act, arts. 35/9 to 35/11). Ask your adviser how this applies to your chain.',
  'chainWages.source':
    'Act of 12 April 1965 on the protection of wages, arts. 35/6/1 to 35/6/3. Not validated by a specialist.',
  'chainClauses.title':
    'Clauses in subcontractors’ contracts: {count} of {total} contracts with a clause not recorded',
  'chainClauses.intro':
    'The law asks for these clauses in the contract with each subcontractor. Tick what you found in the signed contract. Flie does not read or keep the contract.',
  'chainClauses.none': 'no clause recorded',
  'chainClauses.all': 'all four clauses recorded',
  'chainClauses.some': 'not recorded: {clauses}',
  'chainClauses.record': 'Record clauses',
  'chainClauses.recordFor': 'Record clauses of the contract with {name}',
  'chainClauses.safety-duties':
    'The subcontractor undertakes to keep its safety and health duties on the site',
  'chainClauses.safety-own-measures':
    'If it does not, the other party may take the safety measures at its cost, in the cases the contract names',
  'chainClauses.attendance-duty':
    'Attendance must be registered correctly and sent to the government’s database, with GDPR articles 28 and 32 named, and the hiring company undertakes the same',
  'chainClauses.attendance-means': 'Which means of registration can be used on the site',
  'chainClauses.short.safety-duties': 'safety duties',
  'chainClauses.short.safety-own-measures': 'measures at its cost',
  'chainClauses.short.attendance-duty': 'registering attendance',
  'chainClauses.short.attendance-means': 'means of registration',
  'chainClauses.threshold':
    'The two attendance clauses are only required when the site is large enough for attendance registration.',
  'chainClauses.source':
    'Act of 4 August 1996 on well-being at work, art. 29, 2°; royal decree of 11 February 2014, arts. 12 and 16. An AI reading; no lawyer checked it.',
  'chain.request.open': 'Letter to ask for them',
  'chain.request.openFor': 'Letter to ask {name} for the statement and documents',
  'chain.request.language': 'Language of the letter',
  'chain.request.nl': 'Dutch',
  'chain.request.fr': 'French',
  'chain.request.en': 'English',
  'chain.request.documents': 'Also ask for the documents (works under the declaration of works)',
  'chain.request.hint':
    'Flie sends nothing. Print the letter or save it as a PDF and send it yourself. The text has not been validated by a specialist.',
  'chain.request.print': 'Print or save as PDF',
  'chain.refused.future': 'That day is still to come. Record what has happened.',
  'chain.refused.before-asked':
    'Missing documents cannot be reported before the day they were asked for.',
  'chain.recordDeclaration': 'Record the declaration',
  'chain.add': 'Add a company',
  'chain.role': 'Role',
  'chain.hiredBy': 'Hired by',
  'chain.choose': 'Choose…',
  'chain.name': 'Name',
  'chain.companyNumber': 'Company number (optional)',
  'chain.value': 'Contract value excluding VAT, € (optional)',
  'chain.isOwn': 'This is our company',
  'chainChecks.intro':
    'Suggested: a withholding check for these companies, because none is recorded. RSZ says to check when the contract is made and again before each payment.',
  'chainLiability.title': 'Whose social debts your company could have to pay',
  'chainLiability.intro':
    'Works on immovable property only. Flie does not know whether any of these companies has debts.',
  'chainLiability.direct':
    'your company hired it, so it can be called on directly, up to the price of these works without VAT.',
  'chainLiability.directUpTo':
    'your company hired it, so it can be called on directly, up to the price of these works without VAT ({amount} recorded).',
  'chainLiability.after':
    'first {names}, in that order; then your company, if what is claimed is still unpaid 30 days after a registered notice.',
  'chainLiability.avoid':
    'Your company is not liable for a company it hired if it withheld and paid to the RSZ correctly at every payment while that company had social debts. Check before each payment, under Withholding checks.',
  'chainLiability.source':
    'Act of 27 June 1969, art. 30bis, §§ 3, 3/2 and 4. It covers debts that exist when the contract is made and those that arise during the works, and at most 65% when the same liability for tax debts was also applied. Tax debts have rules of their own (Recovery Code, arts. 53 to 59). Not validated by a specialist.',
  'chain.noRule':
    'Recorded by hand; Flie sends nothing. Whether a declaration of works is needed is shown on the Obligations page.',
  'chain.service': 'Open the official declaration service',
  'chain.valueInvalid': 'Enter an amount in euro, with at most two decimals.',
  'chain.declaredText': 'Declared: reference {reference}, on {date}.',
  'chain.notRequiredText': 'Not required, according to the adviser: {note}',
  'chain.notRequiredPlain': 'Not required.',
  'chain.role.client': 'Client',
  'chain.role.main-contractor': 'Main contractor',
  'chain.role.subcontractor': 'Subcontractor',
  'chain.status.not-declared': 'Not declared yet',
  'chain.status.declared': 'Declared',
  'chain.status.not-required': 'Not required (adviser)',
  'chain.refused.client-exists': 'The chain already has a client.',
  'chain.refused.unknown-parent': 'Choose who hired this company.',
  'chain.refused.main-under-client': 'A main contractor is hired by the client.',
  'chain.refused.sub-under-contractor':
    'A subcontractor is hired by a contractor, not by the client.',
  'chain.refused.cycle': 'A company cannot work, through the chain, for itself.',
  'chain.refused.own-company-exists': 'Another company is already marked as ours.',
  'chain.refused.company-number': 'This is not a valid Belgian company number.',
  'chain.refused.stale-version': 'Someone changed this meanwhile; it was read again.',
  'chain.refused.name': 'Give the company a name.',
  'chain.refused.field':
    'Check the fields: a declared contract needs its reference and date, one not required a reason.',
  'compliance.keep': 'Keep as evidence',
  'compliance.kept': 'Kept. It will not change when the rules or facts change.',
  'compliance.offline': 'Keeping evidence and recording a status need a connection.',
  'compliance.keptTitle': 'Kept as evidence ({count})',
  'compliance.keptBy': 'Kept {time} by {name}, rule version {version}.',
  'compliance.stale': 'Stale',
  'compliance.statusLabel': 'What you learned',
  'compliance.reference': 'Reference (optional)',
  'compliance.record': 'Record',
  'compliance.recorded': 'Recorded.',
  'compliance.referenceInvalid':
    'Use one line of letters, digits, spaces and . / : # _ - (at most 64).',
  'compliance.statusNote':
    'Stale means the facts or the rule for that day changed since it was kept; keep it again to see the new result. A status is what a person recorded, not an answer from an authority.',
  'compliance.noStatus': 'Not required when kept, so it takes no status.',
  'compliance.noReference': 'no reference',
  'compliance.statusBy': '{status}, recorded {time} by {name} ({reference}).',
  'compliance.status.pending': 'No status recorded yet.',
  'compliance.status.confirmed': 'Confirmed',
  'compliance.status.remarks': 'Remarks',
  'compliance.status.refused': 'Refused',
  'overview.rateLimits': 'Requests refused for coming too fast',
  'overview.rateLimitSignIn':
    'Sign-in: refused in {minutes} minute(s) of the last 24 hours, last at {time}.',
  'overview.rateLimitMember':
    'Changes from {name}: refused in {minutes} minute(s) of the last 24 hours, last at {time}.',
  'overview.rateLimitHint':
    'A phone or script sent more requests than Flie allows in a minute. Phones send their waiting work again by themselves. If it keeps happening, check that phone, or see Rate limits in the deployment guide.',
  'photos.add': 'Add photo',
  'photos.show': 'Show photos',
  'photos.hide': 'Hide photos',
  'photos.none': 'No photos yet.',
  'photos.alt': 'Photo {n} of {title}',
  'photos.uploading': 'Uploading photo, {percent} %',
  'photos.waiting': 'Photo waiting to upload.',
  'photos.refused': 'Photo not accepted.',
  'photos.retry': 'Send now',
  'photos.remove': 'Remove',
  'photos.added': 'Photo added.',
  'photos.full': 'Too many photos are waiting on this phone. Send them before adding more.',
  'photos.shareFor': 'Show photo {n} to the customer',
  'photos.sharedNow': 'The customer now sees this photo.',
  'photos.unsharedNow': 'The customer no longer sees this photo.',
  'photos.noProject':
    'This site belongs to no project, so there is no customer to show the photo to.',
  'photos.projectArchived': 'This project is archived. Its customers no longer see it.',
  'photos.unreadable': 'This photo could not be read. Try another one.',
  'plan.title': 'Plan',
  'plan.intro': 'Plan shifts and absences, then publish them so workers see them on Today.',
  'plan.publishTitle': 'Published plan',
  'plan.published': 'Revision {n} published {time}.',
  'plan.neverPublished': 'Nothing published yet.',
  'plan.unpublished': 'Unpublished changes',
  'plan.publish': 'Publish',
  'plan.publishedNow': 'Plan published.',
  'plan.week': 'Week of {date}',
  'plan.previous': 'Previous week',
  'plan.next': 'Next week',
  'plan.nothing': 'Nothing planned.',
  'plan.absent': 'Absent',
  'plan.remove': 'Remove',
  'plan.removeShift': 'Remove the shift of {name} on {date} at {time}',
  'plan.removeAbsence': 'Remove the absence of {name} on {date} at {time}',
  'plan.addFor': 'Add a shift for {name} on {date}',
  'plan.chooseDay': 'Day',
  'plan.add': 'Add to the plan',
  'plan.kind': 'What',
  'plan.kindShift': 'Shift',
  'plan.kindAbsence': 'Absence (part of a day)',
  'plan.worker': 'Worker',
  'plan.site': 'Site',
  'plan.date': 'Date',
  'plan.from': 'From',
  'plan.until': 'Until',
  'plan.reason': 'Reason (optional)',
  'plan.addButton': 'Add',
  'plan.shiftAdded': 'Shift added. Publish to show it to the worker.',
  'plan.absenceAdded': 'Absence added.',
  'plan.removed': 'Removed. Publish to update what workers see.',
  'plan.calendarLink': 'Days off: public holidays, rest days and building holiday',
  'plan.off': 'Day off',
  'plan.dayOffWarnings':
    'Shifts this week on a company day off: {n}. They stay planned; check that each one is meant.',
  'plan.dayOffWarning': '{date} is a company day off ({names}). You can still plan a shift.',
  'plan.restDayWarning':
    'Is this a construction rest day (joint committee 124)? Then blue-collar workers may work only in a few cases, with catch-up rest within six weeks, or seven months where the agreement allows a usually busy period. The Days off page lists the cases; Flie does not keep track of this rest.',
  'plan.dayOffReason': 'Reason for working on the day off (optional)',
  'plan.dayOffShift': 'Day off: {reason}',
  'plan.dayOffNoReason': 'On a day off ({names})',
  'calendar.back': 'Plan',
  'calendar.title': 'Days off',
  'calendar.intro':
    "Public holidays, the sector's collective rest days and the building holiday. Flie suggests Belgium's ten public holidays, their replacement days and the construction sector's published rest days; enter the other days from your own calendar or a published source. The plan marks these days and warns before a shift is planned on one.",
  'calendar.year': 'Days off in {year}',
  'calendar.none': 'No days off entered for {year}.',
  'calendar.originShown': 'Source: {origin}',
  'calendar.holidaysOffer': "Belgium's public holidays not yet in {year}: {names}.",
  'calendar.holidaysSourceHint':
    'From the royal decree of 18 April 1974 on public holidays. When one falls on a Sunday or another usual day off, Flie suggests a replacement day below.',
  'calendar.holidaysAdd': 'Add the {n} public holidays of {year}',
  'calendar.holidaysAdded': 'Public holidays added: {n}.',
  'calendar.holidaysSource':
    'Royal decree of 18 April 1974, art. 1, executing the Act of 4 January 1974 on public holidays',
  'calendar.holiday.new-year': "New Year's Day",
  'calendar.holiday.easter-monday': 'Easter Monday',
  'calendar.holiday.labour-day': 'Labour Day',
  'calendar.holiday.ascension': 'Ascension Day',
  'calendar.holiday.whit-monday': 'Whit Monday',
  'calendar.holiday.national-day': 'National Day',
  'calendar.holiday.assumption': 'Assumption Day',
  'calendar.holiday.all-saints': "All Saints' Day",
  'calendar.holiday.armistice': 'Armistice Day',
  'calendar.holiday.christmas': 'Christmas Day',
  'calendar.restDays.decree.offer':
    'Rest days of the construction sector in {year} under royal decree no. 213, not yet entered: {dates}.',
  'calendar.restDays.decree.hint':
    'For blue-collar workers of joint committee 124 (construction), set by the royal decree of 4 October 2026. Check that it applies to your company before adding them.',
  'calendar.restDays.decree.hint2026':
    'For blue-collar workers of joint committee 124 (construction), set by the royal decree of 18 May 2022, art. 5, as replaced by the royal decree of 19 December 2025. Check that they apply to your company before adding them.',
  'calendar.restDays.decree.add': 'Add the {n} rest days of {year} (royal decree)',
  'calendar.restDays.decree.source':
    'Royal decree of 4 October 2026 setting the rest days of blue-collar workers of joint committee 124 under royal decree no. 213 (Gazette 13 October 2026), arts. 2 and 3',
  'calendar.restDays.decree.source2026':
    'Royal decree of 18 May 2022 on the rest days of joint committee 124, art. 5, as replaced by the royal decree of 19 December 2025 (Gazette 31 December 2025)',
  'calendar.restDays.decree.name': 'Rest day (royal decree no. 213)',
  'calendar.restDays.agreement.offer':
    "Further rest days of {year} in the sector's collective agreement, not yet entered: {dates}.",
  'calendar.restDays.agreement.hint':
    'An agreement made in joint committee 124 binds employers who are members of a signatory organisation from its start (Act of 5 December 1968, art. 19). It binds the other PC 124 employers fifteen days after its notice in the Belgian Gazette, unless a written individual contract departs from it (arts. 25 and 26). The notice of the agreement of 2 July 2026 appeared in the Gazette of 17 August 2026 and the agreement enters into force on 1 November 2026 (its art. 19), so it binds them from 1 November 2026; no royal decree making it generally binding is saved.',
  'calendar.restDays.agreement.hint2026':
    'Agreement of 10 February 2022 (no. 172954/CO/124), art. 2, as changed by the agreement of 28 October 2025 (no. 196413/CO/124). The royal decree of 5 March 2026 makes that change generally binding: it applies to every employer of joint committee 124.',
  'calendar.restDays.agreement.add': 'Add the {n} agreement rest days of {year}',
  'calendar.restDays.agreement.source':
    'Collective agreement of 2 July 2026 on rest days, joint committee 124 (no. 200903/CO/124), arts. 3 and 6; Gazette notice of 17 August 2026, in force 1 November 2026',
  'calendar.restDays.agreement.source2026':
    'Agreement of 10 February 2022 on rest days (no. 172954/CO/124), art. 2, changed by no. 196413/CO/124, made binding by the royal decree of 5 March 2026 (Gazette 17 March 2026)',
  'calendar.restDays.agreement.name': 'Rest day (agreement of 2 July 2026)',
  'calendar.restDays.agreement.name2026': 'Rest day (agreement of 28 October 2025)',
  'calendar.restDays.regime.hint':
    'The agreement also gives two rest days in {year} under a regime. A applies to establishments in the Flemish Region and the municipalities of the German-speaking Community, B to the other establishments in the Walloon Region. A company could choose the other regime before 1 December {before}. For an establishment in Brussels the company had to choose A or B itself, before 15 December {before} (agreement, arts. {articles}). If no choice was made, ask your payroll office.',
  'calendar.restDays.regime.one':
    'Add only the regime that applies to your company. If your establishments follow different regimes, do not add the days here: they would count for the whole company.',
  'calendar.restDays.regime.add': 'Add regime {regime}: {dates}',
  'calendar.restDays.work':
    "Blue-collar workers may not work on these days. Exceptions: where Sunday work is allowed (Labour Act, art. 12), customer service at building-material dealers and, only on the agreement's days, a period that is usually busy. Whoever works gets catch-up rest within six weeks, or within seven months for such a busy period (royal decree no. 213, arts. 3 and 4; agreement 172954, arts. 3 and 4, for 2026; agreement 200903, arts. 7 and 8, from 2027).",
  'calendar.restDaysAdded': 'Rest days added: {n}.',
  'replacement.jointCommittee':
    'A joint committee may set the replacement days; they take effect once a royal decree makes them binding (art. 7), and then come before the first working day after the holiday. For the construction sector (PC 124) the royal decree of 7 September 2026 sets the days for 2027 and 2028. Flie has no such decree for other sectors.',
  'replacement.pc124':
    'Construction (PC 124): {date}, set by the joint committee’s decision of 2 July 2026, made binding by the royal decree of 7 September 2026. Applies if your company falls under PC 124.',
  'replacement.usePc124': 'Use the PC 124 day',
  'replacement.pc124Recorded':
    'Construction (PC 124): {date}, set by the joint committee’s decision of 2 July 2026, made binding by the royal decree of 7 September 2026. Suggested first because your company recorded joint committee 124 for its manual workers; Flie lets you enter another day, for example for staff under another joint committee; a company sets its own day only where no binding joint-committee decision applies (Act of 4 January 1974, art. 8).',
  'replacement.pc124ChosenRecorded':
    'The day the royal decree sets for PC 124, the joint committee your company recorded for its manual workers.',
  'replacement.useFirstWorkingDay': 'Use the first usual working day after',
  'replacement.pc124Chosen': 'The day the royal decree sets for PC 124.',
  'replacement.title': 'Holidays that need a replacement day in {year}',
  'replacement.intro':
    'A public holiday on a Sunday or on a usual day off is replaced by a usual working day. Unless another day was set by the joint committee (only once a royal decree makes it binding), the works council, the union delegation or the workers, or by individual agreement, it is the first usual working day after the holiday (Act of 4 January 1974 on public holidays, arts. 6 to 9). Flie suggests that day, or, for a company that recorded joint committee 124 for its manual workers, the day the royal decree sets for PC 124; you add it, or another day, and the plan treats it as a day off.',
  'replacement.usualDaysOff': 'Usual days off besides Sunday',
  'replacement.onSunday': '{date}, a Sunday',
  'replacement.onUsualDayOff': '{date}, a usual day off',
  'replacement.replacedBy': 'Replaced by {date}',
  'replacement.day': 'Replacement day for {name}',
  'replacement.add': 'Add replacement day',
  'replacement.none': 'No public holiday of {year} falls on a Sunday or a usual day off.',
  'replacement.suggested': 'The first usual working day after the holiday.',
  'replacement.otherDay':
    'Another day than the first usual working day after the holiday: keep the decision that sets it.',
  'replacement.notWorkingDay':
    'This day is a Sunday, a usual day off or already a day off. You can still add it.',
  'replacement.beforeHoliday': 'This day is not after the holiday. You can still add it.',
  'replacement.noSuggestion': 'No free working day found in the month after; choose a day.',
  'replacement.name': 'Replacement day for {name}',
  'replacement.origin':
    'Replaces the public holiday of {date} (Act of 4 January 1974 on public holidays, arts. 6 to 9)',
  'replacement.added':
    'Replacement day for {name} added on {date}. The plan shows it as a day off.',
  'replacement.noticeTitle': 'Notice of replacement days',
  'replacement.deadline':
    'Sign, date and post the notice in the workplace by {date}, before 15 December (Act of 4 January 1974, art. 13), and attach a copy to the work rules. Without work rules, also send a copy to the official the King designates (art. 13 § 3); the texts read do not name the service.',
  'replacement.deadlinePassed':
    'The notice was due by {date} (before 15 December, art. 13). You can still print and post it.',
  'replacement.noticeOpen':
    'Holidays without a replacement day yet: {n}. The notice leaves their line blank.',
  'replacement.print': 'Print the notice',
  'replacement.noticeHeading': 'Public holidays and replacement days {year}',
  'replacement.noticeLaw': 'Notice under art. 13 of the Act of 4 January 1974 on public holidays.',
  'replacement.noticeHoliday': 'Public holiday',
  'replacement.noticeDate': 'Date',
  'replacement.noticeReplacement': 'Replacement day',
  'replacement.noticeNotChosen': '……………………',
  'replacement.noticeCatchUp':
    'Catch-up rest for work on a public holiday (art. 11): ……………………………………………………',
  'replacement.noticeSignedOn': 'Date: ……………………',
  'replacement.noticeSignature': 'Signature: ……………………',
  'replacement.noticePost': 'Posted before 15 December, by {date}.',
  'calendar.remove': 'Remove',
  'calendar.removeOne': 'Remove {name}, {period}',
  'calendar.removed': '{name} removed. Shifts already planned on it keep their reason.',
  'calendar.add': 'Add a day or a period',
  'calendar.kind': 'Kind',
  'calendar.kind.public-holiday': 'Public holiday',
  'calendar.kind.rest-day': 'Collective rest day',
  'calendar.kind.building-holiday': 'Building holiday',
  'calendar.name': 'Name',
  'calendar.from': 'From',
  'calendar.until': 'Until (optional)',
  'calendar.untilHint': 'Leave empty for one day. At most {days} days.',
  'calendar.origin': 'Where the dates come from (optional)',
  'calendar.originHint':
    "For example the company's own decision, or the title and date of the published sector calendar.",
  'calendar.addButton': 'Add',
  'calendar.added': 'Day off added. The plan shows it now; shifts already planned do not change.',
  'calendar.file': 'Add from a file',
  'calendar.fileIntro':
    'A CSV file saved from a spreadsheet, with a first line naming the columns start, end, kind and name. Kind is public-holiday, rest-day or building-holiday. Dates as 2031-05-02 or 02/05/2031; leave the end empty for one day. Nothing is sent until you add.',
  'calendar.fileExample': 'Example file with invented dates',
  'calendar.fileChoose': 'Calendar file',
  'calendar.fileNoHeader': 'The first line must name the columns start, kind and name.',
  'calendar.fileReady': 'Days or periods read from the file: {n}.',
  'calendar.fileProblems': 'Lines that cannot be added: {n}. Correct the file and choose it again.',
  'calendar.fileLine': 'Line {line}: {problem}',
  'calendar.fileOriginHint': 'Applies to every line of the file.',
  'calendar.fileAdd': 'Add from the file ({n})',
  'calendar.fileAdded': 'Added from the file: {n}.',
  'calendar.scope': 'Applies to',
  'calendar.scope.company': 'The whole company',
  'calendar.scope.regions': 'Sites of a region',
  'calendar.scope.region': 'Sites in {region}',
  'calendar.scope.sites': 'One site',
  'calendar.scope.oneSite': 'One site',
  'calendar.scopeHint':
    "A day off for a region or one site marks only shifts planned there. It is not shown to workers on Today and does not count in payroll or time off. A region's day off reaches only sites whose region is recorded.",
  'calendar.siteEntries': 'Only for one site or region',
  'calendar.siteEntriesHint': 'The plan warns only for shifts at these sites.',
  'calendar.removeOneFor': 'Remove {name} for {scope}, {period}',
  'ical.title': 'Add from a calendar file (.ics)',
  'ical.intro':
    'An iCalendar file, as calendar apps and websites export it. Such a file does not say what kind of day off an event is: choose the events and the kind, and choose again for another kind. Nothing is sent until you add.',
  'ical.choose': 'iCalendar file',
  'ical.notCalendar': 'This is not an iCalendar file.',
  'ical.read': 'Events in {year}: {n}.',
  'ical.otherYears': 'Events in other years: {n}. Change the year above to see them.',
  'ical.events': 'Add these events of {year}',
  'ical.known': 'already in the calendar',
  'ical.skipped': 'Events not read: {n}. Add them by hand if you need them.',
  'ical.noName': 'Event without a name',
  'ical.recurring': 'It repeats by a rule, and the file does not list its dates.',
  'ical.kind': 'Add them as',
  'ical.add': 'Add the chosen events ({n})',
  'calendar.problem.date': 'A date cannot be read.',
  'calendar.problem.end-before-start': 'The end is before the start.',
  'calendar.problem.too-long': 'A day off lasts at most 42 days.',
  'calendar.problem.kind': 'The kind is not public-holiday, rest-day or building-holiday.',
  'calendar.problem.name': 'The name is missing or longer than 80 characters.',
  'schedule.daysOff': 'Company days off',
  'schedule.title': 'Your plan',
  'schedule.revision': 'Plan revision {n}, published {time}',
  'schedule.offline': 'offline, last plan seen',
  'schedule.changed': 'The plan changed since you last looked (revision {from}).',
  'schedule.change.added': 'New',
  'schedule.change.removed': 'Cancelled',
  'schedule.change.changed': 'Changed',
  'schedule.none': 'No plan has been published yet.',
  'schedule.empty': 'No shifts planned for you in the next two weeks.',
  'schedule.all': 'Show all {n} shifts',
  'schedule.fewer': 'Show fewer',
  'schedule.today': 'Today',
  'schedule.tomorrow': 'Tomorrow',
  'settings.photos': 'Photo storage',
  'settings.photoUsage': '{used} MB of {budget} MB used ({percent} %), {count} photo(s).',
  'settings.photoUsageLabel': 'Photo storage used',
  'settings.photoRetention': 'Keep photos for (days)',
  'settings.photoBudget': 'Storage budget (MB)',
  'settings.photoHint':
    'Uploads are refused before the budget is reached. Photos of accepted work orders older than the period are deleted each night; photos of open work are never deleted.',
  'settings.photoSaved': 'Photo settings saved.',
  'settings.records': 'Record retention',
  'settings.recordYears': 'Keep time records for',
  'settings.recordNotSet': 'Not set: keep everything',
  'settings.receiptYears': 'Keep decided expense receipts for',
  'settings.coordinatorLinkDays':
    'Unlink a site’s coordinator from a person in Flie, days after the site is archived',
  'settings.coordinatorLinkHint':
    'From 1 to 365 days; 365 until you change it. A longer period is not offered. The coordinator’s company and the dates stay with the site. Erasing the person clears the link at once.',
  'settings.receiptHint':
    'Counted from the year it was decided, to 31 December: with seven years, a receipt decided in 2026 is kept until 31 December 2033. Receipts waiting for a decision are never deleted. Photos have their own period under Photo storage. Closed purchase orders, with their deliveries and photos of delivery notes, and finished requests follow the same period, counted from the year they were closed.',
  'settings.retentionLaw':
    'Belgian tax and bookkeeping texts keep invoices, contracts, delivery and payment documents and other supporting documents seven years, counted to the end of a year: a document of 2026 until 31 December 2033 at least. Documents about building, buying or lastingly renovating a building your company uses, on which you deducted VAT, are kept fifteen years, or twenty-five if it is let with VAT, counted from 1 January after the document, or from 1 January of the year the building was taken into use if that is later. Flie does not know which of its records are such documents. Ask your accountant, and keep those documents in your own accounts before Flie deletes them. This is a reading of the texts, not legal advice.',
  'settings.receiptReference':
    'Flie keeps a working copy of a receipt. It is not your invoice archive: keep the paper or the original with your accounts as before. If your financial year is not the calendar year, set eight years. Receipts for such a building may need fifteen or twenty-five years; give those to your accountant before Flie deletes them.',
  'settings.recordYearsOption': '{years} year(s)',
  'settings.recordUnsetHint':
    'Apart from expense receipts and a site coordinator’s link to a person, nothing is deleted until you choose a period. Choose each from your legal duties and your own needs; records are deleted each night once their whole period has passed.',
  'settings.recordHint':
    'Approved weeks that ended more than this long ago are deleted with their corrections and approvals. A week that is not approved is never deleted. Choose this from your legal duty to keep working-time records. Social documents are kept five years (royal decree of 8 August 1980, art. 25), and part-time deviations five years and up to four months (Act of 22 December 1989, art. 167): six years covers both. Ask your social secretariat which records count.',
  'settings.planYears': 'Keep past plans for',
  'settings.planHint':
    'Shifts and absences dated longer ago, and older published schedules. The two newest schedules are always kept.',
  'settings.workOrderYears': 'Keep accepted work orders for',
  'settings.workOrderHint':
    'Accepted work orders last changed longer ago, with their photos and history. Open work is never deleted.',
  'settings.endedRecordYears': 'Keep ended assignments, archived sites and former workers for',
  'settings.endedRecordHint':
    'Counted from when an engagement or assignment ended, a site or project was archived, or a worker without a login or a customer was deactivated. Each goes only once no kept hours, plan or work order refers to it. Customer visits go with their archived site. If workers were trained for dangerous goods on the road, keep that training history at least five years (royal decree of 28 June 2009, art. 16).',
  'settings.auditYears': 'Keep audit history for',
  'settings.auditHint':
    'Older sign-ins, and history about records that no longer exist. History about records that are still kept stays.',
  'settings.recordSaved': 'Retention settings saved.',
  'error.last-admin': 'The company needs at least one active administrator.',
  'error.self-deactivation': 'You cannot deactivate your own account.',
  'error.self-demotion':
    'You cannot remove your own administrator role. Ask another administrator.',
  'error.invalid-transition':
    'Your status changed, for example on another device. The latest status is shown.',
  'error.timeline-changed':
    'Your status changed, for example on another device. The latest status is shown.',
  'error.out-of-order':
    'This is earlier than your last recorded action. Ask your supervisor to correct it.',
  'error.in-the-future':
    "This device's clock is ahead. Set the date and time on your phone, then try again.",
  'error.too-old': 'This is too long ago to record yourself. Ask your supervisor to correct it.',
  'error.not-engaged': 'You have no active engagement today. Ask your administrator.',
  'error.no-worker': 'Your account is not linked to a worker record. Ask your administrator.',
  'error.mutation-reused':
    'This action was already recorded with different details. Refresh and try again.',
  'error.already-linked': 'A site is already set for this work.',
  'error.not-a-start': 'A site can only be set on a start.',
  'error.open-session': 'Work is still running. Stop it before approving.',
  'error.site-pending': 'Some work has no site yet. Set the site before approving.',
  'error.stale-revision':
    'The hours changed while you were looking. The latest figures are shown; check them and approve again.',
  'error.self-approval': 'You cannot approve your own hours.',
  'error.already-approved': 'This week is already approved.',
  'error.nothing-to-approve': 'There is no time to approve or hand in.',
  'error.not-approved': 'This week is not approved.',
  'error.self-correction': 'You cannot correct your own hours.',
  'error.week-approved': 'This week is approved. Reopen it before correcting.',
  'error.inconsistent-timeline':
    'That would leave the day inconsistent, for example a stop without a start. Check the order of entries.',
  'error.already-voided': 'This entry no longer counts already.',
  'error.no-engagement': 'This worker has no engagement covering those dates.',
  'error.overlapping-assignment':
    'This worker is already assigned to this site for part of that period.',
  'error.overlapping-engagement': 'This worker already has an engagement on part of those dates.',
  'error.site-archived': 'This site is archived.',
  'error.project-archived': 'This project is archived.',
  'error.worker-inactive': 'This worker is inactive.',
  'error.user-already-linked': 'That member account is already linked to another worker.',
  'error.already-ended': 'This already ends on or before that date.',
  'error.end-before-start': 'The end date is before the start date.',
  'error.self-acceptance': 'You cannot accept or send back your own work.',
  'error.not-editable': 'Work has started, so this can no longer be changed.',
  'error.not-assigned-to-site': 'This worker is not assigned to the site on the planned date.',
  'error.not-in-progress': 'Photos can be added only while the work is in progress.',
  'error.too-many-photos': 'This work order already has the maximum number of photos.',
  'error.overlapping-shift': 'This overlaps another shift or absence for this worker.',
  'error.worker-absent': 'The worker is absent at that time.',
  'error.storage-budget':
    'The company’s photo storage is full. Ask an administrator to raise the budget or shorten how long photos are kept.',
  'history.title': 'Approval history',
  'history.approval': 'Approval {n}: {total}',
  'history.approvedBy': 'Approved by {name}, {time}',
  'history.reopenedBy': 'Reopened by {name}, {time}: {reason}',
  'history.download': 'Download',
  'history.downloadLabel': 'Download approval {n} as CSV',
  'history.none': 'Not approved yet.',
  'workers.exportData': 'Export data',
  'workers.exportDataFor': 'Export all personal data of {name}',
  'workers.erase': 'Erase',
  'workers.eraseFor': 'Erase {name}',
  'workers.eraseExplain':
    'Their name becomes a neutral label everywhere, and their sign-in, sessions, absences, photos and lines in the accident log are deleted. Approved weeks stay under the label until time-record retention removes them. This cannot be undone: export their data first if you need it.',
  'workers.eraseConfirmLabel': 'Type {name} to confirm',
  'workers.eraseConfirm': 'Erase permanently',
  'workers.erased': 'Erased',
  'workers.eraseDone': 'Erased. The record is now {label}.',
  'ninePoints.title': 'Self-employed in your crew: the nine points',
  'ninePoints.link': 'Self-employed? The nine points',
  'ninePoints.linkFor': 'Self-employed? The nine points for {name}',
  'ninePoints.notFound':
    'This page is only for someone recorded with another company, not for your own or an agency’s workers.',
  'ninePoints.intro':
    'In construction the law presumes an employment contract when at least five of nine points are met. Answer them together with the person, then change how you work together or ask your adviser.',
  'ninePoints.notStored':
    'Flie does not store the answers. They are gone when you leave this page, so print the sheet first.',
  'ninePoints.canKeep':
    'Your company keeps these answers in Flie. They are saved only when you press Save the answers.',
  'ninePoints.notRead':
    'Flie could not read the saved answers. You can still fill in and print the sheet, but not save it.',
  'ninePoints.keep': 'Saved answers',
  'ninePoints.save': 'Save the answers',
  'ninePoints.remove': 'Remove the saved answers',
  'ninePoints.removeSure': 'Yes, remove them for good',
  'ninePoints.noneSaved':
    'No answers are saved for this person. Saved answers are encrypted and only administrators see them. An inspector may ask for them.',
  'ninePoints.savedOn': 'These are the answers of {date}.',
  'ninePoints.unsaved': 'You changed something. The saved answers are still those of {date}.',
  'ninePoints.changedByOther':
    'Somebody else saved answers for this person in the meantime. Note your changes, reload the page and enter them again.',
  'ninePoints.startMissing': 'Fill in the day you started working together.',
  'ninePoints.first': 'First four questions',
  'ninePoints.through': 'How does this person work for {company}?',
  'ninePoints.through.self': 'As self-employed, in their own name',
  'ninePoints.through.company': 'Self-employed, through their own company',
  'ninePoints.through.employee': 'As an employee of that company',
  'ninePoints.first.ownEmployee': 'Is the person also your employee, for similar work?',
  'ninePoints.first.family':
    'Is the person family up to the third degree, by blood or marriage, or a legal cohabitant, of you or of whoever holds more than half of the shares?',
  'ninePoints.first.sector':
    'Is it work on a building or on land that falls under joint committee 124, 126, 111 or 149.01?',
  'ninePoints.start': 'Working together since',
  'ninePoints.startHint': 'Taken from Flie. Change it if you started working together earlier.',
  'ninePoints.points': 'The nine points',
  'ninePoints.pointsHint':
    '“Yes” always points to an employment contract. Points a, b and c are asked twice, because the official commission has read them both ways. Choose “not known” rather than guessing.',
  'ninePoints.answer.yes': 'yes',
  'ninePoints.answer.no': 'no',
  'ninePoints.answer.unknown': 'not known',
  'ninePoints.q.aCompany':
    'In your company: does the person carry no financial or economic risk, such as no substantial investment of their own or no share in profit and loss?',
  'ninePoints.q.aPerson':
    'In the person’s own business: do they carry no such risk, for example no liability for the work they deliver?',
  'ninePoints.q.bCompany': 'In your company: does the person have no say over the money?',
  'ninePoints.q.bPerson': 'In the person’s own business: do they have no say over the money?',
  'ninePoints.q.cCompany':
    'In your company: does the person have no say over purchases and prices, or no freedom to find customers and agree contracts?',
  'ninePoints.q.cPerson':
    'In the person’s own business: do they have no say over purchases and prices, or no freedom to find customers and agree contracts?',
  'ninePoints.q.d':
    'Is a fixed payment guaranteed, whatever the results or the amount of work done? Leave out fixed advances for materials.',
  'ninePoints.q.e': 'Can the person not hire staff or send a replacement for this work?',
  'ninePoints.q.f':
    'Does the person not present themselves as a business, for example no logo, lettering on a van or advertising?',
  'ninePoints.q.gFact': 'Do half or more of the person’s jobs come from you?',
  'ninePoints.q.gFreedom': 'Is the person not free to work for others?',
  'ninePoints.q.h':
    'Does the person work with vehicles, equipment or tools they do not own or rent, or in a store or workshop they do not own or rent?',
  'ninePoints.q.i': 'Does the person not work independently of your crews?',
  'ninePoints.rentedLegend': 'Tick what the person rents from you. The rest is shown as lent.',
  'ninePoints.sheet': 'The nine points of the royal decree of 7 June 2013',
  'ninePoints.filledIn': 'Filled in on {date}',
  'ninePoints.notTheQuestion': 'The nine points are not the question here.',
  'ninePoints.reason.employee':
    'This person is an employee of another company, so there is no sheet to fill in. Lending workers has its own rules: ask your adviser.',
  'ninePoints.reason.ownEmployee':
    'Similar extra work for the same employer counts as work under an employment contract, and no proof to the contrary is allowed (Employment Contracts Act, art. 5bis).',
  'ninePoints.reason.family':
    'The presumption does not cover family (Programme Act (I) of 27 December 2006, art. 337/1, § 3). The general criteria still apply: what was agreed, the freedom to organise the time and the work, and whether you can control it as an employer does (art. 333).',
  'ninePoints.reason.sector':
    'These nine points are only for work on buildings and land under those four joint committees. Other work on buildings and land has nine general points in the Programme Act (I) of 27 December 2006 (art. 337/2); for the rest its general criteria count (art. 333). Ask your adviser.',
  'ninePoints.firstOpen':
    'Not all four first questions are answered. The nine points may not apply.',
  'ninePoints.throughCompany':
    'Between two companies there is in principle no employment contract, but the commission looks through the company when it is really this one person’s work. A one-person company is no protection.',
  'ninePoints.point': 'Point',
  'ninePoints.answer': 'Answer',
  'ninePoints.count': 'The count',
  'ninePoints.readCompany': 'a, b and c for your company',
  'ninePoints.readPerson': 'a, b and c for their own business',
  'ninePoints.read.gFact': 'g as a share of the jobs',
  'ninePoints.read.gFreedom': 'g as freedom to work for others',
  'ninePoints.counted': 'yes {yes}, no {no}, not known {open}.',
  'ninePoints.presumption.employment': 'Five or more yes: the law presumes an employment contract.',
  'ninePoints.presumption.selfEmployed':
    'Five or more no: the law presumes a self-employed agreement.',
  'ninePoints.presumption.neither': 'Fewer than five on either side: neither presumption is shown.',
  'ninePoints.differs':
    'The ways of reading give different results. Which one a court follows is not known.',
  'ninePoints.rebut':
    'Either presumption can be overturned by how the work is really done. This count is not a finding.',
  'ninePoints.facts': 'What Flie knows beside points g, h and i',
  'ninePoints.factDays': 'g) Days planned with you from {from} to {to}: {count}.',
  'ninePoints.factDaysLimit': 'Flie does not know the person’s other work.',
  'ninePoints.factLent': 'h) Lent by you: {name}.',
  'ninePoints.factRented': 'h) Rented from you: {name}.',
  'ninePoints.factNothingLent':
    'h) Flie holds no vehicle or item of yours with this person in that period.',
  'ninePoints.factItemsOff':
    'h) The list of things handed to workers is off, so Flie only looked at vehicles.',
  'ninePoints.factCrew':
    'i) Days planned at the same site as your own workers: {count} of {total}.',
  'ninePoints.unread': 'Could not be read: {parts}.',
  'ninePoints.commission': 'Asking the official commission',
  'ninePoints.commissionUntil': 'Commission: until {date}.',
  'ninePoints.commissionPassed': 'Commission: the year after the start ended on {date}.',
  'ninePoints.commissionText':
    'You or the person can ask the commission on labour relations before the start, within one year of it, or within one year of a new element that is a reason to look again. The law does not say how the last day is counted, so Flie shows the earlier one. It cannot be asked while an inquiry is open, or once a labour court has the case.',
  'ninePoints.inspector': 'An inspector may ask to see this sheet, also on paper.',
  'ninePoints.source':
    'Programme Act (I) of 27 December 2006, arts. 333 to 338, and royal decree of 7 June 2013. Not legal advice; no lawyer has checked this sheet.',
  'leaving.title': 'When a worker leaves',
  'leaving.link': 'Leaving: dates and loose ends',
  'leaving.linkFor': 'Leaving: dates and loose ends for {name}',
  'leaving.period': 'employed from {from} to {to}',
  'leaving.notFound': 'This is not an ended engagement of your own company.',
  'leaving.dates': 'Papers and dates',
  'leaving.c4':
    'Unemployment certificate (C4): on the last working day at the latest, {date} if that is the last day worked. Also state on it the catch-up rest days still owed for work on a sector rest day (agreement 172954, art. 4; from 2027 agreement 200903, art. 8).',
  'leaving.employment': 'Certificate of employment: at the end of the contract, {date}.',
  'leaving.dimona': 'Dimona exit: on {date} at the latest, the first working day after the end.',
  'leaving.wage': 'Wages still due: on the first pay day after the end at the latest.',
  'leaving.wage124':
    'In PC 124, after a dismissal with notice: within four days of the end of the notice period. Whether those are working days is not stated.',
  'leaving.account':
    'Copy of the individual account: by {date}, two months after the end of the quarter.',
  'leaving.holidays': 'Public holidays after the end that may still have to be paid:',
  'leaving.holiday124': 'PC 124 only, within sixty days',
  'leaving.holidaysIf':
    'Nothing is due if the worker left without a serious cause or was dismissed for one, and never after the worker starts with a new employer.',
  'leaving.datesHint':
    'Flie counts working days from Monday to Friday, without public holidays. Your social secretariat may already make the C4 and the Dimona: ask it by these dates.',
  'leaving.open': 'Still open in Flie',
  'leaving.nothing': 'Nothing found.',
  'leaving.shifts': 'Shifts planned after the last day: {days}.',
  'leaving.absences': 'Absences planned after the last day: {days}.',
  'leaving.weeks': 'Weeks with time that is not approved, starting on: {days}.',
  'leaving.rest': 'Catch-up rest not given yet, for work on: {days}.',
  'leaving.notGiven': 'Approved weeks not marked as given to payroll, starting on: {days}.',
  'leaving.givenPart': 'weeks given to payroll',
  'leaving.restPart': 'catch-up rest',
  'leaving.vehicle': 'Vehicle still assigned: {vehicle}.',
  'leaving.login': 'The worker’s sign-in is still active.',
  'leaving.unread': 'Could not be read: {parts}.',
  'leaving.openHint':
    'Flie looks at the plan for the two months after the last day, at the last six weeks of time, and at catch-up rest for work in the last six weeks. Weeks not given to payroll show only from the first week your company marked on Payroll export.',
  'leaving.printFacts': 'Print this page',
  'leaving.certificate': 'Certificate of employment',
  'leaving.certificateHint':
    'A draft to check and sign. The law allows only the start date, the end date and the kind of work, unless the worker asks for more. Flie does not keep what you type here.',
  'leaving.work': 'Kind of work',
  'leaving.printCertificate': 'Print the certificate',
  'leaving.certificateText': '{company} declares that {worker} was employed from {from} to {to}.',
  'leaving.signature': 'Date and signature of the employer:',
  'leaving.source':
    'Royal decree of 25 November 1991, art. 137; royal decree of 5 November 2002, art. 9; Act of 3 July 1978, art. 21; Act of 12 April 1965, art. 11; royal decree of 8 August 1980, art. 21; royal decree of 18 April 1974, art. 14; PC 124 agreement of 10 April 2008. Flie sends nothing and works out no pay. Not validated by a specialist.',
  'workers.welcome': 'Welcome',
  'workers.welcomeFor': 'Welcome of {name}',
  'workers.welcomeHint':
    'For a new worker, also when they are not planned today or tomorrow. The welcome day is at most 31 days ago. Advice only: Flie asks nothing for someone who started longer ago.',
  'workers.welcomeSaved': 'Saved.',
  'workers.category': 'Manual worker',
  'workers.categoryFor': 'Manual worker: {name}',
  'workers.category.unknown': 'Not recorded',
  'workers.category.manual': 'Manual worker',
  'workers.category.other': 'Other staff',
  'workers.categoryHint':
    'Manual worker or not, per engagement: the PC 124 notes (decree-213 counts, the safety refresher, economic unemployment) show for a manual worker when the company records joint committee 124, say "if this worker is under PC 124" while either is not recorded, and do not show for other staff. Your company\'s record; Flie does not check it, it blocks nothing and the worker does not see it.',
  'workers.categorySaved': 'Recorded for {name}.',
  'workers.eraseBlocked': 'This person cannot be erased yet:',
  'workers.eraseMismatch': 'The name you typed does not match.',
  'erase.blocker.active-member':
    'Their member account is still active. Deactivate it on People first.',
  'erase.blocker.live-session': 'They are still signed in on a device.',
  'erase.blocker.active-engagement': 'Their engagement has not ended.',
  'erase.blocker.active-assignment': 'A site assignment has not ended.',
  'erase.blocker.future-shift': 'Shifts are planned for them today or later.',
  'erase.blocker.open-work-order':
    'A work order assigned to them, or with their photos, is not accepted yet.',
  'erase.blocker.unapproved-week': 'A week with their time is not approved.',
  'persona.title': 'Choose who to be',
  'persona.intro': 'Everyone at {company} is invented. Switch at any time from the banner.',
  'persona.filter': 'Role',
  'persona.search': 'Search by name',
  'persona.none': 'No one matches.',
  'persona.back': 'Continue as {name}',
  'persona.signOut': 'Sign out of the demo',
  'persona.changed':
    'Another tab chose someone else meanwhile. Check the current person and choose again.',
  'persona.pending':
    '{count} change(s) made as {name} have not been sent yet. Send them before switching, or discard them: they are never sent as someone else.',
  'persona.sendNow': 'Send now',
  'persona.discard': 'Discard them',
  'persona.discardConfirm': 'Discard {count} unsent change(s)? They cannot be recovered.',
  'account.actingAs': 'Acting as {name}',
  'absence.title': 'Time off',
  'absence.intro':
    'Ask for holiday or other leave. An administrator answers; approved days appear on the plan.',
  'absence.none': 'You have not asked for time off yet.',
  'absence.ask': 'Ask for time off',
  'absence.category': 'Reason',
  'absence.category.holiday': 'Holiday',
  'absence.category.compensatory-rest': 'Compensatory rest day',
  'absence.category.unpaid-leave': 'Unpaid leave',
  'absence.category.family-event': 'Family event',
  'absence.category.training': 'Training',
  'absence.category.other-leave': 'Other leave',
  'absence.noSickness':
    'Sick? Follow your employer’s usual procedure: Flie does not record illness.',
  'absence.from': 'First day',
  'absence.to': 'Last day',
  'absence.length': 'How long',
  'absence.wholeDays': 'Whole days',
  'absence.partDay': 'Part of each day',
  'absence.startsAt': 'From',
  'absence.endsAt': 'Until',
  'absence.send': 'Send request',
  'absence.sent': 'Request sent. An administrator will answer it.',
  'absence.tooLong': 'Choose a last day on or after the first day, at most 31 days in all.',
  'absence.inThePast': 'Time off can be asked for from today on.',
  'absence.tooFarAhead': 'That is too far ahead. Ask again closer to the date.',
  'absence.nonexistentTime':
    'That time does not exist on that day, because the clocks go forward. Choose another time.',
  'absence.offline':
    'Asking for or cancelling time off needs a connection. Nothing is kept on this phone to send later.',
  'absence.state.pending': 'Waiting',
  'absence.state.approved': 'Approved',
  'absence.state.refused': 'Refused',
  'absence.state.cancelled': 'Cancelled',
  'absence.cancel': 'Cancel request',
  'absence.cancelFor': 'Cancel the request for {dates}',
  'absence.cancelled': 'Request cancelled.',
  'absence.wholeDayCount': '{n} whole day(s)',
  'absence.hours': '{hours} h',
  'absence.reason.staffing': 'Not enough people',
  'absence.reason.schedule-conflict': 'Conflicts with the plan',
  'absence.reason.short-notice': 'Too short notice',
  'absence.reason.worker-asked': 'At the worker’s request',
  'absence.reason.entered-in-error': 'Entered in error',
  'absence.reason.other': 'Other reason',
  'absence.notHolidayDays':
    "Public holidays, the days that replace them, the sector's rest days, Sundays and your usual days off inside the period are not counted as holiday days, although one usual day off may still be counted for every six holiday days unless the joint committee decides otherwise (royal decree of 30 March 1967, art. 68). Flie does not count holiday days; the company and its payroll office do.",
  'absence.namedDays':
    'In the company calendar inside this period, not counted as holiday days: {days}.',
  'absence.namedDay.public-holiday': '{date}: {name} (public holiday)',
  'absence.namedDay.rest-day': '{date}: {name} (collective rest day)',
  'absence.halfDays':
    'Holiday is taken in whole days, except a half day joined to half a usual day off or to half a day of supplementary holiday, and three days of the fourth week that you may ask to take as half days, which the company may refuse if it disturbs the work (royal decree of 30 March 1967, art. 64, 6°). The text knows half days only. Flie cannot tell whether one of these applies to this request.',
  'absence.illnessDuringHoliday':
    'A day of illness during a holiday is not a holiday day. Tell the office at once and hand in a medical certificate, with the address where you are staying if you are not at home, as the company’s work rules describe. Flie records nothing about illness.',
  'absenceReview.title': 'Time-off requests',
  'absenceReview.pending': 'Waiting for an answer',
  'absenceReview.none': 'No requests are waiting.',
  'absenceReview.approvedUpcoming': 'Approved and not yet over',
  'absenceReview.conflicts':
    'Overlaps planned shifts. Approving removes them from the plan; to keep them, move them on the plan first:',
  'absenceReview.partTimeHint':
    'For a part-time worker, the social inspection expects a deviation from the work schedule to be in the deviation document, signed by the worker each time, or in an equivalent time-registration system (SIOD checklist; the legal article was not read). Flie does not provide that document.',
  'absenceReview.constructionCatchUp':
    'Construction catch-up rest (PC 124: rest under royal decree no. 213 or a PC 124 collective agreement on working-time reduction). Leave it off for rest under the Labour Act or the Public Holidays Act, or under another working-time-reduction scheme. The payroll file names the kind.',
  'absenceReview.published':
    'A shift removed from the draft is still in the published plan. Publish after approving so the worker sees it gone.',
  'absenceReview.refuseReason': 'Reason for refusing (optional)',
  'absenceReview.cancelReason': 'Reason for cancelling',
  'absenceReview.noReason': 'No reason given',
  'absenceReview.approve': 'Approve',
  'absenceReview.refuse': 'Refuse',
  'absenceReview.cancel': 'Cancel approval',
  'absenceReview.approveFor': 'Approve the request of {name}',
  'absenceReview.approveRemove': 'Approve and remove the shifts',
  'absenceReview.approveRemoveFor':
    'Approve the request of {name} and remove the overlapping shifts',
  'absenceReview.refuseFor': 'Refuse the request of {name}',
  'absenceReview.cancelFor': 'Cancel the approved request of {name}',
  'absenceReview.approved': 'Approved. The days are now on the plan.',
  'absenceReview.approvedRemoved':
    'Approved. The days are on the plan and the overlapping shifts are removed; publish the plan to update what workers see.',
  'absenceReview.refused': 'Refused.',
  'absenceReview.cancelledDone': 'Approval cancelled. The days are off the plan.',
  'absenceReview.namedDays': 'In the company calendar, not counted as holiday days: {days}.',
  'absenceReview.rowTitle': 'Holiday in a row, {year}',
  'absenceReview.noWeek':
    'Flie sees no approved holiday of 7 calendar days in a row in {year} for: {names}.',
  'absenceReview.noSummer':
    'Flie sees no approved holiday of 14 calendar days in a row between 1 May and 31 October {year} for: {names}.',
  'absenceReview.rowAll':
    'Flie sees an approved holiday of 7 calendar days in a row in {year}, and one of 14 between 1 May and 31 October, for everyone on the plan.',
  'absenceReview.rowHint':
    'One week in a row is guaranteed in every case; between 1 May and 31 October, two weeks, or three for a worker under 18 at the end of last year, unless the worker asks otherwise (royal decree of 30 March 1967, art. 64). Flie records no date of birth, so it names both lengths. Counting a week as 7 calendar days is Flie’s choice, not the decree’s: Saturdays, Sundays and company days off between holiday days do not break the row, the building holiday counts as holiday, and parts of days do not count. Holiday agreed outside Flie, a worker’s own wish and a worker with fewer days all look the same here. An AI reading of the texts, not legal advice.',
  'absenceReview.yearEnd':
    'The year’s holiday is taken by 31 December. Days not taken because of illness, an accident, maternity rest or another cause listed in art. 64, 1°/1 are to be taken within 24 months after the end of the holiday year.',
  'error.overlapping-request': 'You already asked for time off that overlaps these days.',
  'error.from-request': 'This absence comes from an approved request. Cancel the request instead.',
  'error.already-started': 'This time off has started. Ask an administrator to change it.',
  'error.absence-over': 'This time off is over and can no longer be cancelled.',
  'erase.blocker.active-vehicle-assignment': 'A vehicle is still assigned to them.',
  'vehicles.title': 'Vehicles',
  'vehicles.hint':
    'Company vehicles and who drives them. A vehicle is with one person a day: to hand it over, end their assignment and assign the next person from a later day.',
  'vehicles.add': 'Add a vehicle',
  'vehicles.label': 'Name',
  'vehicles.plate': 'Plate (optional)',
  'vehicles.unit': 'Odometer unit',
  'vehicles.unitHint': 'The unit cannot be changed later.',
  'vehicles.km': 'Kilometres',
  'vehicles.mi': 'Miles',
  'vehicles.list': 'Company vehicles',
  'vehicles.none': 'No vehicles yet.',
  'vehicles.noReading': 'No trips yet',
  'vehicles.lastReading': 'Last reading {reading} {unit}',
  'vehicles.archived': 'Archived',
  'vehicles.unassigned': 'Not assigned to anyone.',
  'vehicles.endFor': 'End the use of {vehicle} by {name}',
  'vehicles.handover':
    'To hand it over, end the current use first. The next person can start on the same day; each then records their own trips.',
  'vehicles.assignTo': 'Assign {vehicle} to',
  'vehicles.chooseWorker': 'Choose a worker',
  'vehicles.startsOn': 'From',
  'vehicles.assign': 'Assign',
  'vehicles.added': 'Vehicle added.',
  'vehicles.assigned': 'Vehicle assigned.',
  'vehicles.ended': 'Assignment ended.',
  'vehicles.archivedDone': 'Vehicle archived.',
  'vehicles.restored': 'Vehicle restored.',
  'vehicles.error.overlapping':
    'Someone already has this vehicle on one of those days. End their assignment first. It can go to somebody else from that last day on.',
  'vehicles.error.assigned':
    'This vehicle is still assigned. End the assignment before archiving it.',
  'vehicles.error.archived': 'This vehicle is archived. Restore it first.',
  'vehicles.error.label': 'Give the vehicle a name of up to 80 characters.',
  'vehicles.error.plate': 'A plate has at most 20 characters.',
  'trips.title': 'Trips',
  'trips.scopeAll': 'Every trip recorded in the company.',
  'trips.scopeSupervisor': 'Your own trips, and those linked to a site you supervise that day.',
  'trips.scopeOwn': 'Your own trips.',
  'trips.ownCorrections':
    'You can correct your own trips up to 7 days back. What you recorded first stays visible.',
  'trips.period': 'Period',
  'trips.from': 'From',
  'trips.to': 'To',
  'trips.show': 'Show',
  'trips.download': 'Download CSV',
  'trips.downloaded': 'The CSV file was made on this device from the trips shown.',
  'trips.list': 'Trips in this period',
  'trips.count': '{count} trips',
  'trips.readings': '{start} to {end}',
  'trips.recorded': 'Recorded as {start} to {end}',
  'trips.corrected': 'Corrected',
  'trips.correctionBy': 'Corrected by {name}: {reason}',
  'trips.correct': 'Correct readings',
  'trips.correctLabel': 'Correct the readings of {vehicle} on {date}',
  'trips.startReading': 'Start reading',
  'trips.endReading': 'End reading',
  'trips.reason': 'Reason',
  'trips.saveCorrection': 'Save correction',
  'trips.correctionSaved': 'Correction saved. The recorded readings are kept.',
  'trips.none': 'No trips in this period.',
  'trips.purpose.site': 'Site travel',
  'trips.purpose.supplies': 'Supplies',
  'trips.purpose.client': 'Client visit',
  'trips.purpose.other': 'Other',
  'trips.cardTitle': 'Mileage',
  'trips.vehicle': 'Vehicle',
  'trips.startReadingUnit': 'Odometer at start ({unit})',
  'trips.endReadingUnit': 'Odometer at end ({unit})',
  'trips.distance': 'Distance: {distance} {unit}',
  'trips.date': 'Date',
  'trips.purpose': 'Purpose',
  'trips.site': 'Site',
  'trips.inspectionUntil': '{vehicle}: inspection certificate valid until {date}.',
  'trips.inspectionEnded': '{vehicle}: inspection certificate ended on {date}. Ask the office.',
  'trips.open': 'Enter a trip',
  'trips.record': 'Record trip',
  'trips.myTrips': 'My trips',
  'trips.recordedDone': 'Trip recorded: {distance} {unit}.',
  'trips.reviewLink': 'Trips and mileage export',
  'trips.error.overlapping-trip': 'These readings overlap another trip of this vehicle.',
  'trips.error.reading-out-of-order':
    'These readings do not fit the trips of other days: the odometer cannot go back.',
  'trips.error.vehicle-not-assigned': 'This vehicle is not assigned to you on that day.',
  'trips.error.nothing-to-correct': 'The readings are unchanged.',
  'trips.error.too-many-trips': 'Too many trips for one export. Choose a shorter period.',
  'trips.error.in-the-future': 'A trip cannot be recorded for a later day.',
  'trips.error.too-old':
    'Trips can be recorded up to 7 days back. An administrator can still record this one for you, on Trips.',
  'trips.error.not-held': 'That worker did not hold this vehicle on that day.',
  'trips.missedTitle': 'Record a missed trip',
  'trips.missedIntro':
    'For a trip a worker could not record in time. You are kept as who recorded it, with your reason.',
  'trips.worker': 'Worker',
  'trips.missedReason': 'Why it is recorded now',
  'trips.missedSaved': 'Trip recorded for {name}.',
  'trips.recordedLate': 'Recorded later by an administrator: {reason}',
  'trips.error.office-trip':
    'The office recorded or corrected this trip. Ask an administrator to change it.',
  'trips.error.no-worker': 'Your account is not linked to a worker record.',
  'trips.error.before-start': 'The end reading is below the start reading.',
  'trips.error.too-long': 'More than 2,000 in one trip. Check the readings.',
  'trips.error.not-assigned-to-site': 'You are not assigned to that site on that day.',
  'trips.error.reason': 'Give a reason of at least 3 characters.',
  'trips.error.range': 'Choose a period of at most a year.',
  'payroll.title': 'Payroll export',
  'payroll.open': 'Payroll export',
  'payroll.intro':
    "Approved hours and approved leave of a week, as lines with your payroll provider's codes. The file is built on this device and checked against the approved figures before you can download it.",
  'payroll.exportTitle': 'Export this week',
  'payroll.versionChoice': 'Mapping version',
  'payroll.versionInForce': 'The version in force for this week',
  'payroll.versionOption': 'Version {version}, from {date}',
  'payroll.inForce': 'Mapping version {version} ({format}), in force from {date}.',
  'payroll.noMapping':
    'No payroll mapping is in force for this week, so the file has no codes. You can still download it and fill the codes in your payroll software, or save a version below.',
  'payroll.heldBack': 'Not in the file because their hours are not approved yet: {names}.',
  'payroll.missing':
    'These kinds of hours have no code in mapping version {version}: {kinds}. Their lines are in the file with an empty code; fill it in your payroll software.',
  'payroll.nothing': 'Nothing approved to export for this week.',
  'payroll.reconciliation': 'Reconciliation',
  'payroll.person': 'Person',
  'payroll.kind': 'Kind',
  'payroll.approved': 'Approved',
  'payroll.inFile': 'In the file',
  'payroll.difference': 'Difference',
  'payroll.rowMatches': 'matches',
  'payroll.matches': 'The file matches the approved hours and leave to the minute.',
  'payroll.differs':
    'Totals that differ from the approved figures: {count}. The file cannot be downloaded yet. Reload the page; if a total still differs, open the week in Hours and check the rows in bold.',
  'payroll.download': 'Download payroll file',
  'payroll.downloadHint':
    'One line per person, day and kind of hours, in exact hours and minutes, with the mapping version on every line. For worked hours, further columns give the minutes above 8 and 9 hours a day, the minutes after 40 hours in the week, whether the day is a Saturday, a Sunday or a public holiday in your calendar, and the minutes worked between 20:00 and 22:00 and between 22:00 and 6:00. Work past midnight counts on the day it started. The night minutes are empty for weeks approved before Flie kept them. They are facts: whether they are overtime or earn a supplement is for your payroll office.',
  'payroll.daysOffHint':
    'A day of an approved holiday that the company calendar marks as a public holiday gets a public-holiday line, and a collective rest day gets a rest-day line for a worker marked as a PC 124 blue-collar worker, with the same minutes; the day_off column names the day. A building-holiday day stays a holiday line. The minutes are the time asked for, not counted holiday days.',
  'payroll.factsHint':
    'On a day with worked hours, the last two columns repeat the hours with a sector supplement and the travel you recorded.',
  'payroll.factsLeftOut':
    'Hours with a supplement or travel were recorded for a day without approved hours in this file, so they are not in it: {days}.',
  'payroll.restDaysKept':
    'Collective rest days inside the approved holiday of a worker not marked as a PC 124 blue-collar worker stay holiday lines, named in the day_off column, for your payroll office to decide: {days}.',
  'payroll.monthTitle': 'Whole month',
  'payroll.monthField': 'Month',
  'payroll.monthDownload': 'Download the file for the month',
  'payroll.monthHint':
    "Built on this device from each week of the month, every week checked as above. A week that runs into the next or previous month is cut at the month's edge.",
  'payroll.monthNotReady':
    'Not ready yet: the weeks starting {weeks}. Open each of those weeks above to see what is missing.',
  'payroll.monthEmpty': 'No approved hours or leave in this month yet.',
  'payroll.monthWithoutCode':
    'Lines without a code, in the weeks starting {weeks}, have an empty code: fill it in your payroll tool.',
  'payroll.monthReady': 'File built with {n} lines.',
  'payroll.periodTitle': 'Pay period',
  'payroll.periodPresets': 'Presets',
  'payroll.periodFirst': '1st to 15th of the month',
  'payroll.periodSecond': '16th to the end of the month',
  'payroll.periodFrom': 'First day of the period',
  'payroll.periodTo': 'Last day of the period',
  'payroll.periodRange': 'From {from} to {to}: {n} days.',
  'payroll.periodInvalid': 'Choose a first day and a last day on or after it.',
  'payroll.periodGap':
    "This period is longer than {max} days; the file still builds. Payments to workers other than white-collar employees are at most sixteen days apart (Act of 12 April 1965, art. 9). An advance with a monthly settlement is one way to meet this. The pay day comes from a collective agreement or, as the PC 124 agreements read here leave it, from the company's work rules, for which the Act sets a ceiling of the seventh working day after the period. Flie records no payment dates, so it does not check the gap or the pay day.",
  'payroll.periodDownload': 'Download the file for the pay period',
  'payroll.periodHint':
    "Built on this device from each week that overlaps the period, every week checked as above; a week that crosses the period's edge gives only its days inside the period.",
  'payroll.periodCatchUp':
    'Minutes stay on the day they were worked. Hours a worker takes as catch-up rest are paid when the rest is granted (royal decree no. 213, art. 7); your payroll office applies this. For Saturday hours the 50% supplement is still paid when the hours are worked.',
  'payroll.periodEmpty': 'No approved hours or leave in this period yet.',
  'payroll.wageLink': 'Wage categories per worker',
  'payroll.travelLink': 'Daily travel per worker',
  'payroll.withoutWage':
    'No wage category recorded on some days for: {names}. Their lines stay in the file with an empty wage_category column.',
  'payroll.withoutWageLink': 'Record categories',
  'payroll.agencyLink':
    'Agency invoices: compare the hours agencies invoice with the approved hours',
  'payroll.weatherLink': 'Hours lost to weather stops, per month',
  'agency.title': 'Agency invoices',
  'agency.hint':
    'Type the hours each worker’s line on a temporary work agency’s invoice lists, then compare them with the hours approved in Flie and accept or dispute each difference with a note. When an agency engaged somebody for part of the week, Flie compares only the hours on those days.',
  'agency.backToPayroll': 'Back to the payroll export',
  'agency.openDifferences': 'Lines with a difference not decided yet: {count}.',
  'agency.noWorkers': 'This agency placed nobody with the company this week.',
  'agency.reference': 'Invoice number or reference',
  'agency.tableOf': 'Hours of {agency}',
  'agency.worker': 'Worker',
  'agency.approved': 'Approved in Flie',
  'agency.ofWeek': 'of {hours} in the week; the other days are not this agency’s',
  'agency.invoiced': 'On the invoice',
  'agency.difference': 'Difference',
  'agency.decision': 'Decision',
  'agency.decision.open': 'To decide',
  'agency.decision.accepted': 'Accepted',
  'agency.decision.disputed': 'Disputed',
  'agency.ended': 'engagement ended on {date}',
  'agency.hoursFor': 'Hours on the invoice for {name}',
  'agency.saveLines': 'Save the invoice’s hours',
  'agency.decidedBy': '{name} on {date}',
  'agency.decidedOnOther':
    'Decided when {hours} was approved; the approved hours have changed since. Decide again.',
  'agency.nothingApproved': 'nothing',
  'agency.decideFor': 'Decision on the hours of {name}',
  'agency.note': 'Note (needed to dispute)',
  'agency.noteNeeded': 'To dispute, write why in at least 3 characters.',
  'agency.accept': 'Accept',
  'agency.dispute': 'Dispute',
  'agency.decideAgain': 'Decide again',
  'agency.withdraw': 'Withdraw line',
  'agency.withdrawFor': 'Withdraw the invoice line of {name}',
  'agency.noAgencies': 'No employer is marked as a temporary work agency yet.',
  'agency.which': 'Temporary work agencies',
  'agency.whichHint':
    'Tick each employer that is a temporary work agency. Its workers are recorded under the agency as employer, with the dated engagement, on Workers.',
  'agency.noEmployers': 'There are no other employers yet. Add the agency on Workers.',
  'agency.check.one-day':
    '{name} was engaged for one day only, {date}. A contract for a single day is not allowed (PC 124 agreement, art. 11). Is that right?',
  'agency.check.six-months':
    '{name} has been here through an agency since {since} without a break. For a temporary increase in work, 6 months is the limit: until {date} (PC 124 agreement, art. 11).',
  'agency.check.former':
    '{name} worked for your own company until {date}. If you dismissed them in the 12 months before the request, they may not come back as an agency worker (PC 124 agreement, art. 13).',
  'agency.limits': 'Before you ask for agency workers',
  'agency.limits.cases':
    'Agency work is allowed in construction in three cases only: to replace a permanent worker who is unfit for work, for a temporary increase in work, and for a vacancy (PC 124 agreement of 4 December 2014, art. 3).',
  'agency.limits.union':
    'Involve the union delegation first. An increase in work needs the consent of its majority; for a vacancy it is informed and consulted; for a replacement it is informed. Without a delegation, the agency reports an increase in work to the social fund for agency work (agreement, arts. 4 to 6).',
  'agency.limits.agency':
    'Use only an agency recognised for construction, and only if no withholding duty applies to your company (agreement, arts. 7 and 8).',
  'agency.limits.unemployment':
    'During temporary unemployment for lack of work or bad weather, agency workers may not do the work your workers on temporary unemployment normally do (Act of 24 July 1987, art. 1, § 2, 1°; PC 124 agreement of 4 December 2014, art. 12).',
  'agency.limits.dismissal':
    'For 6 months after a collective dismissal, the company may not use agency workers (agreement, art. 12).',
  'agency.limits.former':
    'Someone your company dismissed in the 12 months before the request may not come back as an agency worker (agreement, art. 13).',
  'agency.limits.length':
    'A contract for a single day is not allowed. For a temporary increase in work, one agency worker may stay at most 6 months, and a company with more than 10 workers may use at most 10% of last year’s workable days (agreement, arts. 10 and 11).',
  'agency.limits.user':
    'While an agency worker works for you, your company answers for the labour rules at the workplace, such as working time, public holidays and work rules (Act of 24 July 1987, art. 19).',
  'agency.limits.sanction':
    'If these rules are broken, the agency worker can count as permanently employed by your company, and your company may not use agency work for 12 months (agreement, art. 15).',
  'agency.limits.source':
    'Reminders for construction (PC 124), not checks: Flie does not record why you ask for an agency worker. Whether the agreement changed after 2015 was not verified. Not validated by a specialist.',
  'agency.notes':
    'Flie keeps the invoice’s reference and the hours you type, never a copy of the invoice. Receiving invoices over Peppol comes later. Official attendance registrations for an agency worker use the number recorded for the agency under Official numbers; ask your adviser whether yours should name the agency. In construction (PC 124) the user company must see that an agency worker can show a safety pass for at least 16 hours of safety training, unless an exception applies (PC 124 agreement of 4 December 2014, art. 3). An AI reading, not legal advice.',
  'agency.noTime': 'No time recorded',
  'agency.notApproved': 'Not approved yet',
  'agency.matches': 'Matches',
  'agency.referenceNeeded': 'Type the invoice’s number or reference first.',
  'agency.hoursWrong': 'The hours for {name} are not a number of hours, such as 38, 38,5 or 37:30.',
  'agency.nothingTyped': 'Type the hours of at least one worker.',
  'agency.refused.not-an-agency': 'This employer is not marked as a temporary work agency.',
  'agency.refused.no-agency-engagement': 'This worker was not engaged by the agency in this week.',
  'agency.refused.line-exists':
    'This worker already has a line for this agency and week. Withdraw it first to type it again.',
  'agency.refused.stale-approval':
    'The approved hours changed while you looked. Check the line again and decide.',
  'agency.refused.stale-version':
    'Someone changed this line meanwhile. It now shows what is stored.',
  'agency.refused.withdrawn': 'This line was withdrawn.',
  'agency.refused.own-company': 'Your own company cannot be a temporary work agency.',
  'payroll.kind.worked': 'Hours worked',
  'payroll.kind.public-holiday': 'Public holiday inside a holiday',
  'payroll.kind.rest-day': 'Rest day inside a holiday (PC 124)',
  'payroll.kind.construction-catch-up-rest': 'Construction catch-up rest (PC 124)',
  'payroll.kind.weather-stop': 'Bad-weather stop after work started (construction)',
  'payrollChanges.title': 'Changed after payroll got it',
  'payrollChanges.intro':
    'These weeks are marked as given to payroll, and something the file also holds was added or removed afterwards. Tell your payroll office, for example with a new file. Flie sends nothing.',
  'payrollChanges.category': 'wage category',
  'payrollChanges.travel': 'daily travel',
  'payrollChanges.supplement': 'hours with a supplement',
  'payrollChanges.leave': 'approved leave',
  'payrollChanges.week': 'Week of {from}',
  'payrollChanges.weeks': '{count} weeks, from the week of {from} to the week of {to}',
  'payrollChanges.open': 'Open the week',
  'payrollChanges.openOne': 'Open the first changed week of {name}',
  'payrollChanges.told': 'Payroll knows',
  'payrollChanges.toldOne': 'Payroll knows the changes of {name}',
  'payrollChanges.saved': 'Noted: payroll knows the changes of {name}.',
  'payrollChanges.stale':
    'A week was reopened or approved again in the meantime, so nothing was noted. Reload the page.',
  'payrollGiven.title': 'Given to payroll',
  'payrollGiven.count':
    '{given} of the {total} approved weeks in this file are marked as given to payroll.',
  'payrollGiven.open': 'Not marked: {names}.',
  'payrollGiven.changed':
    'Reopened after it was given to payroll: {names}. Payroll may still have the earlier hours; tell them what changed.',
  'payrollGiven.mark': 'Mark this week as given to payroll',
  'payrollGiven.markPeriod': 'Mark as given to payroll: {count} approved weeks',
  'payrollGiven.unmark': 'Take the mark away',
  'payrollGiven.marked': 'Marked as given to payroll.',
  'payrollGiven.unmarked': 'The mark is taken away.',
  'payrollGiven.weekChanged':
    'A week was reopened or approved again in the meantime, so nothing was marked. Reload the page and download the file again.',
  'payrollGiven.hint':
    'Press this after you handed the file over; downloading it marks nothing. The page for a worker who leaves then lists the weeks without a mark.',
  'payrollGiven.periodHint':
    'Press this after you handed the file over. It marks every week that ends in this period. A week that runs on after it is marked with the next file.',
  'payrollCheck.title': 'Try the codes with an example',
  'payrollCheck.intro':
    'Flie makes a file of one invented week, with three people who do not exist and every kind of hours. Have your payroll program or payroll office read it as a test, without paying anyone, before you send real hours.',
  'payrollCheck.which': 'Which codes?',
  'payrollCheck.form': 'The codes in the form above, not saved yet',
  'payrollCheck.broken':
    'Flie’s own example does not add up. Do not use this file; report the fault.',
  'payrollCheck.shared':
    'One code for several kinds: {codes}. Payroll cannot tell those hours apart by code.',
  'payrollCheck.without':
    'No code: {kinds}. These lines are in the file with an empty code. Leave it so if you never use them.',
  'payrollCheck.download': 'Download the example file',
  'payrollCheck.type':
    'Then type the hours payroll read for each code, such as 36:32 or 36.53. Flie compares them and keeps nothing.',
  'payrollCheck.row': '{code}: {hours} expected',
  'payrollCheck.same': 'The same.',
  'payrollCheck.different': 'Different. Check this code with your payroll office.',
  'payrollCheck.unreadable': 'Type hours such as 36:32 or 36.53.',
  'payrollCheck.differs': 'Codes with other hours than the example: {count}.',
  'payrollCheck.allSame': 'Payroll read every code as in the example.',
  'payrollCheck.progress': '{done} of {total} compared and the same.',
  'payrollCheck.wholeDay':
    'A whole day of leave is 24:00 in the file, with “yes” in the column whole_day. If payroll reads it as 24 hours to pay, ask your payroll office how it wants whole days.',
  'payrollCheck.limits':
    'The example shows whether the codes and hours arrive. It does not show whether the pay is right.',
  'payroll.mappingTitle': 'Payroll mapping',
  'payroll.mappingIntro':
    "Enter the code your payroll provider uses for each kind of hours; Flie knows no provider's codes. A saved version never changes: to change a code, save a new version from a later Monday.",
  'payroll.versions': 'Versions',
  'payroll.noVersions': 'No mapping saved yet.',
  'payroll.versionLine': 'Version {version} · from {date} · {format}',
  'payroll.notMapped': 'not mapped',
  'payroll.newVersion': 'New version',
  'payroll.effectiveFrom': 'In force from',
  'payroll.effectiveHint': 'A Monday after the latest version starts.',
  'payroll.formatName': 'Name of the payroll format',
  'payroll.codes': 'Codes',
  'payroll.codeHint':
    'Up to 20 letters, digits, dots, underscores, hyphens or slashes, starting with a letter or digit. Leave a kind empty if you do not use it.',
  'payroll.save': 'Save as new version',
  'payroll.saved': 'Version {version} saved.',
  'payroll.notMonday': 'Choose a Monday.',
  'payroll.notAfterLatest': 'Choose a Monday after the latest version starts.',
  'payroll.noCodes': 'Enter at least one code.',
  'payroll.badCode':
    'A code has at most 20 letters, digits, dots, underscores, hyphens or slashes, and starts with a letter or digit.',
  'payroll.badName': 'Enter a name of at most 60 characters.',
  'payroll.staleVersion':
    'Someone saved another version in the meantime. The list is up to date now; check it and save again.',
  'scope.region': 'Region: {region}',
  'scope.noRegion': 'No region recorded',
  'scope.region.flanders': 'Flanders',
  'scope.region.brussels': 'Brussels-Capital',
  'scope.region.wallonia': 'Wallonia',
  'scope.value': 'contract value {amount} excluding VAT',
  'scope.noValue': 'no contract value recorded',
  'scope.role.main-contractor': 'main contractor',
  'scope.role.subcontractor': 'subcontractor',
  'scope.noRole': 'place in the chain not recorded',
  'scope.levels0': 'no subcontractors',
  'scope.levels1': 'one level of subcontractors',
  'scope.levels2': 'two or more levels of subcontractors',
  'scope.noLevels': 'subcontracting not recorded',
  'scope.priorNotice': 'works need a prior notice',
  'scope.noPriorNoticeNeeded': 'works need no prior notice',
  'scope.noPriorNotice': 'prior notice not recorded',
  'scope.project': 'Project: {facts}',
  'scope.changed.declaration': 'declaration of works',
  'scope.changed.ciaoStart': 'CIaO start date',
  'scope.changed.region': 'region',
  'scope.changed.project': 'project',
  'scope.changed.value': 'contract value',
  'scope.changed.chain': 'subcontracting chain',
  'scope.changed.priorNotice': 'prior notice',
  'compliance.changed': 'Changed since it was kept: {facts}.',
  'compliance.changedRule': 'The rule or its result changed since it was kept.',
  'region.title': 'Country and region',
  'region.hint':
    'A regional rule applies only once the site’s region is recorded. Until then it shows as unknown.',
  'region.label': 'Region of this site',
  'region.unknown': 'Not recorded',
  'region.save': 'Save',
  'region.saved': 'Region saved.',
  'region.cleared': 'Region removed.',
  'region.country': 'Country of this site',
  'region.abroad':
    'A site outside Belgium has no Belgian region. Flie’s obligations are written for sites in Belgium, so none are shown for it; the ready-to-start check asks whether your own workers planned here have a Belgian A1 certificate recorded.',
  'region.savedAbroad': 'Country saved.',
  'projectScope.title': 'Contract and chain',
  'projectScope.hint':
    'The declaration of works reads these facts, with the chain of companies below when it is recorded. Until one is recorded, a rule that needs it stays unknown.',
  'projectScope.value': 'Contract value excluding VAT (€)',
  'projectScope.valueHint':
    'The total of every contract you have for the works on this site, excluding VAT; for ongoing work without a fixed end, the yearly amount (RSZ’s guidance). Do not split one job into several projects.',
  'projectScope.priorNoticeHint':
    'Yes for a site of more than 30 working days with more than 20 workers at once, or more than 500 man-days, for high-risk work over more than five working days, for asbestos removal, or for the first use of biological agents of groups 2 to 4. Hyperbaric work and work with ionising radiation are high-risk work (art. 26). Whether other work needs a notice is unknown: ask FOD WASO. Not sure: leave it not recorded.',
  'projectScope.role': 'Your company is',
  'projectScope.levels': 'Subcontracting below your company',
  'projectScope.priorNotice': 'The works need a prior notice under the Welfare Act',
  'projectScope.yes': 'Yes',
  'projectScope.no': 'No',
  'projectScope.notRecorded': 'Not recorded',
  'projectScope.save': 'Save',
  'projectScope.saved': 'Saved.',
  'projectScope.valueInvalid':
    'Enter an amount from 0 to 10 billion euro, with at most two decimals.',
  'complianceSettings.title': 'Compliance records',
  'complianceSettings.supervisorsSeeContractValue':
    'Supervisors see the contract value of their projects',
  'complianceSettings.supervisorsHint':
    'On the Obligations card, among the facts each of their sites was evaluated with. Administrators always see it.',
  'complianceSettings.exportIncludesEvidence':
    'A person’s data export lists the evaluations they kept as evidence',
  'complianceSettings.exportHint':
    'Also those they recorded a status on, with the site, day, obligation, status and reference.',
  'complianceSettings.saved': 'Saved.',
  'payroll.agencyChoice.leave-out':
    'Agency workers: days paid by a temporary work agency are left out of this file and listed below. This is the company’s choice under Settings; confirm it with your payroll office.',
  'payroll.agencyChoice.mark':
    'Agency workers: days paid by a temporary work agency are in this file, with the agency in an extra “agency” column, and listed below. This is the company’s choice under Settings; confirm it with your payroll office.',
  'payroll.agencyChoice.include':
    'Agency workers: days paid by a temporary work agency are in this file like any other day. This is the company’s choice under Settings; confirm it with your payroll office.',
  'payroll.agencyTitle': 'Paid by a temporary work agency',
  'payroll.agencyIntro.leave-out':
    'The agency is their employer and pays them, so these hours are not in the payroll file. Compare them with the agency’s invoice.',
  'payroll.agencyIntro.mark':
    'The agency is their employer and pays them. These hours are in the file, marked with the agency, so your payroll office can tell them apart.',
  'payroll.agencyName': 'Agency',
  'payroll.agencyDays': 'Days',
  'payroll.agencyHours': 'Hours',
  'payroll.agencyOnly': 'only with the agency this week',
  'payroll.agencyNotApproved': 'not approved yet',
  'payroll.agencyLeftOut': 'Hours of days paid by an agency are in neither column.',
  'payrollSettings.title': 'Payroll file',
  'payrollSettings.agencyWorkers': 'Agency workers in the payroll file',
  'payrollSettings.choice.leave-out':
    'Leave them out and list them as paid by the agency (default)',
  'payrollSettings.choice.mark': 'Include them, with the agency in an extra column',
  'payrollSettings.choice.include': 'Include them like any other worker',
  'payrollSettings.hint':
    'A temporary work agency is the employer of the workers it places with you, and pays them. The choice applies to each day a worker’s engagement is with an agency. Ask your payroll office which file it expects before you change it; the payroll page shows the choice in force.',
  'payrollSettings.saved': 'Saved.',
  'chain.agencyGuidance':
    'Temporary agency workers: an agency that makes workers available is a subcontractor of the company that uses them for art. 30bis (Act of 27 June 1969, art. 30bis § 1, 4°), so the agency belongs in this chain. Whether official attendance registrations under the agency’s company number are accepted has not been tested in the official simulation yet.',
  'chain.agencySource': 'RSZ: who registers presence (Checkinatwork, in Dutch)',
  'agency.chainGuidance':
    'Under the PC 124 agreement of 4 December 2014, art. 7, a construction temporary work agency is, for art. 30bis of the Act of 27 June 1969, a subcontractor of the construction company that uses its workers; RSZ’s guidance says the same for the declaration of works. So the agency may need to appear in a project’s chain of companies (under Projects). Art. 31octies of the Welfare Act puts the presence-registration duties on the user company. Whether official attendance registrations under the agency’s company number are accepted has not been tested in the official simulation yet.',
  'agency.chainSource': 'RSZ: who registers presence (Checkinatwork, in Dutch)',
  'scope.valueHidden': 'contract value not shown to supervisors',
  'customers.title': 'Customers',
  'customers.intro':
    'Customers sign in to see the visits you confirm on their projects. They never see workers, hours or costs.',
  'customers.add': 'Add a customer',
  'customers.name': 'Name',
  'customers.email': 'Email address',
  'customers.emailHint': 'For your office to contact them. It is never used to sign in.',
  'customers.create': 'Add customer',
  'customers.list': 'Customers',
  'customers.count': '{count} customers',
  'customers.none': 'No customers yet.',
  'customers.signedIn': 'Has signed in',
  'customers.notSignedIn': 'Has not signed in yet',
  'customers.invitationPending': 'Invitation waiting, until {date}',
  'customers.invite': 'Create invitation',
  'customers.inviteAgain': 'New invitation',
  'customers.inviteReady':
    'Send this link to {name} yourself; Flie sends no email. It works once and expires in 7 days. It is shown only now.',
  'customers.inviteLink': 'Invitation link for {name}',
  'customers.revoke': 'Revoke invitation',
  'customers.edit': 'Edit',
  'customers.editFor': 'Edit {name}',
  'customers.deactivate': 'Deactivate',
  'customers.confirmDeactivate':
    'Deactivate {name}? They are signed out everywhere and their invitation stops working.',
  'customers.projects': 'Projects',
  'customers.noProjects': 'No projects yet.',
  'customers.grant': 'Give access to a project',
  'customers.grantFor': 'Give {name} access to a project',
  'customers.project': 'Project',
  'customers.startsOn': 'From',
  'customers.endsOn': 'Until (optional)',
  'customers.grantButton': 'Give access',
  'customers.endAccess': 'End access of {name} to {project}',
  'customers.gone': 'This no longer exists. The list now shows the latest state.',
  'customers.reactivateHint':
    'Deactivated overnight once no project access is left, or by you. Giving access that runs today or later makes them active again, and they sign in as before.',
  'customers.grantAgain': 'Give access again',
  'customers.exportData': 'Export data',
  'customers.exportDataFor': 'Export all data held about {name}',
  'customers.erase': 'Erase',
  'customers.eraseFor': 'Erase {name}',
  'customers.eraseExplain':
    'Their name becomes a neutral label. Their email address, sign-in, invitations, project access and “I can’t be there” notes are deleted. Visits stay with your records. This cannot be undone.',
  'customers.eraseConfirmLabel': 'Type {name} to confirm',
  'customers.eraseConfirm': 'Erase permanently',
  'customers.eraseMismatch': 'The name you typed does not match.',
  'customers.eraseActive': 'Deactivate this customer first.',
  'customers.erased': 'Erased',
  'customers.eraseDone': 'Erased. The record is now {label}.',
  'visits.title': 'Customer visits',
  'visits.intro':
    'Once you confirm a visit, the customer sees its date, morning or afternoon and what to prepare. Never who comes or for how long.',
  'visits.none': 'No visits yet.',
  'visits.window': 'Time of day',
  'visits.window.morning': 'morning',
  'visits.window.afternoon': 'afternoon',
  'visits.window.day': 'whole day',
  'visits.slot': '{date}, {window}',
  'visits.state.planned': 'Planned',
  'visits.state.confirmed': 'Confirmed',
  'visits.state.done': 'Done',
  'visits.state.cancelled': 'Cancelled',
  'visits.notShown': 'not shown to the customer yet',
  'visits.movedFrom': 'Moved from {slot}',
  'visits.prepare': 'What to prepare',
  'visits.flag': '{name} can’t be there',
  'visits.resolve': 'Mark as handled',
  'visits.confirm': 'Confirm',
  'visits.done': 'Mark done',
  'visits.move': 'Move',
  'visits.moveFor': 'Move the visit of {slot}',
  'visits.newDate': 'New date',
  'visits.editNote': 'Edit note',
  'visits.editNoteFor': 'Edit what to prepare for {slot}',
  'visits.cancel': 'Cancel visit',
  'visits.cancelFor': 'Cancel the visit of {slot}',
  'visits.confirmCancel': 'Cancel the visit of {slot}? The customer sees it as cancelled.',
  'visits.add': 'Add a visit',
  'visits.site': 'Site',
  'visits.date': 'Date',
  'visits.note': 'What to prepare (optional)',
  'visits.noteHint':
    'The customer reads this, for example “Please move the car from the driveway.”',
  'visits.showCustomer': 'Show to the customer',
  'visits.addPlanned': 'Not yet: planned',
  'visits.addConfirmed': 'Yes: confirmed',
  'visits.addButton': 'Add visit',
  'visits.gone': 'This visit no longer exists. The list now shows the latest state.',
  'customerArea.title': 'Your visits',
  'customerArea.intro': 'When {company} comes, and what to prepare.',
  'customerArea.noProjects': 'There is nothing to show yet. {company} will add your project.',
  'customerArea.noVisits': 'No visits are confirmed yet.',
  'customerArea.slot': '{date} {window}',
  'customerArea.window.morning': 'in the morning',
  'customerArea.window.afternoon': 'in the afternoon',
  'customerArea.window.day': 'all day',
  'customerArea.state.confirmed': 'Confirmed',
  'customerArea.state.done': 'Done',
  'customerArea.state.cancelled': 'Cancelled',
  'customerArea.movedFrom': 'Moved from {from} to {to}.',
  'customerArea.prepare': 'Please prepare',
  'customerArea.cantBeThere': 'I can’t be there',
  'customerArea.flagNote': 'A short note for the office',
  'customerArea.flagHint':
    'For example when you are available instead. The visit stays as it is until the office changes it.',
  'customerArea.flagSend': 'Tell the office',
  'customerArea.flagged': 'The office was told on {date} that you can’t be there:',
  'customerArea.flagAlready': 'You already told the office about this visit.',
  'customerArea.gone': 'This visit can no longer be changed. The list now shows the latest state.',
  'customerInvite.title': 'Follow your project with {company}',
  'customerInvite.body': '{company} invited {name} to see when the team comes and what to prepare.',
  'customerInvite.expires': 'This invitation can be used once, until {date}.',
  'customerInvite.invalid':
    'This invitation link is not valid, has expired or was already used. Ask {company} for a new one.',
  'review.title': 'To review',
  'review.intro':
    'Papers your company’s agent found. Nothing is in the dossier until you record it. Open the paper itself where your company keeps it and compare before you decide.',
  'review.none': 'Nothing to review. What an agent proposes appears here.',
  'review.waiting': 'Papers from your agent to review: {count}',
  'review.open': 'Review them',
  'review.gone': 'This was already decided or withdrawn. The list was read again.',
  'review.paperOf': '{paper} of {name}',
  'review.worksFor': 'works for {name}',
  'review.by': 'proposed by {name} on {date}',
  'review.source': 'Where the agent says it found this:',
  'review.current': 'In the dossier now, same kind:',
  'review.currentNone': 'Nothing of this kind.',
  'review.same': 'Looks the same',
  'review.check': 'Correct what is wrong, then record it.',
  'review.unread': 'The agent could not read this date.',
  'review.record': 'Record in the dossier',
  'review.reject': 'Reject',
  'review.confirmReject': 'Reject {paper}? What the agent proposed is deleted.',
  'review.recorded': 'Recorded: {paper}.',
  'review.rejected': 'Rejected: {paper}.',
  'agents.title': 'Agents',
  'agents.linkHint': 'a key for your company’s own AI assistant',
  'agents.back': 'Settings',
  'agents.intro':
    'Connect your company’s own AI assistant by web address, or give it a key of its own. An agent reads only the fields listed below and proposes papers for the dossier. Nothing it proposes counts until you record it under To review.',
  'agents.active': 'Active',
  'agents.expired': 'Key ended',
  'agents.revoked': 'Revoked',
  'agents.none': 'No agents yet.',
  'agents.list': 'Your agents',
  'agents.until': 'key works until {date}',
  'agents.lastUsed': 'last used on {date}',
  'agents.neverUsed': 'not used yet',
  'agents.madeBy': 'made by {name}',
  'agents.company': 'Company papers',
  'agents.worker': 'Worker papers',
  'agents.companyShares':
    'Shares the names of your subcontractors and, for their insurance and other papers, the kind, name, reference and dates.',
  'agents.workerShares':
    'Shares the names of workers engaged now or starting within 30 days, their employer and, for their Limosa, A1, work permit and qualifications, the reference, dates and an A1’s country.',
  'agents.new': 'New agent',
  'agents.name': 'Name',
  'agents.nameHint': 'For example the assistant’s name. It appears in the audit trail.',
  'agents.may': 'What it may read and propose',
  'agents.days': 'Key works for',
  'agents.daysOption': '{days} days',
  'agents.confirm':
    'I understand that what the agent reads goes to the AI provider our company chose, and that our company decides whether that is allowed.',
  'agents.create': 'Make agent',
  'agents.key': 'Key of {name}',
  'agents.keyReady':
    'Copy this key now and store it where your agent reads its secrets. Flie shows it only this once. How to connect your agent is in docs/agent-connector.md, in Flie’s repository.',
  'agents.copy': 'Copy key',
  'agents.keyLost': 'The agent exists, but its key can no longer be shown. Give it a new key.',
  'agents.replace': 'New key',
  'agents.replaceFor': 'New key for {name}',
  'agents.confirmReplace': 'Give {name} a new key? The old key stops at once.',
  'agents.revoke': 'Revoke',
  'agents.revokeFor': 'Revoke {name}',
  'agents.confirmRevoke':
    'Revoke {name}? Its key stops at once and the agent cannot be used again. What it proposed and still waits is deleted.',
  'agents.tooMany': 'At most five agents. Revoke one you no longer use.',
  'agents.paused': 'Paused: who connected it is no longer an administrator',
  'agents.connectedWith': 'connected with {host}',
  'agents.connectedUntil': 'connected until {date}',
  'agents.address': 'Connect by web address',
  'agents.addressSignIn':
    'Add this address to your assistant as a connector. In Claude or ChatGPT you then sign in to Flie and choose what it may read. For other assistants, make a key below and give it to the assistant with this address.',
  'agents.addressKey':
    'Add this address to your assistant as a connector, with a key you make below.',
  'agents.addressShared':
    'Everyone who can use the connector in the assistant can read what the agent may read, also people who may not see it in Flie. Share it only with them if they may. The AI provider keeps the key or the connection.',
  'agents.copyAddress': 'Copy address',
  'connect.title': 'Connect an assistant',
  'connect.asks':
    'This assistant, published by {host}, asks to connect to Flie. It can only propose papers: an administrator records or rejects each one.',
  'connect.returns':
    'You go back to {host}. Continue only if you just started this from your own assistant.',
  'connect.local':
    'You go back to a program on this computer. Continue only if you just started this yourself.',
  'connect.ends':
    'The connection lasts 90 days, or until you revoke it under Settings, Agents. It stops at once if you are no longer an administrator.',
  'connect.allow': 'Connect',
  'connect.refuse': 'Do not connect',
  'connect.none': 'No assistant is waiting. Start from your assistant and add Flie there.',
  'connect.unknown':
    'Flie does not know this assistant, so it was not connected. Make a key for it under Settings, Agents.',
  'connect.invalid': 'This request to connect is not valid. Start again from your assistant.',
  'connect.unreachable':
    'Flie could not check who this assistant is. Try again later from your assistant.',
  'links.title': 'Share a read-only link',
  'links.intro':
    'For a small job, send the customer a link instead of an invitation. It shows the confirmed visits, what to prepare and the photos you chose for the customer, nothing else, and allows no changes.',
  'links.none': 'No links yet.',
  'links.label': 'Note for yourself',
  'links.labelHint': 'For example who you send it to. The customer does not see it.',
  'links.expiresOn': 'Works until',
  'links.expiresHint': 'At most {days} days from today.',
  'links.create': 'Create link',
  'links.ready':
    'Anyone with this link can see the visit dates, what to prepare and the photos you chose for the customer, so share it only with the customer. Flie sends no email. The link is shown only now.',
  'links.url': 'Read-only link “{label}”',
  'links.state.active': 'Works',
  'links.state.expired': 'Expired',
  'links.state.revoked': 'Revoked',
  'links.until': 'until {date}',
  'links.opened': 'opened {count}×, last on {date}',
  'links.neverOpened': 'not opened yet',
  'links.revoke': 'Revoke',
  'links.revokeFor': 'Revoke the link “{label}”',
  'links.confirmRevoke':
    'Revoke the link “{label}”? It stops working at once for everyone who has it.',
  'links.gone': 'This link no longer exists. The list now shows the latest state.',
  'projectLink.readOnly':
    'This page only shows the visits and photos. To change a visit or say you can’t be there, contact {company}.',
  'projectLink.unusableTitle': 'This link no longer works',
  'projectLink.unusable': 'It has expired or was withdrawn. Ask {company} for a new one.',
  // Low-emission zones (BC21, ADR 0035).
  'emissions.summary': 'Emissions: {facts}',
  'emissions.notRecorded': 'not recorded',
  'emissions.hint':
    'From the registration papers. Record a hybrid by its combustion fuel, as Flanders and Brussels judge it. The Walloon decree admits a hybrid of at most 50 g CO2 per km whatever its engine; type the CO₂ for that.',
  'emissions.fuel': 'Fuel',
  'emissions.category': 'Category',
  'emissions.euro': 'Euro standard',
  'emissions.unknown': 'Not recorded',
  'emissions.save': 'Save emissions',
  'emissions.saveFor': 'Save the emissions of {vehicle}',
  'emissions.saved': 'Emissions saved.',
  'fuel.diesel': 'Diesel',
  'fuel.petrol': 'Petrol',
  'fuel.gas': 'Gas (LPG or CNG)',
  'fuel.electric': 'Electric',
  'fuel.hydrogen': 'Hydrogen',
  'category.m1': 'Car (M1)',
  'category.n1': 'Van (N1)',
  'category.n2': 'Lorry up to 12 t (N2)',
  'category.n3': 'Lorry over 12 t (N3)',
  'zones.title': 'Low-emission zones',
  'zones.hint':
    'Flie ships no zone rules. Record each zone your vehicles drive into and, from the city’s published source, which vehicles may enter from which day. The Plan page then warns when a vehicle that may not enter is planned for a site in a zone.',
  'zones.add': 'Add a zone',
  'zones.name': 'Zone, for example the city',
  'zones.addButton': 'Add zone',
  'zones.added': 'Zone added.',
  'zones.none': 'No zones recorded. Without one, nothing is checked.',
  'zones.archived': 'Archived',
  'zones.archivedDone': 'Zone archived.',
  'zones.restored': 'Zone restored.',
  'zones.sites': 'Sites in this zone: {sites}',
  'zones.noSites': 'No site in this zone yet. Choose the zone on a site’s page.',
  'zones.versions': 'Rule versions',
  'zones.noVersions': 'No rule recorded, so vehicles planned for its sites are not checked.',
  'zones.from': 'From {date}',
  'zones.source': 'Source: {title}, read on {date}',
  'zones.addVersion': 'Add a rule version',
  'zones.addVersionHint':
    'A version applies from its day until a later one. Versions are never changed: to correct one, add a new version from the same day.',
  'zones.effectiveFrom': 'Applies from',
  'zones.sourceCheckedOn': 'Source read on',
  'zones.sourceTitle': 'Title of the published source',
  'zones.sourceUrl': 'Web address of the source (https)',
  'zones.criteria': 'Criteria',
  'zones.criterion': 'Criterion {n}',
  'zones.categories': 'Vehicle categories',
  'zones.access': 'May enter',
  'zones.access.allowed': 'Yes',
  'zones.access.banned': 'No',
  'zones.access.minimum': 'From a Euro standard',
  'zones.minimum': 'Lowest Euro standard',
  'zones.addCriterion': 'Add a criterion',
  'zones.removeCriterion': 'Remove criterion {n}',
  'zones.saveVersion': 'Save version',
  'zones.versionAdded': 'Rule version saved.',
  'zones.rule.allowed': '{fuel} — {categories}: may enter',
  'zones.rule.banned': '{fuel} — {categories}: may not enter',
  'zones.rule.minimum': '{fuel} — {categories}: from {euro}',
  'zones.error.inUse': 'An active site still lies in this zone. Take it out of the zone first.',
  'zones.error.archived': 'This zone is archived. Restore it first.',
  'zones.error.overlapping': 'Two criteria cover the same fuel and category. Keep one.',
  'zones.error.url': 'Give the source’s web address, starting with https://.',
  'zones.error.title': 'Give the source a title of 3 to 200 characters.',
  'zones.error.checkedOn': 'The day you read the source cannot be in the future.',
  'zones.error.minimum': 'Choose the lowest Euro standard for each criterion that needs one.',
  'zones.error.name': 'Give the zone a name of up to 80 characters.',
  'siteZone.title': 'Low-emission zone',
  'siteZone.hint':
    'Vehicles planned for this site are checked against the zone’s rules on the Plan page. Without a zone, nothing is checked.',
  'siteZone.label': 'Zone of this site',
  'siteZone.none': 'In no recorded zone',
  'siteZone.save': 'Save zone',
  'siteZone.saved': 'Zone saved.',
  'siteZone.cleared': 'Site taken out of the zone.',
  'siteZone.manage': 'Manage zones on the Vehicles page',
  'planZones.title': 'Low-emission zones this week',
  'planZones.hint':
    'Checked against the zone rules your company recorded, not against any official register.',
  'planZones.allClear': 'No planned vehicle is kept out of a zone this week.',
  'planZones.notAllowed': '{vehicle} may not enter {zone} at {site} on {date}',
  'planZones.why.minimum':
    'The rule from {date} asks for {euro} or cleaner; this vehicle is {actual}.',
  'planZones.why.banned': 'The rule from {date} keeps {fuel}, {category} out.',
  'planZones.who': 'Planned with: {names}',
  'planZones.source': 'Source: {title}',
  'planZones.otherVehicle': 'Choose another vehicle',
  'planZones.keep': 'Keep with a reason',
  'planZones.reason': 'Reason, for example a day permit',
  'planZones.keepSave': 'Keep the plan',
  'planZones.kept': 'Kept: {reason}',
  'planZones.keptDone': 'Plan kept with your reason.',
  'planZones.notChecked': 'Not checked ({count})',
  'planZones.notCheckedItem': '{vehicle} at {site} on {date}: {why}',
  'planZones.why.no-rule': 'no rule of {zone} applies on that day',
  'planZones.why.vehicle-facts': 'the vehicle’s emissions are not recorded',
  'planZones.why.not-covered': 'the rule of {zone} does not cover this fuel and category',
  'planZones.error.stale': 'The zone’s rule has changed. Check the warning again.',
  'planZones.error.reason': 'Give a reason of 3 to 500 characters.',
  'emissions.classShort': 'class {n1Class}',
  'emissions.registeredShort': 'first registered {date}',
  'emissions.n1Class': 'Weight class (van)',
  'emissions.n1ClassOption': 'Class {n1Class}',
  'emissions.firstRegistered': 'First registration',
  'emissions.estimateHint':
    'Without a Euro standard, the Plan page estimates one from the first registration date. An estimate can warn, but never counts as allowed.',
  'region.flanders': 'Flanders',
  'region.brussels': 'Brussels',
  'region.wallonia': 'Wallonia',
  'zones.region': 'Region whose rules the zone follows',
  'zones.regionUnknown': 'Not recorded',
  'zones.noRegion':
    'Region not recorded: no Euro standard is estimated where the regions’ tables differ.',
  'zones.regionIs': 'Region: {region}',
  'zones.regionSaved': 'Region saved.',
  'zones.classes': 'class {classes}',
  'zones.n1Classes': 'Van weight classes',
  'zones.passesPerYear': 'Day passes per vehicle and calendar year: {count}',
  'zones.passesUnknown': 'Day passes per vehicle and year: not recorded',
  'zones.dayPasses': 'Day passes per vehicle and calendar year (optional)',
  'zones.dayPassesHint':
    'As you read it in the source. Leave it empty when the source gives no number: Flie then shows the limit as unknown.',
  'zones.error.passes': 'Give a number of day passes from 0 to 366, or leave it empty.',
  'planZones.estimate': 'estimated {euro} from its first registration date ({table})',
  'planZones.estimate.allRegions': 'the Flemish, Brussels and Walloon tables agree',
  'planZones.estimate.flanders': 'Flemish table',
  'planZones.estimate.brussels': 'Brussels table',
  'planZones.estimate.wallonia': 'Walloon table',
  'planZones.readCertificate':
    'This rests on an estimate. Read the Euro standard from the registration certificate and record it.',
  'planZones.passes':
    'Day passes recorded in {zone} this calendar year: {count} of the {limit} in the source.',
  'planZones.passesReached':
    'Day passes recorded in {zone} this calendar year: {count}. The {limit} in the source are reached.',
  'planZones.passesUnknown':
    'Day passes recorded in {zone} this calendar year: {count}. The number allowed is not recorded.',
  'planZones.recordDayPass': 'Record a day pass',
  'planZones.dayPassHint':
    'Record a pass after buying it from the authority. Flie buys nothing and does not check that the pass is valid. The count covers only passes recorded here.',
  'planZones.dayPassReference': 'Reference (optional)',
  'planZones.dayPassSave': 'Record the day pass',
  'planZones.dayPass': 'Day pass recorded.',
  'planZones.dayPassRef': 'Day pass recorded: {reference}',
  'planZones.dayPassDone': 'Day pass recorded.',
  'planZones.why.n1-class':
    'the rule of {zone} splits vans by weight class and the vehicle’s class is not recorded',
  'planZones.why.n2-mass':
    'the rule of {zone} splits N2 lorries at 2,610 kg and the vehicle’s reference mass is not recorded',
  'planZones.why.derogation':
    'The rule from {date} lets a mobile crane in only with a derogation, and none is recorded for this day.',
  'emissions.n2Mass': 'Reference mass (N2 lorry)',
  'emissions.n2Mass.light': 'up to 2,610 kg',
  'emissions.n2Mass.heavy': 'above 2,610 kg',
  'emissions.crane': 'Mobile crane',
  'emissions.craneHint':
    'Only a category N3 vehicle that is not equipped to carry goods and has a crane with a lifting moment of at least 400 kNm. A lorry with a loading crane is not one.',
  'emissions.lettersHint':
    'On the certificate of conformity, field 47, a lorry’s Euro VI has a letter. Choose Euro VI-D or VI-E when it shows D or E, and Euro 6 for A, B or C.',
  'emissions.parkingDisc':
    'In Wallonia, from 1 June 2027, a vehicle above 7.5 tonnes maximum authorised mass parked on the public road in a built-up area shows a parking disc, for at most 8 hours in a row unless local rules say otherwise. An AI reading of the decree of 17 July 2025, art. 20; no lawyer checked it.',
  'emissions.hybridCo2': 'CO₂ in g/km (hybrids only)',
  'emissions.hybridShort': 'hybrid, {co2} g CO₂/km',
  'zones.hybridUpTo': 'hybrids up to {co2} g CO₂/km',
  'zones.hybridMaxCo2': 'Only hybrids up to this CO₂ in g/km (leave empty for every vehicle)',
  'zones.onlyCranes': 'Only mobile cranes',
  'zones.access.derogation': 'Only with a derogation',
  'zones.rule.derogation': '{fuel} — {categories}: only with a derogation',
  'zones.error.accessForKind':
    'A mobile crane may enter, may not enter, or only with a derogation.',
  'zones.error.hybrid': 'Type the CO₂ as a whole number from 0 to 999.',
  'planZones.why.no-estimate':
    'the Euro standard is not recorded and cannot be estimated from the first registration date for {zone}; read it from the registration certificate',
  'planZones.why.estimated':
    '{estimate} would let it in, but an estimate never counts; read the Euro standard from the registration certificate',
  'planZones.error.dayPassExists': 'A day pass is already recorded for this vehicle, zone and day.',
  'planZones.error.reference': 'Keep the reference to 100 characters.',
  'planZones.withdraw': 'Withdraw the day pass',
  'planZones.withdrawHint':
    'Withdraw a pass recorded by mistake. It no longer counts this year and the warning shows again. Flie keeps it in the audit history.',
  'planZones.withdrawReason': 'Reason (optional)',
  'planZones.withdrawSave': 'Withdraw',
  'planZones.withdrawDone': 'Day pass withdrawn.',
  'planZones.error.withdrawn': 'This was already withdrawn.',
  'planZones.error.withdrawReason': 'Keep the reason to 200 characters.',
  'planZones.recordDerogation': 'Record a derogation or permit',
  'planZones.derogationHint':
    'Record it only once the authority has granted it, with the first and last day on the decision. An application that is still open does not count. Flie does not check the decision.',
  'planZones.firstDay': 'First day',
  'planZones.lastDay': 'Last day',
  'planZones.derogationSave': 'Record it',
  'planZones.derogation': 'Derogation or permit recorded from {from} to {to}.',
  'planZones.derogationRef': 'Derogation or permit recorded from {from} to {to}: {reference}',
  'planZones.derogationDone': 'Derogation or permit recorded.',
  'planZones.derogationWithdraw': 'Withdraw the derogation or permit',
  'planZones.derogationWithdrawHint':
    'Withdraw one recorded by mistake. The warning then shows again. Flie keeps it in the audit history.',
  'planZones.derogationWithdrawn': 'Derogation or permit withdrawn.',
  'planZones.error.lastDay': 'The last day cannot come before the first day.',
  'crewMessages.title': 'Messages for the crew',
  'crewMessages.waiting': '{count} to confirm',
  'crewMessages.offline': 'No connection: these are the messages from your last visit.',
  'crewMessages.kind.instruction': 'Instruction',
  'crewMessages.kind.safety': 'Safety',
  'crewMessages.untranslated':
    'Not translated into {language}. This is the original in {original}.',
  'crewMessages.otherVersions': 'Read in:',
  'crewMessages.confirm': 'I have read this',
  'crewMessages.confirmOnline':
    'Connect to confirm: Flie records the time it receives your confirmation.',
  'crewMessages.confirmedAt': 'You confirmed on {time}, in {language}.',
  'crewMessages.showIn': 'Show messages in',
  'crewMessages.appLanguage': 'The app’s language ({language})',
  'crewMessages.showInHint':
    'Kept on this phone only. A message without your language shows its original.',
  'crewMessages.siteTitle': 'Crew messages',
  'crewMessages.intro':
    'Send an instruction or safety note to the people working here today or tomorrow. Add the versions your crew reads; Flie translates nothing.',
  'crewMessages.none': 'No messages in the last 14 days.',
  'crewMessages.versions': 'In: {languages}',
  'crewMessages.confirmedCount': '{confirmed} of {total} confirmed',
  'crewMessages.noLogin': 'no login: tell them in person',
  'crewMessages.readAt': 'read on {time}, in {language}',
  'crewMessages.notYet': 'not confirmed yet',
  'crewMessages.sentTo': 'sent',
  'crewMessages.new': 'New message',
  'crewMessages.day': 'For the crew of',
  'crewMessages.today': 'Today',
  'crewMessages.tomorrow': 'Tomorrow',
  'crewMessages.kind': 'Kind',
  'crewMessages.writtenIn': 'Written in',
  'crewMessages.text': 'Message',
  'crewMessages.translationLanguage': 'Version {number}: language',
  'crewMessages.translationText': 'Message in {language}',
  'crewMessages.removeTranslation': 'Remove',
  'crewMessages.removeTranslationFor': 'Remove the version in {language}',
  'crewMessages.addTranslation': 'Add a version in another language',
  'crewMessages.instructionsNote':
    'Recipients who work for another company that day: {count} ({employers}). No contract your company is party to in this site’s project chain records that it lists the instructions you may give them. Instructions to another employer’s workers are allowed only where a written contract between the two companies lists them expressly and in detail; the duties of well-being at work, such as safety instructions, are excepted (Act of 24 July 1987, art. 31). An administrator can record the clause on the project’s chain under Sites. You can still send the message; Flie decides nothing, and this has not been checked by a specialist.',
  'crewMessages.translateHint':
    'Type or paste each version yourself, or have someone who speaks the language check it. Where this browser has a built-in translator, it can suggest a version on this device; read and correct it before sending. A message cannot be changed once sent.',
  'crewMessages.dutch':
    'Does your company have a place of business in the Dutch-language area? Then written instructions to its staff must be in Dutch (Flemish decree of 19 July 1973, arts. 2, 4 and 5): add a Dutch version beside those your crew reads. For Brussels, Wallonia and municipalities with special language rules, ask your adviser.',
  'crewMessages.duplicateLanguage': 'Each language can have one version only.',
  'crewMessages.emptyTranslation': 'Fill in every version, or remove the empty one.',
  'crewMessages.askConfirmation': 'Ask each person to confirm they read it',
  'crewMessages.send': 'Send to the crew',
  'crewMessages.sentNotice': 'Sent to {count} people.',
  'crewMessages.error.no-crew': 'Nobody else is assigned to this site that day.',
  // Ground works and utility plans (BC27, ADR 0066).
  'groundWorks.title': 'Ground works and utility plans',
  'groundWorks.back': 'Back',
  'groundWorks.offline':
    'No connection: showing what this phone saw last. A finding you record now is sent when the connection returns.',
  'groundWorks.recordTitle': 'Mechanical ground works',
  'groundWorks.recordHint':
    'Typed by the office from the plan request (KLIP in Flanders). Flie calls no plan service, keeps no plans and does not decide whether work may start.',
  'groundWorks.flagged': 'This order includes mechanical ground works',
  'groundWorks.reference': 'Plan request reference',
  'groundWorks.requestedOn': 'Plans requested on',
  'groundWorks.plansReceivedOn': 'Plans received on',
  'groundWorks.notRecorded': 'Not recorded',
  'groundWorks.save': 'Save',
  'groundWorks.saved': 'Saved.',
  'groundWorks.updated': 'Last changed by {name} on {date}.',
  'groundWorks.findingsTitle': 'Unexpected cables and pipes',
  'groundWorks.findingsHint':
    'Record a cable or pipe the plans did not show, or not where they showed them. It is kept on this phone and sent when there is a connection.',
  'groundWorks.noFindings': 'Nothing recorded on this order.',
  'groundWorks.newFinding': 'Record a cable or pipe',
  'groundWorks.installation': 'What was found',
  'groundWorks.installation.electricity': 'Electricity cable',
  'groundWorks.installation.gas': 'Gas pipe',
  'groundWorks.installation.water': 'Water pipe',
  'groundWorks.installation.sewer': 'Sewer',
  'groundWorks.installation.telecom': 'Telecom cable',
  'groundWorks.installation.other': 'Other cable or pipe',
  'groundWorks.installation.unknown': 'Not known',
  'groundWorks.situation': 'Compared with the plans',
  'groundWorks.situation.not-on-plan': 'Not on the plans',
  'groundWorks.situation.elsewhere': 'Not where the plans showed it',
  'groundWorks.elsewhereBy': '{cm} cm from where the plans showed it',
  'groundWorks.offset': 'Distance from the plans (cm, if measured)',
  'groundWorks.damagedField': 'It was damaged',
  'groundWorks.damaged': 'Damaged',
  'groundWorks.note': 'Note (optional)',
  'groundWorks.withPhoto': 'Add a photo',
  'groundWorks.photoChosen': 'Photo added',
  'groundWorks.recordFinding': 'Record',
  'groundWorks.recordedNotice': 'Recorded. It is sent as soon as there is a connection.',
  'groundWorks.recorded': 'Recorded by {name}, {date}',
  'groundWorks.waiting': 'Waiting to send',
  'groundWorks.photoAlt': 'Photo {n} of finding {finding}',
  'groundWorks.notTold': 'Nobody recorded as told yet',
  'groundWorks.told': 'Told {whom} on {date} (recorded by {name})',
  'groundWorks.recordTold': 'Record whom we told',
  'groundWorks.correctTold': 'Correct whom we told',
  'groundWorks.toldWhom': 'Organisation told',
  'groundWorks.toldWhomHint':
    "The network operator or service, for example its fault line. No person's name.",
  'groundWorks.toldAt': 'Told on',
  'groundWorks.toldSaved': 'Recorded whom the office told.',
  'groundWorks.notSent': 'A finding was not sent: {reason}',
  'groundWorks.workerLink': 'Unexpected cable or pipe?',
  'groundWorks.siteLink': 'Ground works and utility plans',
  'groundWorks.siteLinkMarked': 'Mechanical ground works',
  'fire.siteLink': 'In a customer’s business or fire risk',
  'installed.siteLink': 'Installed equipment and notices',
  'installed.title': 'Installed equipment',
  'installed.off':
    'Your company does not keep installed equipment in Flie. An administrator can switch it on in the company choices.',
  'installed.noRegion':
    'This site has no region yet, so Flie cannot say which notice is due. Record the region on the site.',
  'installed.list': 'On this work order',
  'installed.on': 'installed on {date}',
  'installed.sent': 'Marked as sent on {date}',
  'installed.changedAfterSent': 'Changed after it was sent',
  'installed.missing': 'Still missing: {list}',
  'installed.edit': 'Change',
  'installed.remove': 'Remove',
  'installed.removeSure': 'Remove for good',
  'installed.removed': 'Removed.',
  'installed.cancel': 'Cancel',
  'installed.add': 'Add a device',
  'installed.change': 'Change the device',
  'installed.device': 'Kind of device',
  'installed.device.solar': 'Solar panels',
  'installed.device.battery': 'Battery',
  'installed.device.heat-pump': 'Heat pump',
  'installed.device.charging-point': 'Charging point',
  'installed.device.oil-boiler': 'Oil boiler',
  'installed.installedOn': 'Installed on',
  'installed.inServiceOn': 'In service since',
  'installed.placement': 'New or an extension?',
  'installed.placement.new': 'New installation',
  'installed.placement.extension': 'Extension of an existing one',
  'installed.ean': 'EAN code of the connection',
  'installed.eanHint': '18 digits, on the customer’s energy bill. Typed so far: {count}.',
  'installed.inverterVa': 'Inverter power (kVA)',
  'installed.panelsWp': 'Panel power (kWp)',
  'installed.capacityWh': 'Usable capacity (kWh)',
  'installed.powerW': 'Power (kW)',
  'installed.customer': 'Customer',
  'installed.customerHint':
    'For a private person: first and last name. For a business: a name or a VAT number. Also an e-mail address or a phone number.',
  'installed.boiler.flanders':
    'Flanders: no oil boiler in a new building or a major energy renovation with a permit requested from 1 January 2022. In other buildings only when the gas network is not in the street or cannot be reached (Energy Decree, art. 11.1/1.3).',
  'installed.boiler.brussels':
    'Brussels: since 1 June 2025 a new boiler on liquid fuel may run only on renewable liquid fuel and must be as efficient and as clean in particles as a gas condensing boiler. New buildings with a permit requested from 1 January 2025 heat with electricity or renewable energy only. Exceptions exist: ask Brussels Environment (Brussels air, climate and energy code, art. 2.2.28).',
  'installed.boiler.wallonia':
    'Wallonia: from 1 January 2031 an oil boiler may no longer be placed in an existing building (decree on the energy performance of buildings, art. 71/1, inserted by the decree of 2 July 2026). Ask your region for the rules on new buildings.',
  'installed.customerName': 'Last name or company',
  'installed.customerFirstName': 'First name',
  'installed.customerEmail': 'E-mail',
  'installed.customerPhone': 'Phone',
  'installed.customerVat': 'VAT number',
  'installed.route': 'How does Fluvius hear about it?',
  'installed.route.own-list': 'We put it on our monthly list; the customer also declares it',
  'installed.route.in-customer-name': 'We make the full declaration in the customer’s name',
  'installed.route.customer-declares': 'Not decided, or the customer starts it',
  'installed.more': 'Make, serial number and inspection',
  'installed.make': 'Make',
  'installed.model': 'Model',
  'installed.serial': 'Serial number',
  'installed.inspectedOn': 'Inspected on',
  'installed.inspectionReport': 'Report number',
  'installed.inspectorVat': 'VAT number of the inspection body',
  'installed.noNational':
    'Never type a national register number. Flie does not ask for it and leaves it out of every list.',
  'installed.sheet.title': 'Paper for the customer: what you still have to declare',
  'installed.sheet.hint': 'Made from what is saved above. Print it or save it as a PDF.',
  'installed.gap.installedOn': 'day of installation',
  'installed.gap.address': 'address of the site',
  'installed.gap.ean': 'EAN code',
  'installed.gap.eanLength': 'EAN code does not have 18 digits',
  'installed.gap.placement': 'new or extension',
  'installed.gap.inServiceOn': 'day it went into service',
  'installed.gap.inverter': 'inverter power',
  'installed.gap.panels': 'panel power',
  'installed.gap.capacity': 'usable capacity',
  'installed.gap.power': 'power',
  'installed.gap.customer': 'customer’s name or VAT number',
  'installed.gap.contact': 'customer’s e-mail or phone',
  'installed.error.stale': 'Someone else saved this device first. What they saved is shown now.',
  'installed.error.tooMany': 'This work order already has 50 devices.',
  'installed.error.future': 'This day is still to come.',
  'installed.error.sentOn': 'A reference needs the day it was sent.',
  'installed.error.amount': 'Type a number such as 4,6.',
  'installed.error.ean': 'The EAN code has digits only, 18 at most.',
  'installed.error.inspectorVat': 'The inspection body’s VAT number is not right.',
  'installed.error.customerVat': 'The customer’s VAT number is not right.',
  'installed.error.customerEmail': 'The customer’s e-mail address is not right.',
  'notices.title': 'Installer notices to send',
  'notices.hint':
    'What you installed: in Flanders per month for Fluvius and per quarter for the energy agency VEKA, in Brussels per job for Sibelga. For Wallonia you see who still has to declare. You send everything yourself; Flie sends nothing.',
  'notices.elsewhere':
    'Flemish heat pumps and charging points are not here, nor are oil boilers outside Flanders. The customer’s paper on the work order says what is known. Devices are kept for {years} years.',
  'notices.list.fluvius': 'Solar panels and batteries for Fluvius: {period}',
  'notices.list.veka': 'Oil boilers for VEKA: {period}',
  'notices.list.sibelga': 'Brussels, to tell Sibelga: {period}',
  'notices.list.wallonia': 'Wallonia, the customer declares: {period}',
  'notices.period.none': 'no day yet',
  'notices.period.quarter': 'quarter {quarter} of {year}',
  'notices.noDay': 'Record the day of installation to put them on a list.',
  'notices.allSent': 'Everything is marked as sent.',
  'notices.open': 'Not marked as sent: {count}.',
  'notices.running':
    'Not marked as sent: {count}. This period is still running, so more can follow.',
  'notices.fluvius':
    'Fluvius describes its file for solar panels only: enter batteries one by one in its portal. After a file or a partial notice, the customer must still declare too.',
  'notices.fileHint':
    'Compare the file with the example list in the portal first: Fluvius does not publish the exact column names, date form or separator. The national register number stays empty, because Flie never keeps it. Do not save the file in Excel: it can change the EAN codes.',
  'notices.veka':
    'VEKA asks the date, the place and the installer. Second-hand boilers and boiler bodies count too.',
  'notices.sibelga':
    'Sibelga asks a notice per job, not a list. The Brussels regulation names the installer together with the customer: solar panels, charging points and, to be safe, batteries before they are placed (arts. 3.25, § 7, and 3.71, § 3), and everything before it goes into service (art. 2.5). That same article also names thirty days after; which one prevails is not clear. If nothing was notified yet, do it now. Solar panels above 10.8 kW, a larger battery, and charging points above 25 kVA in total or that feed back need a work request first.',
  'notices.wallonia':
    'In Wallonia the technical regulation asks the customer for the notice (art. I.15, § 1), before going into service: solar panels, batteries, charging points, and heat pumps from 4 kW of heat. Above 10 kVA the network operator must first authorise the connection. We found no duty for the installer. Give the customer the work order’s paper, and record here the day the customer declared it. According to the CWaPE this text applies since 30 November 2026.',
  'notices.installer': 'Installer: {name}',
  'notices.copy': 'Copy the list',
  'notices.copied': 'Copied.',
  'notices.copyFailed': 'Copying did not work. Select the list and copy it yourself.',
  'notices.download': 'Download the file for Fluvius (solar panels: {count})',
  'notices.linkFluvius': 'Open Fluvius’s page (opens a new tab)',
  'notices.linkVeka': 'Open VEKA’s page (opens a new tab)',
  'notices.linkSibelga': 'Open Sibelga’s page (opens a new tab)',
  'notices.sentOn': 'Sent on',
  'notices.declaredOn': 'Declared by the customer on',
  'notices.reference': 'Reference (optional)',
  'notices.markSent': 'Mark as sent ({count})',
  'notices.marked': 'Marked as sent: {count}.',
  'notices.stale':
    'Someone changed a device in between, so nothing is marked. Check the list and try again.',
  'notices.none':
    'No device that belongs on a list yet. Add them on a work order, from the site’s page.',
  'notices.due.fluvius': '{period}, for Fluvius: list not marked as sent ({count})',
  'notices.due.veka': '{period}, for VEKA: list not marked as sent ({count})',
  'notices.due.sibelga': '{period}, for Sibelga: not recorded as notified ({count})',
  'notices.openPage': 'Open the lists',
  'fire.back': 'Back to the site',
  'fire.title': 'Work in a customer’s business',
  'fire.recordTitle': 'This work order',
  'fire.inBusiness': 'In a customer’s business that stays in use (shop, factory, office, school)',
  'fire.fireRisk': 'This work can cause fire',
  'fire.advice.home':
    'The rules on a customer’s fire permission are for businesses that employ people. Your own fire prevention still applies.',
  'fire.advice.abroad':
    'This site is outside Belgium. Flie knows only the Belgian rules; ask your prevention adviser.',
  'fire.advice.noEmployees':
    'The rules on outside companies are for a customer who employs people there (Well-being Act, art. 8). The customer or its insurer may still ask for a fire permission.',
  'fire.advice.otherContractors':
    'Other contractors are recorded on this project: the site rules may apply instead. Ask your prevention adviser.',
  'fire.advice.employsUnknown':
    'Ask the customer whether it employs people here: only then do these rules apply.',
  'fire.advice.information':
    'Tell the customer the risks of your work, ask for its safety information and pass that on to the crew (Well-being Act, art. 10, § 1; Code of well-being at work, art. III.3-27).',
  'fire.advice.permission':
    'If your work adds a fire risk, the customer first gives permission in a document that it, its prevention adviser and you sign (Code, art. III.3-28). The customer decides whether that is so. Not validated by a specialist.',
  'fire.employs': 'Does the customer employ people here?',
  'fire.employs.yes': 'Yes',
  'fire.employs.no': 'No',
  'fire.employs.unknown': 'Not known yet',
  'fire.kinds': 'Kind of work',
  'fire.kind.welding': 'Welding',
  'fire.kind.cutting': 'Flame cutting',
  'fire.kind.grinding': 'Grinding',
  'fire.kind.soldering': 'Soldering',
  'fire.kind.open-flame': 'Open flame',
  'fire.kind.other': 'Other',
  'fire.risks': 'Risks our work brings',
  'fire.measures': 'Measures we take',
  'fire.addAssessment': 'Refer to the risk assessment “{subject}”',
  'fire.assessmentLine': 'See our risk assessment “{subject}” of {date}.',
  'fire.papers': 'What went back and forth',
  'fire.risksSentOn': 'Our risks sent to the customer on',
  'fire.informationReceivedOn': 'Customer’s safety information received on',
  'fire.crewToldOn': 'Passed on to the crew on',
  'fire.tellCrew': 'Write this to the crew',
  'fire.tellCrewHint':
    'Opens the site’s crew messages with a first line. Add the customer’s instructions there, send it, then fill in the day above. Save this page first.',
  'fire.crewMessage': '{work}: safety and fire instructions from the customer:\n',
  'fire.signedOn': 'Signed fire permission received on',
  'fire.signedInfoOn': 'Signed sheet received on',
  'fire.validFrom': 'Valid from',
  'fire.validUntil': 'Valid until',
  'fire.validHint':
    'Copy the days from the signed paper. The Code sets no period of validity; insurers often do.',
  'fire.paperPlace': 'Where the paper is kept',
  'fire.save': 'Save',
  'fire.saved': 'Saved.',
  'fire.updated': 'Last changed by {name} on {date}.',
  'fire.noHold': 'Nothing waits for this: the work can always be planned and hours recorded.',
  'fire.sheet.title': 'Paper for the customer',
  'fire.sheet.hint':
    'Your part is filled in with what is above. The customer fills in the rest by hand and everyone signs on paper. Whether an electronic signature is enough is not known.',
  'fire.sheet.language': 'Language of the paper',
  'fire.sheet.language.nl': 'Dutch',
  'fire.sheet.language.fr': 'French',
  'fire.sheet.language.en': 'English',
  'fire.sheet.letter': 'With a covering letter that asks the customer to fill in their part',
  'fire.sheet.print': 'Print',
  'fire.error.stale':
    'Someone else saved this first. This is what they saved; make your change again.',
  'fire.error.future': 'A day in the past or today is needed for what is already done.',
  'fire.error.beforeStart': '“Valid until” cannot be before “valid from”.',
  'groundWorks.openFindings': '{count} not reported',
  'groundWorks.error.stale-version':
    'Someone changed this in the meantime. The page now shows the latest version.',
  'groundWorks.error.mutation-reused':
    'This was already sent with other content. Discard it and record it again.',
  'groundWorks.error.too-many-findings': 'This order already has 50 findings.',
  'groundWorks.error.too-many-photos': 'A finding can have at most 6 photos.',
  'groundWorks.error.future': 'That day or time is still to come. Record what has happened.',
  'groundWorks.error.before-request': 'The plans cannot arrive before they were requested.',
  'groundWorks.error.before-notice': 'The operators cannot answer before they were notified.',
  'groundWorks.pipeline.near':
    'Works within 15 metres of a transport pipeline (such as high-pressure gas or oil)',
  'groundWorks.pipeline.hint':
    'Type what your company has done. Flie contacts no operator or reporting point, and does not say whether work may start.',
  'groundWorks.pipeline.notifiedOn': 'Pipeline operators notified on',
  'groundWorks.pipeline.answeredOn': 'Answers received from all operators on',
  'groundWorks.pipeline.confirmedOn': 'Start confirmed by phone on',
  'groundWorks.pipeline.findingsOn': 'Findings document signed on',
  'groundWorks.pipeline.answersEnd':
    'The operators have fifteen working days to answer: until {date}.',
  'groundWorks.pipeline.confirmBy':
    'Confirm the start to the operators by phone by {date} at the latest: at least three working days before the planned day.',
  'groundWorks.pipeline.count':
    'Royal decree of 21 September 1988, art. 4. The decree does not say what a working day is; Flie leaves out Saturdays, Sundays and public holidays. Not validated by a specialist.',
  'groundWorks.pipeline.title': 'Near a transport pipeline',
  'groundWorks.pipeline.onSite':
    'The findings document, signed by the pipeline operator and the contractor, must be available on site at all times. Keep the pipeline markings in place.',
  'groundWorks.pipeline.source':
    'Royal decree of 21 September 1988, art. 5. Ask the office for the document. Not validated by a specialist.',
  'groundWorks.gas.near': 'Works near a natural gas distribution pipe in Flanders',
  'groundWorks.gas.title': 'Near a gas pipe (Flanders)',
  'groundWorks.gas.plans':
    'Do not start before the KLIP plans have arrived, and keep them on site for the whole job (arts. 42 and 46).',
  'groundWorks.gas.brief': 'Everyone digging knows these steps before the first trench (art. 47).',
  'groundWorks.gas.trench':
    'Find the exact position with trial trenches, dug with hand tools only (art. 42).',
  'groundWorks.gas.machines':
    'No mechanical digging right next to the pipe if it could damage it, unless suitable protection is in place (art. 48, § 5).',
  'groundWorks.gas.mismatch':
    'The plans do not match what you see: tell the gas network operator at once (art. 43).',
  'groundWorks.gas.unknown':
    'You find a pipe that is not on the plans: the operators in the area are contacted to identify it (art. 44).',
  'groundWorks.gas.damage':
    'Any damage, also to the coating: tell the gas network operator at once (arts. 50 and 53).',
  'groundWorks.gas.source':
    'Flemish government decree of 29 May 2026 on natural gas distribution, chapter 8, in force since 26 July 2026. A selection, not the full text. Not validated by a specialist.',
  'groundWorks.walloon':
    'Wallonia: the company doing the works tells the client (maître de l’ouvrage), the coordinator-pilot and the holder of the site execution permit at the latest within 24 hours of finding an installation not on the documents or not where they show it (decree of 30 April 2009, art. 34, § 1, in force since 1 April 2018). Applies to sites under, on or above roads and waterways. Not validated by a specialist.',
  'groundWorks.receivedAt':
    'Flie received this finding on {date}. The 24 hours run from the discovery, which Flie does not know.',
  'groundWorks.early':
    'Requested more than 40 working days before the planned day; the KLIP decree asks for the request at the earliest 40 working days before (art. 8). Not validated by a specialist.',
  'groundWorks.registration':
    'Not requesting plans, or requesting them late, can also lead to the suspension or withdrawal of a professional requester’s KLIP registration (government decree of 20 March 2009, art. 4, § 2). An AI reading; no lawyer checked it.',
  'snags.title': 'Snag list',
  'snags.titleFor': 'Snags at {site}',
  'snags.cardTitle': 'Snag list',
  'snags.cardHint': 'Defects to put right before handover, per site you are on today.',
  'snags.show': 'Open the snag list',
  'snags.hide': 'Close the snag list',
  'snags.openCount': '{count} open',
  'snags.fixedCount': '{count} fixed, to accept',
  'snags.acceptedCount': '{count} accepted',
  'snags.projectOpen': '{count} open on the whole project',
  'snags.offline':
    'No connection: this is the list from your last visit. New snags and changes are sent when you are back online.',
  'snags.rejected': 'A change was not accepted: {reason}',
  'snags.waiting': 'waiting to send',
  'snags.recorded': 'Recorded by {name} on {date}',
  'snags.workOrder': 'work order {title}',
  'snags.photoAlt': 'Photo {n} of the snag at {location}',
  'snags.responsible': 'To be fixed by',
  'snags.responsibleIs': 'Fixed by {name}',
  'snags.fixBy': 'Ready by',
  'snags.saveDay': 'Save the day',
  'snags.readyBy': 'ready by {date}',
  'snags.late': 'Late: this had to be ready by {date}.',
  'snags.nobody': 'nobody named yet',
  'snags.ownCompany': '{name} (our company)',
  'snags.none': 'No snags recorded yet.',
  'snags.new': 'Record a snag',
  'snags.location': 'Where',
  'snags.description': 'What is wrong',
  'snags.linkWorkOrder': 'Work order',
  'snags.withPhoto': 'Add a photo',
  'snags.photoChosen': 'Photo added, change it',
  'snags.record': 'Record snag',
  'snags.recordedNotice': 'Snag recorded. It is sent as soon as there is a connection.',
  'snags.printSite': 'Print handover list',
  'snags.printProject': "Print the project's list",
  'snags.handoverTitle': 'Snag list at handover',
  'snags.printedOn': 'Printed on {date}.',
  'snags.state': 'State',
  'snags.photos': 'Photos',
  'snags.since': 'since {date}',
  'snags.summary': '{open} open, {fixed} fixed and waiting for acceptance, {accepted} accepted.',
  'snags.knownDefects':
    'The mandatory ten-year insurance excludes defects that are visible or that the insured knows of at provisional acceptance (Act of 31 May 2017, art. 3, 5°). Keep the list you print that day. Flie draws no legal conclusion from it. Not validated by a specialist.',
  'snags.noLegal':
    'A list kept in Flie for the handover. It is not a formal acceptance of the works.',
  'snags.state.open': 'Open',
  'snags.state.fixed': 'Fixed',
  'snags.state.accepted': 'Accepted',
  'snags.action.assign': 'Name who fixes it',
  'snags.action.fix': 'Mark fixed',
  'snags.action.accept': 'Accept',
  'snags.action.reopen': 'Reopen',
  'snags.error.site-archived': 'This site is archived.',
  'snags.error.too-many-snags': 'This site already has 500 snags.',
  'snags.error.snag-accepted': 'This snag is already accepted.',
  'snags.error.too-many-photos': 'This snag already has 6 photos.',
  'snags.error.stale-version': 'Someone changed this snag meanwhile. Look at it again.',
  'snags.error.invalid-transition': 'This snag is no longer in that state.',
  'snags.printFor': 'Print for',
  'snags.printAll': 'All companies',
  'openSnags.title': 'Open snags on all sites',
  'openSnags.hint':
    'What is still to be fixed or accepted on the active sites you can see. Open one to change it on its site.',
  'openSnags.more': 'This list stops at {count} snags. There are more on the sites themselves.',
  'openSnags.searchHint': 'Search by site, place, description or company.',
  'openSnags.none': 'No snag is open on an active site.',
  'openSnags.offline':
    'No signal. This phone read the list on {date} at {time}. What was recorded, fixed or accepted since is not in it.',
  'openSnags.noMatch': 'No snag matches this choice.',
  'openSnags.print': 'Print this list',
  'openSnags.printedSearch': 'Only what matches the search “{query}”.',
  'openSnags.mailSubject': 'Snags to fix on all sites',
  'openSnags.mailOpening':
    'Hello,\n\nThese points on our sites are still to be fixed by {company}.',
  'openSnags.part.all': 'Open and fixed',
  'openSnags.part.open': 'To fix',
  'openSnags.part.late': 'Late',
  'openSnags.part.fixed': 'Fixed, to accept',
  'snags.printOrMailFor': 'Print or e-mail for',
  'snags.mail': 'E-mail to {company}',
  'snags.mailSubject': 'Snags to fix: {site}',
  'snags.mailOpening':
    'Hello,\n\nThese points on the site {site} are still to be fixed by {company}.',
  'snags.mailMore': 'And {count} more that did not fit in this e-mail.',
  'snags.mailConfirm': 'Please let us know when a point is fixed.',
  'snags.mailClosing': 'Kind regards,',
  'snags.mailOff':
    'To e-mail this list from here, an administrator first switches on “Letters by e-mail” under Company choices.',
  // Read-only snag links per subcontractor (BC19 second slice, ADR 0040 amendment).
  'snagLinks.title': 'Links for subcontractors',
  'snagLinks.intro':
    'Send a subcontractor a link to the snags they are to fix on this site. It shows where each one is, what is wrong, its state, dates and photos, nothing about other companies or people, and allows no changes.',
  'snagLinks.employer': 'Company',
  'snagLinks.choose': 'Choose a company',
  'snagLinks.employerOption': '{name} ({count} snags)',
  'snagLinks.noEmployers':
    'No other company is named to fix a snag on this site yet. Name who fixes a snag first.',
  'snagLinks.labelHint': 'For example who you send it to. The subcontractor does not see it.',
  'snagLinks.ready':
    'Anyone with this link can see this company’s snags on this site and their photos, so share it only with that company. Flie sends no email. The link is shown only now.',
  'snagLinks.url': 'Snag link “{label}”',
  'snagLinks.for': 'for {company}',
  'snagLinks.error.no-snags': 'This company has no snags on this site.',
  'snagLink.title': 'Snags at {site}',
  'snagLink.intro': '{company} shares the snags that {employer} is to fix on this site.',
  'snagLink.recorded': 'recorded on {date}',
  'snagLink.none': 'No snags on this site are assigned to your company at the moment.',
  'snagLink.readOnly':
    'This page only shows the snags. To report one fixed or ask about one, contact {company}.',
  'crewMessages.error.too-many-messages': 'This site already has 20 messages that day.',
  'sharedPhotos.title': 'Photos',
  'sharedPhotos.none': 'No photos are shared yet.',
  'sharedPhotos.alt': 'Photo {n} at {site}',
  'sharedPhotos.unavailable': 'This photo could not be loaded.',
  'dossier.title': 'Dossier',
  'dossier.hint':
    'Documents that back up who works for whom on your sites. Flie keeps references and dates, not copies, and does not decide which documents are required.',
  'dossier.reminder':
    'Documents ending within 30 days (work permits: 120 days): {ending}. Ended: {ended}.',
  'dossier.renewPermitBy':
    'Ask for the renewal by {day}: two months before the end, the last day in Flanders and Wallonia. Some permits have one month; the time limit for Brussels was not found.',
  'dossier.own': 'our company',
  'dossier.onward':
    'Hires further subcontractors on: {projects}. In construction a subcontractor may not pass on the whole of its contract, nor keep only the coordination (Act of 15 May 2024, art. 147). Check that this company still carries out part of the work itself; the contract may limit more.',
  'dossier.companyDocuments': 'Company documents',
  'dossier.postingOf': 'How {name} is engaged',
  'dossier.posting': 'Engaged as',
  'dossier.posting.unknown': 'Not recorded',
  'dossier.posting.domestic': 'Employed in Belgium',
  'dossier.posting.posted': 'Posted to Belgium',
  'dossier.posting.exempt': 'Exempt, according to the adviser',
  'dossier.postingNote': 'Why exempt (optional)',
  'dossier.save': 'Save',
  'dossier.cancel': 'Cancel',
  'dossier.askAdviser':
    'Posted to Belgium, with no current {kinds} recorded. A Limosa declaration is due before a posted worker starts unless an exemption applies, and your company must report a worker who cannot show the receipt (the L-1 form). For an A1, ask your adviser.',
  'dossier.longPosting':
    'More Belgian pay and working terms apply from {from}, when this posting passes twelve months. If the posting employer sends a reasoned notice by {notice}, that becomes {later}. Ask them what they plan.',
  'dossier.longPostingPassed':
    'This posting passed twelve months: more Belgian pay and working terms apply since {from}, or from {later} if the posting employer sent a reasoned notice by {notice}. Ask them which it is.',
  'dossier.longPostingLimit':
    'Counted from the start recorded here. An earlier posting counts too, and so do the months of a posted colleague this worker replaced for the same task at the same place (Act of 5 March 2002, art. 5, § 2).',
  'dossier.limosaSeen': 'Limosa receipt seen on',
  'dossier.limosaToday': 'Seen today',
  'dossier.limosaOf': 'Limosa receipt of {name}',
  'dossier.limosaHint':
    'Only the day is kept, not the receipt. If the declaration ends and work goes on, ask for the new receipt.',
  'dossier.noWorkers': 'No one works for this company today or starts within 30 days.',
  'dossier.noRule':
    'Recorded by hand. Flie sends nothing and checks no reference with a government service.',
  'dossier.limosaService': 'Open Limosa',
  'dossier.kboService': 'Open the Crossroads Bank for Enterprises',
  'dossier.reference': 'Reference (optional)',
  'dossier.validFrom': 'Valid from',
  'dossier.validUntil': 'Valid until (optional)',
  'dossier.checkedToday': 'I saw the original today',
  'dossier.change': 'Change',
  'dossier.changeOf': 'Change {document}',
  'dossier.withdraw': 'Withdraw',
  'dossier.withdrawOf': 'Withdraw {document}',
  'dossier.none': 'No documents recorded.',
  'dossier.unreadable':
    'Flie cannot decrypt this permit: the installation’s key is missing or not the one it was saved with. You can still remove it.',
  'dossier.add': 'Add a document',
  'dossier.addButton': 'Add',
  'dossier.kind': 'Document',
  'dossier.kind.limosa': 'Limosa declaration',
  'dossier.kind.a1': 'A1 certificate',
  'dossier.kind.work-permit': 'Work permit',
  'dossier.kind.qualification': 'Qualification',
  'dossier.kind.liability-insurance': 'Liability insurance',
  'dossier.kind.accident-insurance': 'Workplace accident insurance',
  'dossier.kind.ten-year-insurance': 'Ten-year liability insurance',
  'dossier.kind.recognition': 'Contractor recognition',
  'dossier.label.ten-year-insurance': 'Insurer and its company number (optional)',
  'dossier.label.recognition': 'Category and class (optional)',
  'dossier.reference.ten-year-insurance': 'Policy number (optional)',
  'dossier.reference.recognition': 'Register number (optional)',
  'dossier.hint.ten-year-insurance':
    'For works on a dwelling that need an architect, the contractor gives the client and the architect the certificate before starting (Act of 31 May 2017, art. 12).',
  'dossier.hint.recognition':
    'On works for a public authority, each subcontractor must meet the recognition rules for its share (royal decree of 14 January 2013, art. 78/1).',
  'dossier.kind.other': 'Other',
  'dossier.label': 'Name',
  'dossier.country': 'Issued by (optional)',
  'dossier.countryUnknown': 'Not recorded',
  'dossier.issuedIn': 'issued in {country}',
  'dossier.fromOpen': 'from {from}',
  'dossier.fromTo': '{from} to {to}',
  'dossier.notChecked': 'original not seen',
  'dossier.checkedOn': 'original seen on {date}',
  'dossier.validity.valid': 'Valid',
  'dossier.validity.ending': 'Ends soon',
  'dossier.validity.ended': 'Ended',
  'dossier.validity.future': 'Not yet valid',
  'dossier.refused.too-many-documents':
    'At most 20 documents per worker or company. Withdraw one first.',
  'dossier.refused.stale-version': 'Someone changed this meanwhile; it was read again.',
  'dossier.refused.future': 'That day is still to come.',
  'dossier.refused.choice-off':
    'Your company’s choice to record this is switched off under Settings, Company choices.',
  'dossier.refused.withdrawn': 'This document was withdrawn.',
  'dossier.refused.label': 'Give the document a name.',
  'dossier.refused.validFrom': 'Enter the first day it is valid.',
  'dossier.refused.validUntil': 'The last day cannot come before the first.',
  'dossier.refused.field': 'Check the fields and try again.',
  'safety.title': 'Safety qualifications',
  'safety.none': 'No safety qualifications recorded.',
  'safety.add': 'Add a safety qualification',
  'safety.addFor': 'Add a safety qualification for {name}',
  'safety.kind': 'Qualification',
  'safety.kind.basic-safety': 'Basic safety training (such as VCA)',
  'safety.kind.work-at-height': 'Working at height',
  'safety.kind.scaffolding': 'Scaffolding',
  'safety.kind.forklift': 'Forklift',
  'safety.kind.crane': 'Crane',
  'safety.kind.first-aid': 'First aid',
  'safety.kind.other': 'Other',
  'safety.label': 'Name of the course (optional)',
  'safety.labelRequired': 'Name of the course',
  'safety.exemption': 'This is an exemption',
  'safety.exemptionReason': 'Why exempt',
  'safety.exempt': 'Exempt',
  'safety.exemptBecause': 'exempt: {reason}',
  'safety.issuer': 'Issued by (optional)',
  'safety.reference': 'Certificate number (optional)',
  'safety.obtainedOn': 'Obtained on',
  'safety.exemptFrom': 'Exempt from',
  'safety.validUntil': 'Valid until (optional)',
  'safety.noFixedValidity':
    'No fixed date in the royal decree; repeat regularly unless the employer can show the knowledge stays current through regular or continuing training and information, and through practical experience (art. 50bis § 3). PC 124 blue-collar workers: a refresher every 10 years. Leave the last day empty unless the certificate gives one.',
  'safety.exemptionChoice': 'Ground (optional)',
  'safety.exemptionChoice.own': 'Own wording',
  'safety.exemptionChoice.other-training':
    'Certificate showing the knowledge was gained through another training (art. 50bis § 2), needs proof',
  'safety.exemptionChoice.experience':
    'At least five years’ experience of work on temporary or mobile construction sites in the last ten (art. 50bis § 2), needs proof',
  'safety.exemptionChoice.established-abroad':
    'Employer or self-employed established in another EU member state who can show that comparable basic safety training conditions set in another EU member state are met (art. 50septies), needs proof',
  'safety.law.citation':
    'Royal decree of 25 January 2001, arts. 50bis to 50septies, inserted by the royal decree of 7 April 2023, in force 15 April 2023',
  'safety.lack.none': '{kind}: not recorded',
  'safety.lack.ended': '{kind}: ended on {date}',
  'safety.lack.future': '{kind}: valid only from {date}',
  'safety.lack.due':
    '{kind}: training due by {date}, within a month of the first day on a construction site known to Flie; if the worker started on construction sites earlier, the month has already passed',
  'safety.lack.dueFirst':
    '{kind}: site information needed before the first day; training due within one month of the first day on a construction site known to Flie, before the start if possible',
  'siteSafety.decreeAsks':
    'The royal decree asks for this for workers carrying out construction work on a temporary or mobile construction site: {kind} ({citation}). AI reading of the saved text, not legal advice. A warning never blocks.',
  'safety.refresher.source':
    'Source: PC 124 collective agreement of 12 May 2022, art. 11/1, added by the agreement of 19 March 2026 and made generally binding by the royal decree of 3 September 2026 (Belgian Gazette of 28 September 2026); for blue-collar workers of PC 124 employers; the agreement takes effect on 1 April 2026 (art. 5), binding from that day (Act of 5 December 1968, art. 32); AI reading, not legal advice.',
  'safety.refresher.past': 'PC 124 refresher due since {date}.',
  'safety.refresher.soon': 'PC 124 refresher due within 30 days, by {date}.',
  'safety.refresher.later': 'PC 124 refresher due by {date}.',
  'safety.refresher.unknown-entry':
    'First PC 124 refresher due: unknown, depends on when the worker entered the sector (by 31 December 2035 at the latest if before 1 April 2026, otherwise ten years after entry).',
  'safety.refresher.not-known': 'PC 124 refresher: not known to apply.',
  'safety.refresher.not-art6':
    'PC 124 refresher: unknown, the recorded exemption ground is not one of art. 6 of the PC 124 agreement.',
  'safety.refresher.early.by-2035':
    'First PC 124 refresher due: unknown; at the latest {date} if this training counts under art. 6. The training is from before 1 April 2022; it counts under art. 6 only with a valid VCA certificate or a certificate or training issued or validated by Constructiv, which Flie does not know. If it has one, record that ground.',
  'safety.refresher.early.after-entry':
    'First PC 124 refresher due: unknown; ten years after entry into the sector, by {date}, if this training counts under art. 6. The training is from before 1 April 2022; it counts under art. 6 only with a valid VCA certificate or a certificate or training issued or validated by Constructiv, which Flie does not know. If it has one, record that ground.',
  'safety.refresher.early.entry-unknown':
    'First PC 124 refresher due: unknown; if this training counts under art. 6, it depends on when the worker entered the sector (by 31 December 2035 at the latest if before 1 April 2026, otherwise ten years after entry). The training is from before 1 April 2022; it counts under art. 6 only with a valid VCA certificate or a certificate or training issued or validated by Constructiv, which Flie does not know. If it has one, record that ground.',
  'safety.refresher.newVca':
    'A new VCA diploma counts as the refresher (art. 11/1 § 4); record it as a training with its date.',
  'safety.sectorEntry': 'Entered the construction sector on (optional)',
  'safety.pc124': 'PC 124 blue-collar worker',
  'safety.profileHint':
    'Mark a PC 124 blue-collar worker to see when the sector’s refresher is due. Your company’s record; Flie does not check it.',
  'safety.profile': 'PC 124 refresher',
  'safety.exemptionChoice.sector-experience':
    'At least five years in the sector in the last ten (PC 124 agreement, art. 6, as amended on 14 September 2023), needs proof',
  'safety.exemptionChoice.constructiv':
    'Constructiv attestation or validated training (PC 124 agreement, art. 6), needs proof',
  'safety.exemptionChoice.vca-certificate':
    'Valid VCA certificate (PC 124 agreement, art. 6), needs proof',
  'safety.exemptionChoice.agency-safety-pass':
    'Agency worker meeting the conditions of art. 3 of the agreement of 4 December 2014 on agency work in construction (125614/CO/124), such as a safety passport of at least 16 hours (PC 124 agreement, art. 6), needs proof',
  'safety.attestationDate': 'Enter the date on the attestation as the day obtained.',
  'safety.noFixedDate':
    'no fixed date in the royal decree; repeat regularly unless the employer can show the knowledge stays current through regular or continuing training and information, and practical experience',
  'safety.lack.infoFirst':
    '{kind}: site information needed before the first day on this site; the royal decree does not say whether once or for each site, so Flie reminds for each site',
  'safety.lack.info':
    '{kind}: site information needed before the first day on this site ({date}); the royal decree does not say whether once or for each site, so Flie reminds for each site',
  'safety.refused.too-many':
    'This worker already has 30 current safety records. Withdraw one first.',
  'safety.refused.label': 'Give the course a name.',
  'safety.refused.obtainedOn': 'Enter the day it was obtained.',
  'safety.refused.exemptionReason': 'Give the reason for the exemption.',
  'siteSafety.title': 'Safety qualifications on this site',
  'siteSafety.hint':
    'Choose which qualifications your company requires here. This is your company’s choice: Apart from basic safety training shown below, Flie does not say which training the law requires for this work. The plan warns when a planned worker lacks one; hours can always be recorded.',
  'siteSafety.readHint':
    'What your company requires on this site, and how the crew stands today. Ask the office to record what is missing.',
  'siteSafety.required': 'Required here by your company',
  'siteSafety.requiredList': 'Required here: {kinds}.',
  'siteSafety.noneRequired': 'Your company requires no safety qualification on this site.',
  'siteSafety.save': 'Save',
  'siteSafety.saved': 'Saved.',
  'siteSafety.crew': 'Crew on {date}',
  'siteSafety.allHeld': 'Holds what is required',
  'siteSafety.lacks': 'Missing',
  'siteSafety.noCrew': 'Nobody is assigned to this site.',
  'siteSafety.record': 'Record qualifications in the dossier',
  'siteSafety.temporaryMobile': 'Temporary or mobile construction site?',
  'siteSafety.temporaryMobile.yes': 'Yes',
  'siteSafety.temporaryMobile.no': 'No',
  'siteSafety.temporaryMobile.unknown': 'Unknown',
  'siteSafety.temporaryMobileHint': 'A fact about this site. One tap saves it.',
  'siteSafety.lawUnknown':
    'Record whether this is a temporary or mobile construction site, to see whether the royal decree asks for basic safety training.',
  'siteSafety.due': 'Due',
  // Risk assessments and toolbox talks per site (BC37, ADR 0089).
  'safetyRecords.title': 'Risk assessments and toolbox talks',
  'safetyRecords.hint':
    'What was assessed or talked about on this site, and where you keep it. Flie holds no copy and no attendance list. The Code of well-being at work asks for a risk analysis for the company, per group of posts and per person (art. I.2-6); Flie does not say whether this site needs one of its own.',
  'safetyRecords.none': 'None recorded for this site.',
  'safetyRecords.group.risk-assessment': 'Risk assessments',
  'safetyRecords.group.toolbox-talk': 'Toolbox talks',
  'safetyRecords.kind': 'Kind',
  'safetyRecords.kind.risk-assessment': 'Risk assessment',
  'safetyRecords.kind.toolbox-talk': 'Toolbox talk',
  'safetyRecords.add': 'Record a risk assessment or toolbox talk',
  'safetyRecords.addTalk': 'Record a toolbox talk',
  'safetyRecords.subject': 'Subject',
  'safetyRecords.subjectHint':
    'The work or the risk, such as working on the flat roof. No names and nothing about anyone’s health.',
  'safetyRecords.heldOn': 'Held on',
  'safetyRecords.madeOn': 'Made on',
  'safetyRecords.reviewOn': 'Look at it again on (optional)',
  'safetyRecords.reference': 'Reference, where you keep it (optional)',
  'safetyRecords.save': 'Record',
  'safetyRecords.saved': 'Recorded.',
  'safetyRecords.heldShown': 'held on {date}',
  'safetyRecords.madeShown': 'made on {date}',
  'safetyRecords.reviewShown': 'look at it again on {date}',
  'safetyRecords.referenceShown': 'reference {reference}',
  'safetyRecords.recordedShown': 'recorded on {date}',
  'safetyRecords.reviewDue': 'Due for review',
  'safetyRecords.remove': 'Remove',
  'safetyRecords.removeOne': 'Remove “{subject}”',
  'safetyRecords.confirmRemove': 'Remove “{subject}”? Remove only a line recorded by mistake.',
  'safetyRecords.removed': 'Removed.',
  'safetyRecords.siteArchived': 'This site is archived, so nothing can be recorded for it.',
  'safetyRecords.tooMany': 'This site already has 300 lines recorded.',
  'safetyRecords.future': 'The day cannot be after today.',
  'safetyRecords.window':
    'You can record a talk of today or the six days before. Ask the office for an earlier one.',
  'safetyRecords.notSupervised':
    'You did not supervise this site on that day. Ask the office to record it.',
  'safetyRecords.reviewOrder': 'The day to look at it again cannot be before the day it was made.',
  // Prior notice and safety coordination per site (BC23, ADR 0046).
  'coordination.title': 'Prior notice and safety coordination',
  'coordination.hint':
    'Advice from the royal decree of 25 January 2001 on temporary or mobile construction sites, worked out from the facts recorded here. Days are calendar days. Flie files nothing, decides nothing and blocks nothing, and no specialist has checked this reading.',
  'coordination.notice.title': 'Prior notice to the labour inspection',
  'coordination.notice.likelyRisk':
    'A prior notice appears to be needed: a risk activity on a site of more than five working days (art. 45, 1°). Send it by {sendBy} and post a copy on site by {postBy} (art. 46). The contractor in charge of execution sends it; with several, each one that starts work first (art. 45).',
  'coordination.notice.likelyRiskDays':
    'A prior notice appears to be needed: the risk activities take {days} working days together, more than five (art. 45, 1°). Send it by {sendBy} and post a copy on site by {postBy} (art. 46). The contractor in charge of execution sends it; with several, each one that starts work first (art. 45).',
  'coordination.notice.readings':
    'The recorded risk activities take {days} working days together, not more than five, but the site takes longer. Art. 45, 1° can be read as either duration, so check with your prevention adviser or the labour inspection.',
  'coordination.notice.likelySize':
    'A prior notice appears to be needed: the expected size of art. 26, § 2 (art. 45, 2°). Send it by {sendBy} and post a copy on site by {postBy} (art. 46). The contractor in charge of execution sends it; with several, each one that starts work first (art. 45).',
  'coordination.notice.notIndicated':
    'From the facts recorded, the site meets neither ground of art. 45 for a prior notice.',
  'coordination.notice.unknown':
    'Unknown whether a prior notice is needed (art. 45): a fact that decides it is not recorded.',
  'coordination.notice.recorded': 'Prior notice recorded as sent on {date}.',
  'coordination.notice.recordedWithReference':
    'Prior notice recorded as sent on {date}, reference {reference}.',
  'coordination.notice.late':
    'Recorded as sent fewer than 15 days before the expected start. Art. 47 allows a communication with the same data, at the latest on the first day, only for unforeseen and urgent works or when the time between the order and the start does not allow 15 days.',
  'coordination.notice.urgent':
    'For unforeseen and urgent works, or when the order leaves less than 15 days, a communication with the same data at the latest on the first day replaces it, posted on site the same day (art. 47).',
  'coordination.coordinator.title': 'Safety coordinator for the execution',
  'coordination.coordinator.needed':
    'A coordinator appears to be needed: two or more contractors (arts. 4 and 4septiesdecies). Works may start only after the appointment, so before {date} (arts. 4undecies and 16). {appointer}',
  'coordination.coordinator.neededNoDate':
    'A coordinator appears to be needed: two or more contractors (arts. 4 and 4septiesdecies). Works may start only after the appointment (arts. 4undecies and 16). {appointer}',
  'coordination.coordinator.notIndicated':
    'With one contractor recorded, the decree asks for no coordinator.',
  'coordination.coordinator.oneMore':
    'As soon as another contractor is called in, a coordinator has to be appointed (arts. 4nonies and 14).',
  'coordination.chainNote.one':
    'The project’s chain of companies names {count} contractors, but only one is recorded here. If another one works on this site, correct the number: a coordinator has to be appointed as soon as another contractor is called in because of unforeseen circumstances, except in force majeure (arts. 4nonies and 14).',
  'coordination.chainNote.unrecorded':
    'The project’s chain of companies names {count} contractors, but no number is recorded here. Record how many work on this site: with two or more, a coordinator has to be appointed (arts. 4decies and 15).',
  'coordination.coordinator.unknown':
    'Unknown whether a coordinator is needed: the number of contractors is not recorded (arts. 4 and 4septiesdecies). {appointer}',
  'coordination.coordinator.recorded': 'Coordinator recorded as appointed on {date}.',
  'coordination.coordinator.recordedWithCompany':
    'Coordinator recorded as appointed on {date} ({company}).',
  'coordination.coordinator.late':
    'Recorded as appointed after the expected start: works may start only after the appointment, save force majeure (arts. 4undecies and 16, § 2).',
  'coordination.appointer.principal':
    'The principal appoints, from 500 m² or for annex V works (art. 15).',
  'coordination.appointer.execution-management':
    'Below 500 m², the management in charge of controlling the execution appoints, such as an architect who controls it, or failing one the management in charge of execution, such as the contractor (art. 4decies).',
  'coordination.appointer.unknown':
    'Who appoints is unknown until the surface and annex V are recorded (arts. 4decies and 15).',
  'coordination.records':
    'With a coordinator, the safety and health plan or, on smaller sites, a written agreement (arts. 26 to 29), the coordination journal (arts. 31 to 33) and the post-intervention file (arts. 34 and 43) are records the company keeps or contributes to.',
  'coordination.missing': 'Not recorded, so shown as unknown: {facts}.',
  'coordination.unknownDay': 'an unknown day',
  'coordination.unknown': 'Unknown',
  'coordination.yes': 'Yes',
  'coordination.no': 'No',
  'coordination.fact.startsOn': 'Expected first working day',
  'coordination.fact.surface': 'Surface of the construction',
  'coordination.fact.annexV': 'Annex V works',
  'coordination.fact.riskActivities': 'Risk activities (art. 26, § 1)',
  'coordination.fact.workingDays': 'Expected working days',
  'coordination.fact.peakWorkers': 'Most workers at the same time',
  'coordination.fact.manDays': 'Expected man-days',
  'coordination.fact.contractors': 'Contractors on the site, yours included',
  'coordination.fact.noticeSentOn': 'Prior notice sent on',
  'coordination.fact.noticeReference': 'Notice reference',
  'coordination.fact.coordinatorAppointedOn': 'Coordinator appointed on',
  'coordination.fact.coordinatorCompany': 'Coordinator’s company',
  'coordination.surface.under-500': 'Below 500 m²',
  'coordination.surface.500-or-more': '500 m² or more',
  'coordination.annexVHint':
    'Annex V: building or demolishing bridges, tunnels, viaducts, aqueducts, water towers, towers, pylons or factory chimneys.',
  'coordination.risk.none': 'None of them',
  'coordination.risk.some': 'One or more',
  'coordination.risk.which': 'Which activities',
  'coordination.risk.days': 'Planned working days: {activity}',
  'coordination.risk.burial-sinking-falling':
    'Risk of burial, sinking or falling, such as trenches deeper than 1.20 m, work near quicksand or silt, or a fall of 5 m or more',
  'coordination.risk.chemical-biological': 'Chemical or biological agents with a particular risk',
  'coordination.risk.ionising-radiation': 'Ionising radiation with controlled or supervised zones',
  'coordination.risk.high-voltage-or-pressure':
    'Near high-voltage lines or cables, or pipes at 15 bar or more',
  'coordination.risk.drowning': 'Risk of drowning',
  'coordination.risk.underground-tunnel': 'Underground and tunnel works',
  'coordination.risk.diving': 'Diving',
  'coordination.risk.overpressure': 'Work under overpressure',
  'coordination.risk.explosives': 'Use of explosives',
  'coordination.risk.heavy-prefabricated': 'Assembling or dismantling heavy prefabricated elements',
  'coordination.count.button': 'Count from the plan and the chain',
  'coordination.count.plan':
    'Planned here from {from} to {to}: {days} working days, at most {peak} people at the same time, {manDays} man-days.',
  'coordination.count.noPlan': 'Nothing is planned here in the 36 weeks from {date}.',
  'coordination.count.chain': 'Contractors in the project’s chain: {count}.',
  'coordination.count.noChain': 'No contractors are recorded in the project’s chain.',
  'coordination.count.hint':
    'This counts only what is in Flie so far. Raise the figures for work and crews not planned yet.',
  'coordination.count.take': 'Fill in these figures',
  'coordination.annex.button': 'Show the data for the prior notice',
  'coordination.annex.title': 'Data for the prior notice (annex II)',
  'coordination.annex.hint':
    'The twelve items annex II of the royal decree of 25 January 2001 asks for, with what Flie knows from this card, the site and the project’s chain. Check every line. Flie sends no notice and does not know through which service it is filed today; this has not been checked by a specialist.',
  'coordination.annex.sentOn': 'Date of the notice',
  'coordination.annex.address': 'Full address of the site',
  'coordination.annex.principal': 'Principal(s): name, address, telephone and fax',
  'coordination.annex.nature': 'Nature of the construction',
  'coordination.annex.management':
    'Execution, control and design management: name, address, telephone and fax',
  'coordination.annex.designCoordinator':
    'Safety and health coordinator(s) during the design: name, address, telephone and fax',
  'coordination.annex.coordinator':
    'Safety and health coordinator(s) during the execution: name, address, telephone and fax',
  'coordination.annex.startsOn': 'Expected start of the works on the site',
  'coordination.annex.duration': 'Expected duration of the works on the site',
  'coordination.annex.peakWorkers': 'Expected maximum number of workers on the site',
  'coordination.annex.companies':
    'Planned number of companies and self-employed persons on the site',
  'coordination.annex.selected': 'Companies already selected',
  'coordination.annex.days': '{count} working days',
  'coordination.annex.missing': 'Not known in Flie; fill it in.',
  'coordination.annex.addContact': 'Add the rest of these details; Flie holds only the name.',
  'coordination.annex.checkManagement':
    'The main contractor in the chain. Check whether it is the management meant here, and add the others and the contact details.',
  'coordination.annex.copy': 'Copy as text',
  'coordination.annex.copied': 'Copied.',
  'coordination.annex.copyFailed': 'Copying was refused. Select the list and copy it yourself.',
  'coordination.count.taken': 'Filled in below. Correct them and save.',
  'coordination.save': 'Save',
  'coordination.saved': 'Saved.',
  'coordination.person': 'Coordinator in Flie (optional)',
  'coordination.person.none': 'Nobody linked',
  'coordination.person.workers': 'Workers',
  'coordination.person.members': 'Members',
  'coordination.person.hint':
    'Only when the coordinator is already a worker or member in Flie. The site’s supervisor sees the name, to know whom to contact. Erasing the person removes the link; the company stays.',
  'coordination.person.contact': 'Coordinator to contact on site: {name}.',
  'siteDust.title': 'Dust on site (Flanders)',
  'siteDust.scope':
    'For building, demolition and infrastructure works in the open air carried out by a contractor.',
  'siteDust.oneOf':
    'When crushing, sandblasting, polishing, grinding, drilling, milling, sawing or demolishing, take at least one of these measures, as far as safety allows. This does not apply when the works on the site last less than a day in total (art. 6.12.3).',
  'siteDust.screen': 'Screen off the work with cloths or sheets',
  'siteDust.mist': 'Mist the place where the work is done',
  'siteDust.wet': 'Wet the material at the equipment that makes the dust',
  'siteDust.extract':
    'Use direct dust extraction on breakers, polishers, grinding discs, drills, milling machines and sanders',
  'siteDust.more': 'Other dust rules',
  'siteDust.low': 'Keep dust from the works as low as possible.',
  'siteDust.demolition':
    'Demolition in dry weather, or in wind that visibly spreads dust: mist or wet as far as safety allows, except for demolition that lasts less than a day.',
  'siteDust.speed':
    'Vehicles drive at most 20 km/h on a building site. On road works: at most 30 km/h from 3,500 kg gross weight, and at most 40 km/h below that.',
  'siteDust.equipment':
    'Maintain and check equipment that makes or removes dust, and replace dust filters in time.',
  'siteDust.instructions':
    'Give your own staff and the staff of others procedures and instructions for dusty work and for moving, loading and unloading dusty materials, with the relevant points of annex 6.12.',
  'siteDust.article': '(art. {articles})',
  'siteDust.source':
    'VLAREM II, chapter 6.12, binding on contractors since 1 January 2017, as read on 23 December 2026. Not validated by a specialist. Flie records nothing here and blocks nothing.',
  'siteWater.title': 'Lowering groundwater (Flanders)',
  'siteWater.scope':
    'For a dewatering that is technically needed to carry out works or lay utilities.',
  'siteWater.free': 'No notification or permit under rubric 53 when all four limits are met:',
  'siteWater.day': 'less than 1,000 m³ pumped a day',
  'siteWater.year': 'less than 10,000 m³ pumped a year',
  'siteWater.depth': 'groundwater lowered to at most 4 m below ground level',
  'siteWater.duration': 'at most 14 days after the dewatering starts',
  'siteWater.zone':
    'This does not hold inside a type III protection zone around a drinking-water source.',
  'siteWater.classes': 'Otherwise the net volume pumped decides:',
  'siteWater.class.small': 'up to 30,000 m³: class 3, a notification',
  'siteWater.class.middle':
    'more than 30,000 and up to 180,000 m³: class 3 when the groundwater stays within 4 m below ground level and at most 1,000 m³ a day is pumped, otherwise class 2, a permit',
  'siteWater.class.large': 'more than 180,000 m³: class 1, a permit',
  'siteWater.more': 'Conditions for a dewatering in class 1, 2 or 3',
  'siteWater.pump':
    'A recognised drilling company places the pump and reports each flow meter by the third working day after placing it, and again after removing it.',
  'siteWater.meter':
    'Write down each flow meter’s reading on the first five working days, then every week.',
  'siteWater.well':
    'Place at least one monitoring well: one more for each further 150 m of an excavation’s edge, and one per 400 m along a line. Not needed when the water flows by gravity to a collecting pit.',
  'siteWater.control':
    'The pumps are controlled automatically, so the groundwater drops no further than each building phase needs.',
  'siteWater.cascade':
    'In this order: pump less or return the water to the ground, use it, discharge it to surface water or a rainwater drain, and only then to the sewer.',
  'siteWater.return':
    'Is water pumped for more than 30 days from a building pit, and is it clean enough? Then at least part goes back into the ground when that is possible within 200 m of pipe (500 m for class 1 of more than six months). If the water is also lowered more than 6 m below ground level: at least 75%. The permit may say otherwise. Not for works permitted or notified before 1 July 2025 and started by 31 December 2026.',
  'siteWater.sewer':
    'No discharge to a public sewer when surface water or a rainwater drain lies within 200 m. More than 10 m³ an hour to a public sewer needs the express consent of the operator of the treatment plant it leads to.',
  'siteWater.stop':
    'Lower the groundwater no longer than the phase needs. If the project stops for more than four weeks, adjust the dewatering to a plan approved by an expert.',
  'siteWater.sample':
    'Within 20 m of a plot with a known or possible soil pollution risk, a recognised laboratory samples and analyses the water.',
  'siteWater.permit':
    'The permit can set other conditions, and some dates differ for a dewatering permitted or notified before 1 July 2025.',
  'siteWater.source':
    'VLAREM II, annex 1, rubric 53 (version from 3 November 2026) and arts. 5.53.6.1.1 to 5.53.6.1.6 (from 8 April 2025), as read on 23 December 2026. Not validated by a specialist. Flie classifies, records and files nothing.',
  'siteCrusher.jump': 'Rubble crusher',
  'siteWaste.jump': 'Construction waste',
  'siteWaste.title': 'Construction waste (Brussels)',
  'siteWaste.hazardous':
    'Always keep hazardous waste apart, also on a site without a permit or notification.',
  'siteWaste.sort':
    'Sort the other construction waste, or have it taken to a permitted facility that sorts it.',
  'siteWaste.document':
    'Waste leaves with a traceability document, filled in and signed before you drive. Have it in the vehicle, or be able to show it at once.',
  'siteWaste.own':
    'Your own waste, up to 500 kg, to a collection or processing facility: no document in the vehicle and no registration as a carrier. Above 500 kg, both are needed.',
  'siteWaste.depot':
    'To your own company’s collection point in Brussels, under the same company number: no document and no registration as a carrier. Keep a list of the places the waste comes from.',
  'siteWaste.office': 'What the office arranges and keeps',
  'siteWaste.fields':
    'The document states the date, you as the holder and the place of collection, the collector and carrier with their numbers, the facility, the treatment code (D or R), the amount, the description and the waste code. Hazardous waste needs more. An invoice with all of this can replace it.',
  'siteWaste.handover':
    'Whoever accepts the waste signs the document. For non-hazardous waste collected from you, one document a year at least is enough.',
  'siteWaste.customer':
    'When you take care of the waste from works at a customer’s place, give the owner or manager there a traceability document.',
  'siteWaste.register':
    'Keep the documents in your waste register at your place of business, for at least five years (ordinance, art. 45, § 3).',
  'siteWaste.source':
    'Brussels government decree of 1 December 2016 (Brudalex) and waste ordinance of 14 June 2012, read in the text saved for Flie. A selection: excavated soil and recycled aggregates have their own rules, and the rules on asbestos waste are not included. Not validated by a specialist.',
  'siteWaste.flanders.title': 'Construction waste (Flanders)',
  'siteWaste.flanders.sort':
    'Keep each kind of waste apart, among others rubble, wood, metal, glass, aerated concrete, plasterboard, hard plastics and films, and always hazardous waste and anything with asbestos or suspected of it. From 1 January 2027 also glass wool, rock wool and bituminous roofing.',
  'siteWaste.flanders.mixed':
    'One container for mixed construction waste is allowed only for dry, non-hazardous waste straight from the site, never with asbestos, and only if one of these holds: the connected space for containers is 40 m² at most, the whole site gives less than 40 m³ of mixed construction waste, or the safety coordinator has stated with reasons why it cannot come free separately.',
  'siteWaste.flanders.refused':
    'The collector looks into the mixed container before loading. Hazardous waste, electrical equipment or asbestos in it means that the container is refused and you take those out.',
  'siteWaste.flanders.form':
    'Waste travels with an identification form, digital since 2023, also when you carry your own waste.',
  'siteWaste.flanders.own':
    'No form is needed when a small contractor with fewer than ten workers takes its own waste to a collection point, or for waste from maintenance at a customer’s place. Still ask for the receipt.',
  'siteWaste.flanders.responsible':
    'The contractor for the works is responsible for collecting the waste separately and having it removed correctly.',
  'siteWaste.flanders.plan':
    'Have a waste management and demolition plan ready before the start of works that need an environmental permit, above 1,000 m³ for non-residential buildings or 5,000 m³ for mainly residential ones, except single-family houses. For demolition, renovation or dismantling in infrastructure works, and maintenance of infrastructure, the limit is 250 m³.',
  'siteWaste.flanders.demolition':
    'For demolition, renovation or dismantling above those limits: before handover, send the demolition management organisation the receipts for hazardous and possibly contaminated waste, and give the permit holder the demolition certificate.',
  'siteWaste.flanders.receipt':
    'Get a receipt for each handover of waste, and be able to show it for at least five years.',
  'siteWaste.flanders.register':
    'Keep a register of the waste you produce and bring it up to date at least every month. A collection of identification forms can serve, completed with the removals that needed none.',
  'siteWaste.flanders.source':
    'VLAREMA (Flemish government decree of 17 February 2012) and Materials Decree of 23 December 2011, read in the text saved for Flie. A selection: excavated soil and the asbestos inventory have their own rules. Not validated by a specialist.',
  'siteWaste.wallonia.title': 'Construction waste (Wallonia)',
  'siteWaste.wallonia.sort':
    'Sort the waste as the rules in force require. Flie has not read the detailed list of what to keep apart: ask the office or the collector.',
  'siteWaste.wallonia.hazardous':
    'Never mix hazardous waste with anything else, not even with another kind of hazardous waste, unless a permit allows it. It leaves with a traceability document.',
  'siteWaste.wallonia.abandon':
    'Leave no waste behind and take it only to places meant or authorised for it.',
  'siteWaste.wallonia.storage':
    'Where the unsorted waste stored on site is a classified activity (heading 45.92.01): keep it in marked areas, burn nothing, keep waste other than inert waste in a container or otherwise from polluting soil and water, have a full container removed within two working days, and store inert waste neatly.',
  'siteWaste.wallonia.handover':
    'Hand the waste to a collector, dealer or facility that has the approval, registration or permit for it, unless you treat it yourself.',
  'siteWaste.wallonia.own':
    'You may carry your own hazardous waste without approval as a carrier up to 250 kg a month, to a collector or facility authorised for it.',
  'siteWaste.wallonia.register': 'Whoever produces hazardous waste keeps a waste register.',
  'siteWaste.wallonia.classified':
    'For that classified storage: a readable sign at the entrance, a named person in charge, a work plan, and a register or the collected receipts, kept until at least three years after the site ends.',
  'siteWaste.wallonia.source':
    'Walloon decree of 9 March 2023 on waste and Walloon government decree of 27 May 2004 on storage on site (unofficial consolidated text), read in the text saved for Flie. A selection: from which amount storage is classified, and the detailed sorting rules, were not read. Not validated by a specialist.',
  'siteRules.office': 'What the office arranges',
  'siteAsbestosFlanders.title': 'Removing asbestos (Flanders)',
  'siteAsbestosFlanders.release':
    'No asbestos fibres or dust may escape while you carry, load or unload the waste. Pack or cover it.',
  'siteAsbestosFlanders.method':
    'Wet or fix the material first. Take the pieces away one by one, preferably by hand with hand tools, and only as a last resort with slow-turning tools. Do not throw or break them, and store them in closed packaging. Wear a P3 dust mask or an equivalent one. No minors may be present.',
  'siteAsbestosFlanders.tools':
    'Never use fast tools such as sanding discs, grinders or drills on asbestos, nor a high-pressure cleaner or an air compressor.',
  'siteAsbestosFlanders.apart':
    'Store asbestos apart, and never mix it with other demolition waste.',
  'siteAsbestosFlanders.who':
    'Without a specialised company you may remove only what comes away with simple actions, such as unscrewing: bonded asbestos that is undamaged or shows no loose fibres; damaged bonded asbestos in an outdoor application, with no third parties present; and cords, seals, gaskets and brake linings. Bonded asbestos may not change in state while it is removed. A specialised company does everything else.',
  'siteAsbestosFlanders.federal':
    'The federal rules on worker safety, such as the inventory, the notification and the training, apply as well. They can be stricter.',
  'siteAsbestosFlanders.source':
    'VLAREM II, art. 6.4.0.1, as read on 24 December 2026. The rules for asbestos waste and the asbestos inventory are not here. Not validated by a specialist. Flie reports nothing and stops no work.',
  'siteDischarge.title': 'Discharging pumped groundwater (Flanders)',
  'siteDischarge.order':
    'Discharge only what cannot be pumped less, returned to the ground or used. Do not use water from on or near a possibly polluted plot. No sewer if surface water or a rainwater drain can be reached over public land with a pipe of at most 200 m, unless the permit says otherwise.',
  'siteDischarge.surface':
    'Every unclassified discharge, also to a sewer, and every classified discharge except to a sewer with a treatment plant: a pH from 6.5 to 9, or the natural pH of the groundwater, at most 60 mg/l of suspended solids and a BOD of at most 25 mg/l. Such a classified discharge also has at most 0.5 ml/l of settleable solids, 5 mg/l of oils and similar substances and 3 mg/l of detergents. The permit can set other values.',
  'siteDischarge.sewer':
    'Classified, to a public sewer with a treatment plant: a pH from 6 to 9.5, at most 1 g/l of suspended solids and 0.5 g/l of grease and oil, and nothing that endangers sewer staff, blocks or damages pipes, or disturbs pumps and treatment.',
  'siteDischarge.flow':
    'To discharge more than 10 m³ an hour into a public sewer with a treatment plant, you first need the express agreement of the plant’s operator.',
  'siteDischarge.measure':
    'For a classified discharge the volume and the quality of the water are measured.',
  'siteDischarge.class':
    'Discharging has its own class beside the pumping itself (rubric 3.8). Whether it needs a notification or a permit depends among others on hazardous substances, the volume a day and the duration.',
  'siteDischarge.hazardous':
    'Hazardous substances (annex 2C) may be discharged only within the limits of the permit, or below the test value in annex 2.3.1, article 3. Have the water analysed near a polluted plot.',
  'siteDischarge.source':
    'VLAREM II, art. 4.2.9.1 (since 8 April 2025), arts. 5.53.6.1.3 and 6.2.2.1.2, § 5, and annex 1, rubric 3.8 (version of 3 November 2026), as read on 24 December 2026. A selection. Not validated by a specialist. Flie measures and notifies nothing.',
  'siteHours.title': 'Working hours of a site (Brussels)',
  'siteHours.hours':
    'Work only from Monday to Friday between 7:00 and 19:00, and not on public holidays. This also holds for deliveries and for starting up the site.',
  'siteHours.loud':
    'Driving piles or sheet piles, crushing rubble and using jackhammers: only between 7:00 and 16:00.',
  'siteHours.posted': 'If other hours apply, the decision or the request hangs on the site.',
  'siteHours.trees':
    'Trees and hedges to be kept inside the block: store no material, do not manoeuvre and place no huts above the roots, and protect roots, trunk and crown.',
  'siteHours.scope':
    'These hours do not hold for private persons working on their own home with normal nuisance, for railway, metro and tram tracks, nor for works that fall under the rules for sites on the public road.',
  'siteHours.other':
    'Other hours are possible for a site outside inhabited areas, for work without noise, and for work that cannot be interrupted for technical, safety or traffic reasons. For a site under an environmental permit, look in that permit.',
  'siteHours.request':
    'The client asks the mayor for other hours by registered letter, at least ten working days before. Without a decision within seven working days, the hours asked apply only if the work really is one of those cases.',
  'siteHours.permit':
    'Some sites also need an environmental declaration to the municipality before the start (class 3): among others with more than 50 kW of installed power, or when more than 500 m² is converted or demolished in a building, structure or pipe permitted before 1 October 1998. See rubric 28-1 of the Brussels list.',
  'siteHours.source':
    'Regional Urban Planning Regulation of 21 November 2006, title III, as read on 24 December 2026. The Region is preparing a new regulation: check whether it applies already. The municipality or the permit can ask more. Not validated by a specialist. Flie sends nothing.',
  'siteWaterBrussels.title': 'Lowering groundwater (Brussels)',
  'siteWaterBrussels.before':
    'Do not start a motor pump to lower the groundwater for works before the declaration or permit is in order. There is no minimum volume.',
  'siteWaterBrussels.follow':
    'Follow the permit: the highest volume a day, the meter readings, where the water goes, the duration and what to do at the end. Watch nearby wells, pipes and buildings.',
  'siteWaterBrussels.meter':
    'Pump through a meter that meets the rules, and keep its readings. A mobile meter is checked every year by a recognised body.',
  'siteWaterBrussels.which':
    'The file always goes to Brussels Environment, not to the municipality: a declaration (class 1C), or a permit (class 1D) in a Natura 2000 site or a nature or forest reserve. The volume makes no difference (rubric 62-1).',
  'siteWaterBrussels.outside':
    'Outside these rules: pumping without a motor, treating polluted groundwater, and pumps that keep the cellar dry of a building that already stood on 1 April 2019. Polluted groundwater has its own rules: a soil pollution expert must first prepare the file.',
  'siteWaterBrussels.file':
    'The file holds among others a plan with the exact points, the number and depth of the wells, the groundwater level measured on site, the expected lowering, the highest volume a day with its calculation, a geologist’s analysis of the subsoil, known pollution nearby, where the water goes, the measures for the surroundings and the planning.',
  'siteWaterBrussels.consent':
    'If the pump stands on someone else’s plot, add the owner’s written consent.',
  'siteWaterBrussels.polluted':
    'If the plot is in category 3 or 4 of the soil inventory, ask a soil pollution expert first.',
  'siteWaterBrussels.driller':
    'A recognised drilling company becomes compulsory only from a date the minister still has to set, according to the guidance that was read.',
  'siteWaterBrussels.source':
    'Brussels decree of 8 November 2018 on groundwater abstraction (in force since 1 April 2019, its list of classes and guidance of Brussels Environment, as read on 24 December 2026. Later changes were not checked. Not validated by a specialist. Flie records and files nothing.',
  'siteFinds.jump': 'Archaeological finds',
  'siteFinds.stop':
    'Found something in the ground that may be archaeological, such as an old wall, a grave, pottery or coins? Stop at that spot and tell your supervisor at once. This advice and these examples are Flie’s; the lines below come from the text.',
  'siteFinds.office': 'What it can mean for the works',
  'siteFinds.flanders.title': 'Archaeological finds (Flanders)',
  'siteFinds.flanders.leave':
    'Leave the find and the ground around it unchanged, protect them from damage, and keep them accessible for the Flemish heritage agency.',
  'siteFinds.flanders.report':
    'Whoever finds something they know, or should reasonably suspect, to have archaeological value reports it to the agency within three days.',
  'siteFinds.flanders.period':
    'This lasts until the tenth day after the report. The agency can shorten or extend the period. Once it has passed, the duty to preserve the reported find ends.',
  'siteFinds.flanders.compensation':
    'If the agency extends the ten days, the owner or user of the land can claim compensation for proven damage from the 31st day after the report, but not if they did not follow these duties.',
  'siteFinds.flanders.source':
    'Immovable Heritage Decree of 12 July 2013 and, for the compensation, the Flemish government decree of 16 May 2014, read in the text saved for Flie. A selection: archaeological research required before a permit is not included. Not validated by a specialist.',
  'siteFinds.brussels.title': 'Archaeological finds (Brussels)',
  'siteFinds.brussels.leave':
    'Leave the find and the place where it was found as they are, protect them from damage, and keep them accessible for the Region.',
  'siteFinds.brussels.report':
    'Whoever makes the find reports it within three days to the owner of the site and to the Region, and also to the permit holder when the works are carried out under an urban planning or subdivision permit.',
  'siteFinds.brussels.period':
    'The Region has at most twenty-one working days from the report to examine and excavate. That period can be suspended, and the government can extend it for finds of exceptional value.',
  'siteFinds.brussels.permit':
    'A permit whose works could destroy the find wholly or partly is suspended during those periods. It lapses if the site is listed or protected.',
  'siteFinds.brussels.source':
    'Brussels Planning Code (CoBAT), read in the text saved for Flie. A selection. Not validated by a specialist.',
  'siteFinds.wallonia.title': 'Archaeological finds (Wallonia)',
  'siteFinds.wallonia.leave':
    'Leave the find and the area around it as they are, protect them from damage, and keep them accessible for a visit by the heritage service.',
  'siteFinds.wallonia.report':
    'Whoever makes the find reports it within three working days to the municipality where it was made and to the service the Walloon government designated.',
  'siteFinds.wallonia.period':
    'This lasts until the fifteenth day after the service received the report. The service can shorten or renew the period.',
  'siteFinds.wallonia.permit':
    'For a find while a permit is being carried out, the government can suspend the permit for at most sixty days, not counting bad-weather days, or withdraw it.',
  'siteFinds.wallonia.compensation':
    'The Region compensates some proven damage, for example from a suspended permit. None is due if the owner and the contractor did not report the find.',
  'siteFinds.wallonia.source':
    'Walloon Heritage Code of 28 September 2023, read in the text saved for Flie. A selection. Not validated by a specialist.',
  'siteAsbestos.title': 'Asbestos before and during works',
  'siteAsbestos.jump': 'Asbestos',
  'siteAsbestos.scope':
    'For maintenance, repairs, removing materials and demolition, for any customer, also a private one.',
  'siteAsbestos.identify':
    'Before starting, take every measure needed to identify materials that may contain asbestos.',
  'siteAsbestos.inventory':
    'If the customer is an employer, ask for the parts of the asbestos inventory that matter for your works. You may not start without them. For demolition or works that can expose people to asbestos, the customer first adds the parts that are hard to reach.',
  'siteAsbestos.doubt': 'At the slightest doubt, treat the material as asbestos.',
  'siteAsbestos.found': 'If you find suspect material that isn’t in the inventory',
  'siteAsbestos.stop':
    'Tell the customer at once. Stop work wherever more of it may be and in every zone that may be contaminated.',
  'siteAsbestos.close': 'Mark and fence off those zones and keep unauthorised people out.',
  'siteAsbestos.resume':
    'Don’t restart until the material has been analysed, the inventory and the management programme are up to date, the work plan is adapted where needed and your workers are protected.',
  'siteAsbestos.works': 'If the works themselves involve asbestos',
  'siteAsbestos.who':
    'Only recognised firms may demolish or remove asbestos. A firm on the federal employment service’s list may also do the “simple operations” of annex VI.3-2. That list names the materials or uses the firm may work on: check that yours is there.',
  'siteAsbestos.notify':
    'Notify the local labour inspection for well-being at work (TWW/CBE) and your occupational doctor before the works start; for demolition and removal, at least 15 calendar days before. Also send the notice to the employer where you’ll work. Urgent works need the inspection’s written agreement.',
  'siteAsbestos.plan':
    'Make a work plan first. Asbestos goes out before demolition, unless that is the greater risk.',
  'siteAsbestos.training':
    'Workers who may be exposed are trained before the first time and every year after. Those who demolish or remove asbestos follow a separate basic course and a yearly refresher.',
  'siteAsbestos.health': 'Each worker has a health assessment before being exposed.',
  'siteAsbestos.source':
    'Code of well-being at work, Book VI, titles 3 and 4, as amended from 22 December 2025 and read on 23 December 2026. The regions have their own asbestos rules, which are not included here. Not validated by a specialist. Flie notifies nobody and stops no work.',
  'asbestos.title': 'Asbestos',
  'asbestos.workerLink': 'Suspect material? (asbestos)',
  'asbestos.siteLink': 'Asbestos: answered',
  'asbestos.siteLinkOpen': 'Asbestos: not looked at yet',
  'asbestos.siteLinkDoubt': 'Asbestos: in doubt',
  'asbestos.openFinds': '{count} not reported',
  'asbestos.off':
    'The asbestos question is off. An administrator can switch it on under Settings, Company choices.',
  'asbestos.before': 'Before the job',
  'asbestos.question': 'What is known about asbestos where you will work?',
  'asbestos.answer.none': 'Not looked at yet',
  'asbestos.answer.inventory': 'The customer’s asbestos inventory was received',
  'asbestos.answer.identified': 'An earlier identification or a laboratory result is used',
  'asbestos.answer.none-suspect': 'We touch no suspect material in this job',
  'asbestos.answer.no-existing': 'The job touches nothing that was already there',
  'asbestos.answer.doubt': 'In doubt',
  'asbestos.answeredOn': 'Day',
  'asbestos.reference': 'Reference (report or certificate number)',
  'asbestos.noClaim':
    'This records what your office knows. It doesn’t mean that there is no asbestos or that work may start.',
  'asbestos.request': 'Request to the customer',
  'asbestos.request.subject': 'Asbestos: information needed for {site}',
  'asbestos.request.job': 'Work: {job}, planned from {date}.',
  'asbestos.request.ask':
    'Could you send us, before that day, the asbestos inventory or certificate for the parts where we will work, or any laboratory result you have? If you have none, please tell us, so that we can agree on who has suspect material examined.',
  'asbestos.request.law':
    'We ask this because a contractor must take the measures needed to identify suspect materials before starting (Code of well-being at work, art. VI.3-10, § 1).',
  'asbestos.copy': 'Copy text',
  'asbestos.print': 'Print',
  'asbestos.copied': 'Copied.',
  'asbestos.copyFailed': 'Copying didn’t work. Select the text and copy it yourself.',
  'asbestos.finds': 'Suspect material found during the job',
  'asbestos.noFinds': 'Nothing recorded.',
  'asbestos.newFind': 'Record suspect material',
  'asbestos.note': 'What and where?',
  'asbestos.noNote': 'Suspect material',
  'asbestos.damaged': 'Broken or cut',
  'asbestos.damagedField': 'It was broken, drilled or cut',
  'asbestos.record': 'Record',
  'asbestos.recorded': 'Recorded. Also call your office: Flie warns nobody.',
  'asbestos.notTold': 'Customer: not recorded as told',
  'asbestos.followUp': 'Customer, analysis and restart',
  'asbestos.toldWhom': 'Who was told? (company or role, no person’s name)',
  'asbestos.toldAt': 'When',
  'asbestos.saveTold': 'Save who was told',
  'asbestos.result': 'Analysis',
  'asbestos.result.none': 'No result yet',
  'asbestos.result.asbestos': 'The sample contains asbestos',
  'asbestos.result.not-in-sample': 'No asbestos found in this sample',
  'asbestos.resultOn': 'Day of the result',
  'asbestos.restartOn': 'Work resumed on',
  'asbestos.restartBy': 'Who decided? (role or company, no person’s name)',
  'asbestos.saveOutcome': 'Save analysis and restart',
  'asbestos.restarted': 'Work resumed on {date}, decided by {by}.',
  'asbestos.notice': 'Notice to the customer',
  'asbestos.notice.subject': 'Suspect material found at {site}',
  'asbestos.notice.found':
    'During the work “{job}” we found material that may contain asbestos. Recorded on {date}.',
  'asbestos.notice.stopped':
    'Work must stop wherever more of it may be and in every zone that may be contaminated. Those zones must be marked and fenced off, and unauthorised people kept out.',
  'asbestos.notice.ask':
    'Please tell us who has the material analysed and who updates the inventory and the management programme. Work there can’t resume before that is done, the work plan is adapted where needed and the workers are protected.',
  'asbestos.notice.law': 'Code of well-being at work, art. VI.3-10, § 2.',
  'asbestos.source':
    'Code of well-being at work, art. VI.3-10, as in force since 22 December 2025. Whether it binds a self-employed person without staff in the same way is not known. The regions have their own rules, which are not included here. Not validated by a specialist. Flie sends nothing and stops no work.',
  'quoteAsbestos.title': 'Asbestos on the roof or facade?',
  'quoteAsbestos.question':
    'Before you offer work on a roof or facade in Flanders, ask whether the cladding, or a layer under it, contains asbestos.',
  'quoteAsbestos.fix':
    'Fixing something on or over asbestos cladding is prohibited, for example solar panels, an over-roof or a sign. So is fixing it on other cladding if that damages asbestos underneath, and enclosing or covering asbestos roof or facade cladding (Materials Decree, art. 33/1).',
  'quoteAsbestos.clean':
    'Cleaning or removing moss from asbestos cement cladding is prohibited (art. 33/2).',
  'quoteAsbestos.source':
    'Shown because this project has a site in Flanders. You can always send the quotation. Not validated by a specialist.',
  'siteCrusher.title': 'Rubble crusher on site (Flanders)',
  'siteCrusher.scope':
    'Storing and crushing the site’s own rubble needs a notification only (class 3) if all of this is true:',
  'siteCrusher.own': 'the waste comes from one specific building or demolition site or road works',
  'siteCrusher.half': 'at least half of the material is used again there after treatment',
  'siteCrusher.near':
    'it stands on the plot or an adjacent one, or at most 1,000 m from the road works',
  'siteCrusher.year': 'it runs for at most one year',
  'siteCrusher.other':
    'If one of these is not true, another class applies. Ask before the crusher arrives.',
  'siteCrusher.then': 'Under that notification:',
  'siteCrusher.hours':
    'No supply, processing or removal between 19:00 and 7:00 on weekdays, or on Saturdays, Sundays and public holidays.',
  'siteCrusher.days':
    'Process on at most sixty working days within one year. Store rubble and granulates for at most one year after the notification. Neither period can be extended.',
  'siteCrusher.material':
    'Only stony rubble and asphalt without tar. Nothing with tar, asbestos or other hazardous waste, and no other waste.',
  'siteCrusher.fence':
    'A fence keeps vehicles out for the whole period, and the access road can be closed.',
  'siteCrusher.person':
    'Someone with enough skill and knowledge of the conditions is always present during supply, removal and crushing. The supervising authority gets that person’s name in writing.',
  'siteCrusher.dust':
    'Prevent dust: where needed, spray the piles and dusty ground, during storage and crushing. Cover or wet loads.',
  'siteCrusher.more': 'Before the start, equipment and the end',
  'siteCrusher.before':
    'Before crushing starts, the operator gives the authority that got the notification and the supervising authority the start date and duration, the distances to the works and the nearest home or noise-sensitive institution, and the crusher’s identification, certificate and sound power.',
  'siteCrusher.board':
    'A board readable from the public road names the operator with address and phone number, the kind of installation, the opening hours, the start and end dates, the supervising authority and the fire service’s number, and says that access is forbidden to unauthorised people.',
  'siteCrusher.register':
    'The waste register also shows the estimated amounts of rubble and granulates stored, and the days and hours of crushing.',
  'siteCrusher.equipment':
    'Flat, paved ground, safe stacking, a calibrated weighing installation that records automatically, machines placed to avoid vibration, and a crusher with a GPS-linked web system that is on whenever it runs.',
  'siteCrusher.noise':
    'Noise limits apply. By day, crushing may go up to 20 dB(A) above the guide value, but not near institutions that need quiet.',
  'siteCrusher.end':
    'Regularly remove what is not reused there. Clean the ground completely within thirty days after the work ends, and within that same year.',
  'siteCrusher.source':
    'VLAREM II, annex 1, rubric 2.2.2, h), and arts. 5.2.2.4bis.1 to 5.2.2.4bis.10, as read on 23 December 2026. The unit regulation for recycled granulates and local noise rules were not read. Not validated by a specialist. Flie counts no days, and notifies and records nothing.',
  'siteSoil.jump': 'Excavated soil',
  'siteSoil.others':
    'Other exceptions exist, for example for roads, railways and soil from a clean-up.',
  'siteSoil.flanders.title': 'Excavated soil (Flanders)',
  'siteSoil.flanders.scope':
    'For soil dug up on this site and used again, here or elsewhere: as soil, in a building or road structure, or in a bound product.',
  'siteSoil.flanders.free': 'When no technical report is needed',
  'siteSoil.flanders.small': 'Less than 250 m³ is dug up in all, on land that is not suspect.',
  'siteSoil.flanders.zone':
    'Less than 250 m³ is dug up on suspect land, and it is reused within the marked-out cadastral work zone under the code of good practice.',
  'siteSoil.flanders.back':
    'The soil goes back in the same place within a marked-out zone, for example when laying utility pipes, under the code of good practice.',
  'siteSoil.flanders.cleanup':
    'The soil is dug up and used under an approved soil clean-up project.',
  'siteSoil.flanders.report':
    'The client has a technical report drawn up before the soil is used, under the direction of a soil remediation expert. The recognised soil management organisation decides on it within 30 working days.',
  'siteSoil.flanders.contract':
    'The client makes sure the technical report and its declaration of conformity are part of the tender or contract documents.',
  'siteSoil.flanders.registered':
    'The contractor and the carrier are both registered with a recognised soil management organisation.',
  'siteSoil.flanders.start':
    'Before the works start, the contractor reports the start date to the organisation.',
  'siteSoil.flanders.permit':
    'Before the soil moves, the contractor asks for a soil movement permit (grondverzettoelating). The organisation issues it within five working days if the soil suits the intended use.',
  'siteSoil.flanders.transport':
    'A transport document travels with the soil. The contractor keeps the completed document for at least five years.',
  'siteSoil.flanders.receipt':
    'The recipient confirms the quantities delivered. The contractor sends that receipt to the organisation, gets the soil management report and passes a copy to the client and the end user.',
  'siteSoil.flanders.noReport':
    'No report needed? The contractor still reports the transport to the organisation before it starts and the quantity afterwards, and holds the client’s statement that no report is needed. Vehicles with a maximum authorised mass below 3.5 tonnes are exempt from the transport notice.',
  'siteSoil.flanders.mix': 'Do not mix lots of different quality to make them usable.',
  'siteSoil.flanders.others':
    'Suspect land includes public roads, old road beds and verges. If small lots from different places are put together into more than 250 m³, a report is needed after all.',
  'siteSoil.flanders.source':
    'VLAREBO (decree of the Flemish Government of 14 December 2007), arts. 158 to 200, as read on 23 December 2026. The codes of good practice were not read. Not validated by a specialist. Flie does not know whether land is suspect, and reports and records nothing.',
  'siteSoil.wallonia.title': 'Excavated soil (Wallonia)',
  'siteSoil.wallonia.scope': 'For soil dug up on this site and taken away.',
  'siteSoil.wallonia.free': 'When these rules do not apply',
  'siteSoil.wallonia.small':
    'The soil taken off the site is at most 20 m³ in total, the site is not suspect and the origin can be shown at any time.',
  'siteSoil.wallonia.stays':
    'The soil is reused on the site itself, in a zone with the same or a less sensitive use, and the site is not suspect.',
  'siteSoil.wallonia.check':
    'Have the quality of the soil checked before it leaves the site, or in a permitted installation it goes to. The client decides which and pays for the check.',
  'siteSoil.wallonia.noCheck':
    'No check is needed when in total at most 400 m³ leaves a site that is not suspect, for a site with the same or a less sensitive use.',
  'siteSoil.wallonia.notify':
    'Notify the move electronically before it starts. Whoever decides where the soil goes and arranges the transport does this.',
  'siteSoil.wallonia.answer':
    'Wait for the transport document: within 24 hours for a permitted installation or landfill, otherwise within two days. Without an answer after a reminder, it counts as refused.',
  'siteSoil.wallonia.transport':
    'Every vehicle carries the transport document in two copies, with the hours of departure and arrival. The carrier keeps a signed copy for at least five years.',
  'siteSoil.wallonia.end':
    'Notify the end of the move to each destination within eight working days.',
  'siteSoil.wallonia.pollution':
    'If you find pollution, tell the client, the operator or whoever guards the land at once. The site then counts as suspect.',
  'siteSoil.wallonia.cost':
    'The quote and the invoice state the cost of managing the soil, with a copy of the documents added to the invoice.',
  'siteSoil.wallonia.source':
    'Decree of the Walloon Government of 5 July 2018 on the management and traceability of soil, text updated to 17 June 2026, as read on 23 December 2026. Not validated by a specialist. Flie does not know whether a site is suspect, and notifies and records nothing.',
  'siteSoil.brussels.title': 'Excavated soil (Brussels)',
  'siteSoil.brussels.scope':
    'For soil used in or on the ground: to fill, level, stabilise or raise land, not inside a structure.',
  'siteSoil.brussels.free': 'When no technical report is needed',
  'siteSoil.brussels.small':
    'In all, less than 250 m³ is dug from a plot that is not in the soil inventory, or only in category 1.',
  'siteSoil.brussels.outside':
    'The soil comes from outside Brussels, is less than 250 m³ in total and shows no signs of pollution.',
  'siteSoil.brussels.report':
    'Before the soil is used, a soil pollution expert draws up a technical report. The registered soil management organisation has 30 days to approve it or ask for more.',
  'siteSoil.brussels.who':
    'The report is at the expense of the first holder of the soil: the client of the earthworks or, failing that, the contractor responsible for them.',
  'siteSoil.brussels.registered':
    'Whoever orders the transport and the carrier are both registered with a soil management organisation.',
  'siteSoil.brussels.declare':
    'Declare the transport before it starts, and also reuse on the same plot. The organisation answers within five days; wait for its permission.',
  'siteSoil.brussels.mix':
    'Do not mix lots of different quality to make them usable, and keep them apart in the lorry.',
  'siteSoil.brussels.documents':
    'Whoever ordered the transport sends the traceability documents to the organisation within five days after each trip.',
  'siteSoil.brussels.receipt':
    'Where the soil is used, the end user or their contractor confirms the quantities received and their use within fifteen days.',
  'siteSoil.brussels.contract':
    'Tender or contract documents contain clauses that secure these rules.',
  'siteSoil.brussels.source':
    'Brudalex (decree of 1 December 2016), arts. 4.9.1 to 4.9.14, in force since 1 August 2025, as read on 23 December 2026. Electronic exchange of the documents becomes compulsory on 13 August 2027. Not validated by a specialist. Flie does not consult the soil inventory, and declares and records nothing.',
  'siteDossier.title': 'Papers on file',
  'siteDossier.hint':
    'The office keeps the dossier. References and copies are not shown here. Ask the office to record or correct a paper.',
  'siteDossier.asOf': 'Validity on {date}.',
  'siteDossier.crew': 'Crew',
  'siteDossier.employers': 'Employers',
  'siteDossier.noCrew': 'No one is assigned to this site.',
  'siteDossier.engagement': 'Employer: {employer}. Engaged as: {posting}.',
  'siteDossier.noEngagement': 'No engagement recorded.',
  'siteDossier.papersOf': 'Papers of {name}',
  'siteDossier.notRecorded': 'Not recorded: {kinds}.',
  'siteDossier.askOffice':
    'Posted to Belgium, but no current {kinds} recorded. Ask the office before the work starts.',
  'siteDossier.noPapers': 'No papers recorded.',
  'planSafety.title': 'Safety qualifications',
  'planSafety.hint':
    'Planned workers who lack a qualification your company requires on that site that day. A warning never blocks the plan or the hours worked.',
  'planSafety.allClear':
    'Everyone planned this week holds what your company requires on their sites.',
  'planSafety.item': '{name} at {site} on {date}',
  'planSafety.itemDays': '{name} at {site}: {days} planned days, {from} to {to}',
  'planSafety.open': 'Record it for {name} in the dossier',
  'planTraining.title': 'Training for PU foams and glues',
  'planTraining.hint':
    'These workers are planned where a product with diisocyanates is in use, and no training valid on those days is recorded. Flie does not know who will handle the product. A note never blocks the plan. An AI reading; no lawyer checked it.',
  'planTraining.text':
    '{products}: whoever works with it or supervises that work needs the diisocyanate training first.',
  'planLending.title': "Own workers on another company's project",
  'planLending.question': 'Is {name} lent to another company?',
  'planLending.item':
    'Planned at {site} on {date}; the chain of companies recorded for its project does not include your company.',
  'planLending.itemDays':
    'Planned at {site}: {days} days, {from} to {to}; the chain of companies recorded for its project does not include your company.',
  'planLending.hint':
    'Lending your own workers to another company needs prior permission from the official the King designates or, in two narrow cases, a notice by the user company at least 24 hours before, and a writing signed before the lending starts (Act of 24 July 1987, art. 32). If your company works on this project, add it to the chain; if the worker is lent, record a lending note. Flie decides nothing, files nothing and never blocks the plan; this has not been checked by a specialist.',
  'planLending.sector':
    'In construction (PC 124) the sector’s binding agreement of 12 June 2014 adds conditions. Lending is possible only between PC 124 companies for which no withholding duty applies, only for a temporary increase in work or for technical assistance, and for three months at most. The request goes through the local employers’ organisation, on the agreement’s model, which the worker and the user company’s union delegation sign too (without one: the local unions). The lending starts only after the labour inspectorate’s permission (arts. 4 to 6 and 10 to 13). Ask the inspectorate whether the 24-hour notice is still enough in construction. The worker may not get less than the user company’s own workers in the same job, and the user company also answers for the wages (Act, art. 32, § 4). If the rules are not followed, the worker can count as permanently employed by the user company, and both companies answer for the wages (Act, art. 31, §§ 3 and 4).',
  'planLending.long':
    'This is longer than three months, the most the construction agreement of 12 June 2014 allows (art. 6). Ask your adviser before you go on.',
  'planLending.answered': 'Answered: a lending note covers every planned day.',
  'planLending.partly': '{open} of {days} planned days are not covered by a lending note.',
  'planLending.record': 'Record a lending note',
  'planLending.recordFor': 'Record a lending note for {name}',
  'planLending.change': 'Correct',
  'planLending.changeFor': 'Correct the lending note for {name}',
  'planLending.remove': 'Remove',
  'planLending.removeFor': 'Remove the lending note for {name}',
  'planLending.confirmRemove': 'Remove this lending note? The audit trail keeps that it existed.',
  'planLending.borrower': 'Borrowing company',
  'planLending.byNumber': 'Another company, by company number',
  'planLending.companyNumber': 'Company number',
  'planLending.startsOn': 'First day',
  'planLending.endsOn': 'Last day',
  'planLending.referenceKind': 'Reference',
  'planLending.kind.none': 'No reference yet',
  'planLending.kind.permission': 'Prior permission',
  'planLending.kind.notice': "User company's notice",
  'planLending.reference': 'Reference number',
  'planLending.save': 'Save lending note',
  'planLending.saved': 'Lending note saved.',
  'planLending.removed': 'Lending note removed.',
  'planLending.note': 'Lent to {company} from {from} to {to}.',
  'planLending.noteKind': '{kind}, no reference.',
  'planLending.noteReference': '{kind}: {reference}.',
  'planLending.numbered': 'company number {number}',
  'planLending.notOwnEmployee':
    'This worker has no engagement with your company on the first day, so the company cannot lend them.',
  'planLending.ownCompany': 'Choose another company than your own.',
  'planLending.tooMany': 'This worker already has 100 lending notes. Remove old ones first.',
  'planLending.noteHint':
    "A lending note records the borrowing company, the first and last day and, when you have it, the reference of the official's prior permission or of the user company's notice (art. 32, § 1). It answers this question for the days it covers. Flie checks no permission and keeps no copy of the writing art. 32, § 2 asks for. Only administrators see lending notes; the worker finds them in their personal data export.",
  'planLending.openChain': 'Open the project chains on Sites',
  'planInstructions.title': 'Another company’s workers on this plan',
  'planInstructions.item': '{site}: {employer}, workers planned: {count}, from {from} to {to}.',
  'planInstructions.rule':
    'No contract your company is party to in these sites’ project chains records that it lists the instructions you may give these workers. A plan can be such an instruction. Instructions to another employer’s workers are allowed only where a written contract between the two companies lists them expressly and in detail; the duties of well-being at work, such as safety instructions, are excepted (Act of 24 July 1987, art. 31). You can record the clause on the project’s chain. You can still publish the plan; Flie decides nothing, and this has not been checked by a specialist.',
  'mySafety.title': 'My safety qualifications',
  'mySafety.hint':
    'As your company recorded them. Ask the office if something is wrong or missing.',
  'overview.dossier':
    'Dossier: {ending} documents end within 30 days (work permits: 120) and {ended} have ended.',
  'overview.dossierLink': 'Open the dossier',
  'ready.title': 'Ready to start',
  'ready.hint':
    'Who and what is planned, and what is not ready: gaps in what is recorded in Flie, and questions Flie cannot decide because the law behind them is not recorded.',
  'ready.day': 'Day to check',
  'ready.today': 'Today',
  'ready.tomorrow': 'Tomorrow',
  'ready.summary': '{date}: {gaps} gaps and {unknowns} open questions.',
  'ready.unpublished':
    'The plan has changes that are not published yet; this check reads the draft.',
  'ready.nothingPlanned': 'Nobody is planned on this day.',
  'ready.gap': 'Gap',
  'ready.unknown': 'Not decided',
  'ready.next': 'Next: {action}.',
  'ready.readyWorkers': 'Ready: {names}.',
  'ready.readySites': 'Sites ready: {names}.',
  'startNotices.title': 'Notices before a site starts',
  'startNotices.hint':
    'For sites whose first planned day is within 60 days. The last day is counted in calendar days back from that first day in the plan, so it moves when the plan moves. Not counted here: in Brussels the holder of a permit to carry out road works reports the start, or that the works are given up, at least five working days before (ordinance of 3 May 2018, art. 56). Flie sends nothing and does not decide whether the notice applies to your works. Not validated by a specialist.',
  'startNotices.due': 'Due by {date}',
  'startNotices.late': 'Was due by {date}',
  'startNotices.doneOn': 'Done on {date}',
  'startNotices.done': 'Done today',
  'startNotices.rule.gipod-entered':
    'enter the works in GIPOD, for “{permit}”. Start planned on {start}. Four weeks before, for works of more than a day that take up a lane or close a street, or that open up more than 3 m² or 10 metres of road (government decree of 9 December 2016, arts. 3/1 and 3/4). The largest works: two months before, or six if other lines may have to move. Smaller ground works: the working day before; urgent ones have their own terms. For works above 50 m², also a project request 60 days before, unless a coordination meeting was held six months before (GIPOD decree, art. 11/1).',
  'startNotices.rule.brussels-notice':
    'post the notice on site, if “{permit}” is an urban planning permit. Start planned on {start}. At least eight days before the site opens (government decree of 8 September 2011, art. 4).',
  'startNotices.rule.brussels-letter':
    'send the start letter by registered post, if “{permit}” is an urban planning permit. Start planned on {start}. At least eight days before (COBAT, art. 194/2).',
  'startNotices.rule.wallonia-letter':
    'the permit holder notifies the municipality and the delegated official of the start, if “{permit}” is a planning permit. Start planned on {start}. Fifteen days before (CoDT, art. D.IV.71). For a new building or a larger footprint, also have the position marked on site validated by the municipal college before the start day (art. D.IV.72); in the German-speaking Community the municipality marks it itself.',
  'startNotices.rule.wallonia-notice':
    'post the notice on site, if “{permit}” is a planning permit. Start planned on {start}. Before the site opens (CoDT, art. D.IV.70).',
  'ready.noClaim':
    'Flie checks only what is recorded here. It does not check with any government service and never says that a declaration, Limosa notification or Dimona exists. Whether a declaration of works is required is shown on the Obligations page; this check does not list it yet.',
  'ready.openSite': 'Open the site',
  'ready.openAsbestos': 'Open the asbestos question',
  'ready.code.asbestos-open':
    'Nobody has recorded what is known about asbestos for this job at {site}. Before maintenance, repair, removal or demolition, the contractor must take the measures needed to identify suspect materials (Code of well-being at work, art. VI.3-10, § 1). Not validated by a specialist.',
  'ready.code.asbestos-doubt':
    'Asbestos is recorded as in doubt for this job at {site}. At the slightest doubt, suspect material is treated as asbestos (Code of well-being at work, art. VI.3-10, § 1). Not validated by a specialist.',
  'ready.openGroundWorks': 'Open the ground works',
  'ready.code.ground-plans-missing':
    'Ground works planned at {site}, no plans recorded as received. In Flanders, ground works may start only after the KLIP plans are received (KLIP decree, art. 11, § 2, in force at least since 1 January 2016). Works done by hand and force majeure need no plan request (art. 8); Flie does not decide this. Not validated by a specialist.',
  'ready.code.ground-region-unknown':
    'Ground works planned at {site}; the site’s region is not recorded. In Flanders, ground works start only after the KLIP plans are received (KLIP decree, art. 11, § 2). Not validated by a specialist.',
  'ready.code.pipeline-steps':
    'Works near a transport pipeline at {site}, planned on {date}. Not recorded: {steps}.',
  'ready.pipeline.answers': 'the answers of all operators',
  'ready.pipeline.confirmation': 'the confirmation of the start by phone',
  'ready.pipeline.findings': 'the signed findings document',
  'ready.pipeline.by': 'Phone the operators by {date} at the latest.',
  'ready.pipeline.source':
    'Royal decree of 21 September 1988, arts. 4 and 5. Urgent repairs and works for a pipeline or network operator follow other steps; Flie does not decide which. Not validated by a specialist.',
  'ready.code.fire-permission-missing':
    'Work that can cause fire in a customer’s business at {site}: the fire permission is not recorded. Does the customer want to give one first?',
  'ready.code.fire-permission-ended':
    'Work that can cause fire in a customer’s business at {site}: the recorded fire permission was valid until {date}. Is there a new one?',
  'ready.code.fire-permission-early':
    'Work that can cause fire in a customer’s business at {site}: the recorded fire permission is not valid yet on this day. Is the day right?',
  'ready.code.fire-employer-unknown':
    'Work that can cause fire in a customer’s business at {site}: no fire permission is recorded, nor whether the customer employs people there. Ask the customer.',
  'ready.fire.source':
    'Code of well-being at work, art. III.3-28. The customer decides whether it is needed; the shift can go ahead without it in Flie. Not validated by a specialist.',
  'ready.openFire': 'Open the fire permission',
  'ready.openWorkers': 'Open Workers',
  'ready.openDossier': 'Open the dossier',
  // A supervisor's check and the Overview's count (BC11, ADR 0032 amendment).
  'ready.published':
    'This check reads the published plan, for the sites you supervise on this day.',
  'ready.askOffice':
    'The office records engagements and the dossier: ask them to fill a gap about a person.',
  'ready.overview': 'Not ready to start yet:',
  'ready.overviewToday': 'Today: {gaps} gaps and {unknowns} open questions',
  'ready.overviewTomorrow': 'Tomorrow: {gaps} gaps and {unknowns} open questions',
  'ready.code.no-engagement':
    'no engagement on this day, or deactivated. Extend the engagement, or move the shift.',
  'ready.code.posting-unknown':
    'how this person is engaged is not recorded. Record it in the dossier.',
  'ready.code.posted-without':
    'posted to Belgium, with no current {kinds} recorded. Ask your adviser whether one applies, and record the reference in the dossier.',
  // A posted worker without a current Limosa reference (ADR 0032 amendment of 5 December 2026).
  'ready.code.chain-check':
    'your direct subcontractor “{name}” has no day recorded for {parts}. Ask for this before the work starts and record the day in the project’s chain (Act of 30 April 1999, Flemish art. 12/4, § 1; Flemish government decree of 7 December 2018, arts. 79/1 to 79/3). Advice only, not validated by a specialist.',
  'ready.chain.statement': 'its written statement',
  'ready.chain.documents': 'its documents about workers from outside the EU',
  'ready.openChain': 'Open the chain on Sites',
  'ready.code.limosa-missing':
    'posted to Belgium, with no current Limosa declaration recorded. Ask for this person’s Limosa receipt, the L-1 document, before the first day, and record its reference in the dossier. If none is shown before work starts, your company reports this person’s identity data itself: in the social security portal, under Limosa, the report the RSZ instructions name “ontbreken van formulier L-1” (missing L-1 form).',
  'ready.code.limosa-own':
    'recorded as posted to Belgium with your company as employer, with no current Limosa declaration recorded. According to the RSZ, Limosa in principle concerns workers not subject to Belgian social security; the Act covers a person who usually works in, or was recruited in, another country. First check that this person really is posted to Belgium; if so, make the Limosa declaration before the work starts, and record its reference in the dossier.',
  'ready.limosa.today':
    'The report was due before the work began. If work has already started without a receipt, make it at once.',
  'ready.limosa.notes': 'About Limosa:',
  'ready.limosa.employee':
    'For an employee, this also covers workers of subcontractors further down. Your report does not replace the employer’s declaration.',
  'ready.limosa.selfEmployed':
    'A self-employed person, or their agent, makes the declaration. Construction and cleaning work are risk sectors, so the same applies, with RSVZ in place of RSZ. For other work Limosa may not apply: check before relying on it.',
  'ready.limosa.exemptions':
    'The 8-day exemption for installing delivered goods does not cover construction work. Other exemptions are narrow, for example a technician of a foreign supplier doing an urgent repair on a machine that supplier delivered, staying at most 5 days in a calendar month: check the conditions, then set the engagement to exempt in the dossier.',
  'ready.code.qualification-ended':
    'the qualification {label} ended on {date}. Record the new one, or check with the worker.',
  'ready.code.safety-missing':
    'lacks what your company requires at {site}: {lacks}. Record it in the dossier, or plan someone else.',
  'ready.code.site-closed': 'this site is not open for work. Move the shift or reopen the site.',
  'ready.code.no-declaration':
    'no declaration of works recorded for this day, so its obligations cannot be decided. Record the declaration on the site page.',
  'ready.code.no-ciao-link':
    'CIaO registration is required here and the site has no official registration link. Add the link on the site page.',
  // Site permits (BC16, ADR 0036).
  'sitePermits.title': 'Permits',
  'sitePermits.hint':
    'Permits a municipality or road authority issued for this site, such as occupying the road with a container, scaffold or crane. Flie keeps the reference and dates, and the permit as a PDF if you add it. It requests no permit.',
  'sitePermits.none': 'No permit recorded for this site.',
  'sitePermits.kind.container': 'Container on the public road',
  'sitePermits.kind.scaffold': 'Scaffold on the public road',
  'sitePermits.kind.crane': 'Crane or lift on the public road',
  'sitePermits.kind.parking-ban': 'Parking ban',
  'sitePermits.kind.road-closure': 'Road closure',
  'sitePermits.kind.signalling': 'Signalling authorisation',
  'sitePermits.kind.other': 'Other permit',
  'sitePermits.state.not-yet': 'Not yet valid',
  'sitePermits.state.valid': 'Valid',
  'sitePermits.state.ending': 'Ends soon',
  'sitePermits.state.ended': 'Ended',
  'sitePermits.issuedBy': 'Issued by {authority}',
  'sitePermits.referenceShown': 'reference {reference}',
  'sitePermits.kindField': 'Kind of permit',
  'sitePermits.label': 'Name of the permit',
  'sitePermits.authority': 'Issued by (optional)',
  'sitePermits.authorityHint': 'The municipality or road authority, as on the permit.',
  'sitePermits.reference': 'Reference',
  'sitePermits.validFrom': 'First day',
  'sitePermits.validUntil': 'Last day',
  'sitePermits.conditions': 'Conditions',
  'sitePermits.conditionsHint':
    'Hours, signage or other conditions the permit sets, as you want the crew to know them.',
  'sitePermits.add': 'Record a permit',
  'sitePermits.save': 'Save permit',
  'sitePermits.saved': 'Permit recorded.',
  'sitePermits.extend': 'Extend',
  'sitePermits.extendOne': 'Extend “{name}”',
  'sitePermits.extendLabel': 'New last day of “{name}”',
  'sitePermits.extendSave': 'Save the new last day',
  'sitePermits.extended': 'Last day changed.',
  'sitePermits.remove': 'Remove',
  'sitePermits.removeOne': 'Remove “{name}”',
  'sitePermits.confirmRemove':
    'Remove “{name}”? Remove only a permit recorded by mistake; extend one that was renewed. Its PDF is removed too.',
  'sitePermits.removed': 'Permit removed.',
  'sitePermits.siteArchived': 'This site is archived, so no permit can be recorded for it.',
  'sitePermits.tooMany': 'This site already has 50 permits recorded. Remove old ones first.',
  'sitePermits.endBeforeStart': 'The last day cannot be before the first day.',
  'sitePermits.reminder': 'Permits ending within {days} days: {count}.',
  'sitePermits.reminderItem': '“{name}” at {site} ends on {date}.',
  'sitePermits.gapsTitle': 'Shifts after a permit ended',
  'sitePermits.gap':
    '{site}: the permit “{name}” recorded for this site ended on {date}, and shifts are planned on {dates} with no later permit of this kind recorded. Extend the permit on the site page, or move the shifts.',
  'sitePermits.gapsHint':
    'Worked out from the permits recorded in Flie for the week on screen. Flie does not decide whether a site needs a permit.',
  'sitePermits.openSite': 'Open the site',
  'sitePermits.settingsTitle': 'Permit reminders',
  'sitePermits.settingsHint':
    'How many days before the last day of a permit or a vehicle paper the Overview reminds the office.',
  // A vehicle's papers (BC45, ADR 0049).
  'vehiclePapers.summary': 'Papers: {status}',
  'vehiclePapers.noCertificate': 'no inspection certificate recorded',
  'vehiclePapers.certificateUntil': 'inspection certificate until {date}',
  'vehiclePapers.certificateEnded': 'inspection certificate ended on {date}',
  'vehiclePapers.hint':
    'Type the dates printed on the papers. You can add the paper itself as a PDF or photo; Flie stores it encrypted, doesn’t read it and works out no inspection interval or validity: the regions have changed the rules and the texts read mix their versions. The Overview reminds you before a paper ends and the Plan notes a vehicle planned after its certificate ended; nothing blocks a trip. Not checked by a specialist.',
  'vehiclePapers.kind': 'Paper',
  'vehiclePapers.kind.inspection-certificate': 'Inspection certificate',
  'vehiclePapers.kind.exceptional-transport': 'Exceptional-transport authorisation',
  'vehiclePapers.withCategory': '{kind}, category {category}',
  'vehiclePapers.validUntil': 'Valid until',
  'vehiclePapers.reference': 'Reference (optional)',
  'vehiclePapers.category': 'Category (optional)',
  'vehiclePapers.noCategory': 'Not given',
  'vehiclePapers.categoryOption': 'Category {category}',
  'vehiclePapers.categoryHint':
    'As the authorisation states it. Flie works out no validity from the category: type the end date printed on the authorisation.',
  // The Walloon on-board line (ADR 0049 amendment of 7 December 2026).
  'vehiclePapers.onBoardHint':
    'The authorisation and any annexes must be on board the exceptional vehicle, or in the traffic coordinator’s escort vehicle when there is one. In Flanders it must be the original (royal decree of 2 June 2010, art. 36); in Wallonia the decree of 4 April 2019 applies (art. 8, § 2). For Brussels, ask the authority that gave the authorisation. Flie does not check this. Not checked by a specialist.',
  'vehiclePapers.addFile': 'Add the paper itself',
  'vehiclePapers.fileOf': '{name} of {vehicle}, until {date}',
  'vehiclePapers.regionalPages': 'The regions’ official pages on this paper:',
  'vehiclePapers.item': '{name}, until {date}',
  'vehiclePapers.itemRef': '{name} {reference}, until {date}',
  'vehiclePapers.state.valid': 'Valid',
  'vehiclePapers.state.ending': 'Ends soon',
  'vehiclePapers.state.ended': 'Ended',
  'vehiclePapers.add': 'Record paper',
  'vehiclePapers.addFor': 'Record a paper for {vehicle}',
  'vehiclePapers.save': 'Save paper',
  'vehiclePapers.saveFor': 'Save the paper of {vehicle}',
  'vehiclePapers.change': 'Change',
  'vehiclePapers.changeFor': 'Change the {name} of {vehicle}',
  'vehiclePapers.remove': 'Remove',
  'vehiclePapers.removeFor': 'Remove the {name} of {vehicle}',
  'vehiclePapers.confirmRemove': 'Remove “{name}”? Only do this for a paper recorded by mistake.',
  'vehiclePapers.saved': 'Paper saved.',
  'vehiclePapers.removed': 'Paper removed.',
  'vehiclePapers.archived': 'This vehicle is archived; record no new paper for it.',
  'vehiclePapers.tooMany': 'This vehicle already has 50 papers recorded. Remove old ones first.',
  'vehiclePapers.reminder': 'Vehicle papers ending within {days} days: {count}.',
  'vehiclePapers.reminderItem': '{name} of {vehicle} ends on {date}.',
  'vehiclePapers.derogation': 'Derogation or permit for the low-emission zone {zone}',
  'vehiclePapers.openVehicles': 'Open Vehicles',
  'vehiclePapers.notesTitle': 'Vehicles planned after their inspection certificate ended',
  'vehiclePapers.note':
    '{vehicle}: inspection certificate ended on {date}, and the vehicle is planned on {dates} with {names}. Record the new certificate on Vehicles, or plan another vehicle.',
  'vehiclePapers.notesHint':
    'Worked out from the end dates typed on Vehicles for the week on screen. Advice only: the plan still publishes and no trip is blocked.',
  'sitePermits.reminderDays': 'Days before the last day',
  'sitePermits.settingsSaved': 'Reminder saved.',
  // Permit reminders by e-mail (BC16, ADR 0052).
  'permitReminders.title': 'Reminders by e-mail',
  'permitReminders.linkHint':
    'an e-mail to the office before a site permit or a vehicle paper ends',
  'permitReminders.back': 'Settings',
  'permitReminders.intro':
    'Each night Flie can e-mail the company’s own mailbox, the address your installation sends e-mail from, once for each site permit or vehicle paper whose last day comes within the reminder period with no later one of the same kind recorded. Advice only: it repeats what the office recorded.',
  'permitReminders.settingTitle': 'E-mail the office',
  'permitReminders.enable': 'E-mail the office before a permit ends',
  'permitReminders.enableHint':
    'Sent once per permit and last day, at most {days} days ahead, as set under Settings. Extending a permit gives one new reminder.',
  'permitReminders.enablePapers': 'E-mail the office before a vehicle paper ends',
  'permitReminders.enablePapersHint':
    'An inspection certificate or exceptional-transport authorisation of an active vehicle, once per paper and last day, at most {days} days ahead. The e-mail names the vehicle, the paper and its last day; never the plate or who drives it.',
  'permitReminders.papersLogTitle': 'Vehicle paper reminders sent',
  'permitReminders.papersAdvice':
    'Flie repeats the date typed from the paper: it works out no inspection interval or validity, and blocks no trip.',
  'permitReminders.mail.configured':
    'A mail provider is set up: reminders go to the address your installation sends from.',
  'permitReminders.mail.notConfigured':
    'No mail provider is set up for this installation, so nothing is sent. The Overview still lists permits ending soon. Whoever runs the installation can set one up (deployment guide, mail provider).',
  'permitReminders.mail.demo': 'This is a demo: it never sends e-mail. The list below is invented.',
  'permitReminders.saved': 'E-mail reminders saved.',
  'permitReminders.logTitle': 'Permit reminders sent',
  'permitReminders.none': 'No reminder has been e-mailed.',
  'permitReminders.sent': 'E-mailed on {when}.',
  'permitReminders.pending': 'Being sent.',
  'permitReminders.failed':
    'Not sent on {when}: {reason} Flie tries again the next night until the last day has passed.',
  'permitReminders.failure.unauthorized': 'the mail provider refused the key.',
  'permitReminders.failure.rejected': 'the mail provider refused the message.',
  'permitReminders.failure.rate-limited': 'the mail provider’s limit was reached.',
  'permitReminders.failure.unavailable': 'the mail provider could not be reached.',
  'permitReminders.advice':
    'Flie does not know whether a permit is needed, nor whether one is still valid with the authority. Nothing here stops planning or work.',
  'permitReminders.linkOn': 'e-mail is on',
  'permitReminders.linkOff': 'e-mail is off',
  // The office's follow-up dates and the crew's view on Today (ADR 0036 amendment, 5 December 2026).
  'sitePermits.officeDates': 'Dates for your own follow-up (optional)',
  'sitePermits.officeDatesHint':
    'Useful for a planning or environmental permit, recorded as another permit. The notes below are an AI reading of the regional texts, not legal advice. Flie counts no term from these dates, never says a permit may be used, and an empty date warns of nothing.',
  'sitePermits.noticePostedOn': 'Notice posted on',
  'sitePermits.noticePostedHint':
    'Brussels: on site at least eight days before the site opens, for the whole works (government decree of 8 September 2011, art. 4). Wallonia: on site before the site opens, for its whole duration. Flanders: within ten days of receiving the decision, for thirty days, and the date goes into the omgevingsloket; the permit may normally be used only once thirty-five days have passed after the first day of posting without notice of a suspending appeal. Keep a dated photo of the poster.',
  'sitePermits.startLetterSentOn': 'Start letter sent on',
  'sitePermits.startLetterHint':
    'Brussels: at least eight days before the start, by registered letter. Wallonia: fifteen days before the start. Flanders: none found in the texts read.',
  'sitePermits.mustStartBy': 'Must start by',
  'sitePermits.mustStartHint':
    'Flanders: the permit lapses when works do not start within two years of the final permit, are interrupted for more than three years in a row, or the building is not wind-tight within five years. Brussels: without a clear start (the shell, for building works) within three years of notification, or when works stop for more than a year. Wallonia: for what is not finished within five years of the permit being sent. Extensions exist; type the day yourself.',
  'sitePermits.noticePostedShown': 'notice posted on {date}',
  'sitePermits.startLetterShown': 'start letter sent on {date}',
  'sitePermits.mustStartShown': 'must start by {date}',
  'sitePermits.gipodReference': 'GIPOD reference',
  'sitePermits.gipodReferenceHint':
    'Flanders: the number GIPOD gave the works or the occupation of the road. Flie asks GIPOD nothing.',
  'sitePermits.gipodRequestedOn': 'Project request entered in GIPOD on',
  'sitePermits.gipodRequestedHint':
    'Flanders, since 23 July 2026: for works larger than 50 m², at the latest sixty days before the planned start, unless a coordination meeting took place at the latest six months before the start (GIPOD decree of 4 April 2014, art. 11/1).',
  'sitePermits.gipodEnteredOn': 'Entered in GIPOD on',
  'sitePermits.gipodEnteredHint':
    'Flanders: works lasting more than a day that need a signalling permit and take up a lane, change one-way traffic, close a street or set up a diversion, at the latest four weeks before the planned start. Ground works on the road: four weeks before when more than 3 m² or 10 metres is opened up or drilled, the working day before for smaller ones, two or six months before for the largest (category 1), and by the first working day after the start when urgent (government decree of 9 December 2016, arts. 3/1, 3/4 and 3/7). Since 23 July 2026, works on physical infrastructure larger than 50 m² are entered too (GIPOD decree, art. 9, § 1/1). Whoever has the works carried out enters them, or a person they appoint.',
  'sitePermits.gipodReferenceShown': 'GIPOD {reference}',
  'sitePermits.gipodRequestedShown': 'project request entered in GIPOD on {date}',
  'sitePermits.gipodEnteredShown': 'entered in GIPOD on {date}',
  'sitePermits.editDates': 'Follow-up dates',
  'sitePermits.editDatesOne': 'Follow-up dates of “{name}”',
  'sitePermits.saveDates': 'Save the dates',
  'sitePermits.datesSaved': 'Dates saved.',
  'sitePermits.signalling.flanders-brussels-until':
    'Flanders and Brussels, until 31 May 2027: whoever carries out the works signals them. Priority, prohibition, mandatory and parking signs and temporary lane markings need an authorisation from the mayor or a delegate, or for a motorway from the minister or a delegate. Keep it at the works and show it on every request of the competent authority, and remove the signs when the works end (Road Code of 1 December 1975, art. 78; ministerial decree of 7 May 1999, art. 1.2.1).',
  'sitePermits.signalling.flanders-from':
    'Flanders, from 1 June 2027: whoever carries out the works signals them. Priority, prohibition, mandatory and parking signs and temporary lane markings need an authorisation from the mayor or the mayor’s delegate, or for a motorway from the Flemish minister or a delegate. The authorisation lists the signs to be used; remove them as soon as the works end (Flemish traffic regulation of 19 July 2024, art. 55). The 1999 ministerial decree’s rule to keep the authorisation at the works and show it on request is not recorded as repealed for Flanders in the copies read; keep doing so.',
  'sitePermits.signalling.brussels-from':
    'Brussels, from 1 June 2027: rule not recorded. The Brussels code that replaces the 1975 Road Code has no article on works signalling in the copy read. The 1999 ministerial decree’s rule to keep the authorisation at the works and show it on request is not recorded as repealed for Brussels in the copies read; keep doing so.',
  'sitePermits.signalling.wallonia':
    'Wallonia: show the authorisation on every request of the competent authority, and check the signalling every day and after weather that can disturb it, such as a storm or snow (Walloon government decree of 16 December 2020, arts. 2 and 4).',
  'sitePermits.signalling.wallonia-from':
    'Wallonia, from 1 June 2027: the 2020 decree is not recorded as repealed in the copies read; its show-on-request and daily-check rules continue.',
  'sitePermits.signalling.about':
    'An AI reading of the regional texts, not legal advice. This record is not the authorisation itself.',
  'crewPermits.title': 'Permits for this site',
  'crewPermits.signs':
    'Signs, until 31 May 2027: keep the authorisation at the works and show it when an authority asks. Work starts only once the signs are up, and they come down as soon as it ends (ministerial decree of 7 May 1999, arts. 1.2.1, 1.2.2 and 1.5.1; Road Code, art. 78). Not validated by a specialist.',
  'crewPermits.container':
    'Container on the road: red and white stripes on the front and back, a D1 sign with an amber flashing light on the side where traffic passes, and the name and phone number of the person responsible for the signs (same decree, art. 8).',
  'crewPermits.notThePermit':
    'Copied by the office so you know the conditions. This screen is not the permit, its file or a certified copy; ask the office for the permit itself.',
  'crewPermits.note':
    'For a planning permit: in Brussels and Wallonia the permit and its whole file, or a certified copy, must be at the place of works. A Brussels road-works permit is shown on request with its changes, special conditions and start notice. For Flanders no such duty was found in the texts read; the permit’s conditions or other rules may still ask for it.',
  'ready.code.permit-ended':
    'the permit “{name}” recorded for this site ended on {date} and no later one is recorded. Extend the permit on the site page, or move the shift.',
  // Sites outside Belgium (BC28, ADR 0048).
  'ready.code.a1-abroad':
    'planned on a site outside Belgium ({country}), with no A1 certificate issued by Belgium recorded as valid on this day. Ask your social secretariat or adviser whether one is needed, and record it in the dossier with Belgium as the issuing country.',
  'ready.code.welcome-missing':
    'new worker: welcome not recorded. Record below who accompanies them and that the information and instructions were given. Planning and time recording go on without it.',
  'ready.code.sheet-unknown':
    'agency worker: no workstation sheet recorded, and whether health surveillance applies to the post is not recorded. The user company draws up a sheet for an agency worker on a post or function with compulsory health surveillance (Codex art. X.2-3, § 2); which posts need it follows your risk analysis. Ask the agency or your prevention adviser, then record the sheet below; Flie does not decide it.',
  'ready.code.sheet-due':
    'agency worker: health surveillance applies to the post, and no workstation sheet number is recorded. The user company draws up the sheet before the work starts (Codex art. X.2-3, § 2); record its number below. Without a sheet the worker may not work at that post, nor at another post with other risks (arts. X.2-17 and X.2-18). The user company also checks that the worker was found fit for the post (art. X.2-10). Flie does not block the plan.',
  'ready.code.health-surveillance-unknown':
    'agency worker: whether health surveillance applies is recorded as unknown. Ask the agency or your prevention adviser; Flie does not decide it.',
  'welcome.title': 'Welcome of new workers',
  'welcome.hint':
    'For an engagement that started in the last 30 days. The Code of well-being at work asks the employer to welcome a new worker, name an experienced colleague to accompany them and give the information and instructions. Advice only: nothing is held without it.',
  'welcome.for': 'Welcome of {name}',
  'welcome.recorded': 'Welcomed on {date}, organised by {organiser}, accompanied by {colleague}.',
  'welcome.colleagueGone': 'a former worker',
  'welcome.print': 'Print the statement',
  'welcome.withdraw': 'Withdraw',
  'welcome.confirmWithdraw':
    'Withdraw the welcome recorded for {name}? Do this only for a welcome recorded by mistake.',
  'welcome.statementTitle': 'Welcome of a new worker',
  'welcome.statementBody':
    '{organiser} organised the welcome of {name} on {date}. {colleague}, an experienced worker, was named to accompany them. The information and instructions were given.',
  'welcome.statementStart': 'First day of the engagement: {date}.',
  'welcome.statementSheet':
    'Workstation sheet no. {number} of {date}. Health surveillance applies: {health}.',
  'welcome.statementRecorded': 'Recorded in Flie on {date}.',
  'welcome.statementSign': 'Signature of {organiser}:',
  'welcome.statementModel':
    'Prepared from what is recorded in Flie; not FOD WASO’s model. A company that does not use the model is responsible for matching its content (Code of well-being at work, art. I.1-5, § 2). Whether an electronic statement under the organiser’s name is enough has not been confirmed.',
  'welcome.missing': 'Welcome not recorded.',
  'welcome.colleague': 'Experienced colleague who accompanies them',
  'welcome.pick': 'Choose a colleague',
  'welcome.day': 'Day of the welcome',
  'welcome.given': 'The information and instructions were given',
  'welcome.organiserHint':
    'You are recorded as the organiser, and the statement carries your name.',
  'welcome.save': 'Record the welcome',
  'welcome.sheetHint':
    'Agency worker: record the workstation sheet’s number and date, never its content. A sheet is due for a post or function with compulsory health surveillance (Codex art. X.2-3, § 2); its form is free (art. X.2-5, § 1). The sheet, or a register with its number, may serve as the welcome document.',
  'welcome.sheetNumber': 'Workstation sheet number (if a sheet is due)',
  'welcome.sheetDate': 'Date of the sheet',
  'welcome.health': 'Health surveillance applies',
  'welcome.health.unknown': 'Unknown',
  'welcome.health.yes': 'Yes',
  'welcome.health.no': 'No',
  'welcome.saveSheet': 'Save the sheet',
  'welcome.exists': 'A welcome is already recorded for this engagement. Reload the page.',
  'welcome.colleagueInactive': 'That colleague is no longer active. Choose another.',
  'welcome.erased': 'This worker’s data was erased.',
  'welcome.stale': 'Someone changed this meanwhile. Open the check again and try once more.',
  'welcome.notAgency': 'This engagement is not with a temporary work agency.',
  'ready.code.prior-notice-missing':
    'the facts recorded for this site make a prior notice to the labour inspection appear to be needed (royal decree of 25 January 2001, art. 45), and none is recorded. Check the facts on the site page and, if it applies, send it at least 15 calendar days before the start (art. 46) and record its day. Where 15 days were not possible, art. 47 asks for a communication with the same data at the latest on the first day.',
  'ready.code.coordinator-missing':
    'two or more contractors are recorded for this site, so an execution safety coordinator appears to be needed before works start (arts. 4undecies and 16), and no appointment is recorded. Record the appointment on the site page.',
  'ready.abroad':
    'Outside Belgium: {names}. Flie’s obligations are written for sites in Belgium, so none are shown for these sites, and Flie checks no rule of the country where the work is done.',
  'ready.abroad.host':
    'That country may ask your company to declare the posting before the work starts, to keep documents ready there and to name a contact person (Directive 2014/67/EU, art. 9). Ask that country’s authority. An A1 does not settle this.',
  'ready.abroad.document':
    'Does a worker work abroad for more than four weeks in a row? Then give them a document before they leave, with among others the country, the duration, the currency of the wage and the return (Act of 7 October 2022, art. 6). A posting within the EU asks for more details.',
  'ready.months.title': 'Months on sites abroad',
  'ready.months.line':
    '{name} in {country}: months with a day planned or worked there since {from}: {count} (still ahead: {ahead}).',
  'ready.months.limit':
    'Regulation (EC) No 883/2004, art. 12, keeps a posted worker under the sending country’s social security if the foreseen duration of the work is no more than {months} months, and not when sent to replace another posted person.',
  'ready.months.unknown': 'The limit for a posting is unknown here: its text is not saved in Flie.',
  'ready.months.how':
    'Flie counts calendar months with a planned day, or a day worked in an approved week, on a site in that country. The 24 months are the foreseen duration of one posting, not a running total, so this count is only a guide. It does not know where one posting starts or ends and decides nothing: ask your social secretariat or adviser. This is not the 24 months of a Limosa declaration, which is for work done in Belgium.',
  'ready.replace.title': 'Possible replacement of a posted worker',
  'ready.replace.line':
    '{name}’s first day planned or worked at {site} is {first}, after the last planned day there of {earlier} ({last}).',
  'ready.replace.rule':
    'If this is a replacement, ask your social secretariat or adviser before the work starts: under art. 12 of Regulation (EC) No 883/2004, as it applies to postings that start before 2 November 2028, a worker sent to replace another posted person does not stay under the sending country’s social security. The plan does not say who replaces whom; Flie only compares these days and decides nothing. Not checked by a specialist.',
  'ready.a1.request':
    'An employer requests an A1 certificate from the RSZ on its own service, with a secure sign-in. Flie requests nothing. If possible, do it before the work starts (Regulation (EC) No 987/2009, art. 15). Also check that a recorded A1 covers this country: Flie does not see that.',
  'ready.a1.link': 'RSZ: working abroad (in Dutch)',
  // Expense receipts by photo (BC14, ADR 0037).
  'purchases.title': 'Purchases',
  'purchases.intro':
    'Ask for material, order it and see what arrived. Flie sends nothing to a supplier.',
  'purchases.askTitle': 'Ask for material',
  'purchases.ask': 'Send request',
  'purchases.asked': 'Saved on this device. It goes to the office as soon as there is a signal.',
  'purchases.noSite': 'You have no active site to ask for.',
  'purchases.neededOnLabel': 'Needed on (optional)',
  'purchases.neededOn': 'needed on {date}',
  'purchases.line': 'Line {number}',
  'purchases.addLine': 'Add a line',
  'purchases.removeLine': 'Remove line {number}',
  'purchases.differences': 'Differences per project',
  'purchases.noDifferences': 'What arrived matches what was ordered.',
  'purchases.stillExpected':
    '{ordered} ordered, {received} arrived, {difference} still expected from {supplier}',
  'purchases.short': '{ordered} ordered, {received} arrived, {difference} short from {supplier}',
  'purchases.extra': '{ordered} ordered, {received} arrived, {difference} too many from {supplier}',
  'purchases.requests': 'Requests to order ({count})',
  'purchases.noRequests': 'No open requests.',
  'purchases.askedBy': 'asked by {name}, {date}',
  'purchases.requestLine': '{item}: {asked} asked, {ordered} ordered',
  'purchases.order': 'Order',
  'purchases.done': 'Done without an order',
  'purchases.decline': 'Decline',
  'purchases.confirm': 'Confirm',
  'purchases.supplier': 'Supplier',
  'purchases.supplierNumber': 'Company number (optional)',
  'purchases.numberInvalid': 'This company number is not right. Check its digits.',
  'purchases.reference': 'Order reference (optional)',
  'purchases.orderedOnLabel': 'Ordered on',
  'purchases.orderedOn': 'ordered on {date}',
  'purchases.expectedOnLabel': 'Expected on (optional)',
  'purchases.expectedOn': 'expected on {date}',
  'purchases.unitPrice': 'Price per unit without VAT, in euro (optional)',
  'purchases.pricePerUnit': '{amount} per unit',
  'purchases.total': '{amount} without VAT. Only administrators see prices.',
  'purchases.completes': 'Nothing more has to be ordered for this request',
  'purchases.saveOrder': 'Save order',
  'purchases.orderSaved': 'The order is saved. Place it with the supplier yourself.',
  'purchases.orderWithoutRequest': 'Order without a request',
  'purchases.newOrder': 'New order',
  'purchases.orderAgain': 'Order again',
  'purchases.askAgain': 'Ask again',
  'purchases.againHint':
    'This starts from an earlier order. Check the site, the quantities and the prices: the supplier may have changed a price.',
  'purchases.againAsked':
    'The lines are in the form. Check the site and the quantities, then send the request.',
  'purchases.againTooMany':
    'Together that is more lines than one request can hold. Send what you typed first.',
  'purchases.orders': 'Orders',
  'purchases.from': 'From',
  'purchases.to': 'Until',
  'purchases.periodHint':
    'Expected orders are always shown; others when they were closed or delivered in this period.',
  'purchases.incomplete': 'There is more than this page shows. Choose a shorter period.',
  'purchases.noOrders': 'No orders in this period.',
  'purchases.finished': 'Requests finished in this period',
  'purchases.copy': 'Copy as text',
  'purchases.copied': 'The order is copied, without prices. Paste it into your message.',
  'purchases.copyFailed': 'Your browser did not allow copying.',
  'purchases.mail': 'E-mail to the supplier',
  'purchases.mailSubject': 'Order of {date}',
  'purchases.mailOpening': 'Hello,\n\nPlease deliver the following order.',
  'purchases.mailConfirm': 'Please confirm the order and the day of delivery.',
  'purchases.mailClosing': 'Kind regards,',
  'purchases.mailOff':
    'To e-mail an order from here, an administrator first switches on “Letters by e-mail” under Company choices.',
  'purchases.textReference': 'Order {reference}',
  'purchases.textSite': 'Deliver to: {site}',
  'purchases.textExpected': 'Expected on {date}',
  'purchases.close': 'Close order',
  'purchases.reopen': 'Open again',
  'purchases.cancelOrder': 'Cancel order',
  'purchases.showNote': 'Show delivery note',
  'purchases.noNotePhoto': 'No photo of the delivery note.',
  'purchases.saved': 'Saved.',
  'purchases.changedMeanwhile': 'This changed in the meantime. Reload the page and look again.',
  'purchases.hasDeliveries': 'Something already arrived for this order. Close it instead.',
  'purchases.orderState.ordered': 'Expected',
  'purchases.orderState.closed': 'Closed',
  'purchases.orderState.cancelled': 'Cancelled',
  'purchases.requestState.open': 'Open',
  'purchases.requestState.done': 'Done',
  'purchases.requestState.declined': 'Declined',
  'purchases.requestState.withdrawn': 'Withdrawn',
  'purchases.reason.decline': 'Why is it declined? Whoever asked sees this.',
  'purchases.reason.close': 'Why is there a difference? (optional)',
  'purchases.reason.cancel': 'Why is the order cancelled?',
  'purchases.reason.withdraw-delivery': 'What is wrong with this delivery?',
  'purchases.refused.delivery-already-recorded':
    'This delivery note was already recorded for the order. Nothing was counted twice.',
  'purchases.refused.order-cancelled': 'The office cancelled this order. Tell them what arrived.',
  'purchases.refused.storage-budget': 'The company’s photo storage is full. Tell the office.',
  'purchases.refused.demo-disabled': 'Photos cannot be sent in the demo. Record it without one.',
  'purchases.refused.no-photo-storage':
    'This installation stores no photos. Record it without one.',
  'purchases.refused.site-archived': 'This site is archived.',
  'purchases.refused.too-many-requests': 'You have 50 open requests. Withdraw some first.',
  'purchases.refused.too-many-deliveries': 'This order already has 50 deliveries.',
  'purchases.refused.mutation-reused': 'Something else was already sent in its place. Try again.',
  'purchases.refused.http-404': 'You were not on this site that day, or it no longer exists.',
  'purchases.refused.other': 'It was refused. Check it and try again.',
  'purchases.invoicesOpen': 'Invoices not approved yet',
  'invoiceFile.choose': 'Read the quantities from the invoice file (optional)',
  'invoiceFile.hint':
    'The XML file of this invoice, as you receive it over Peppol. It is read on this device and not sent.',
  'invoiceFile.lines': 'Lines of the invoice file',
  'invoiceFile.noQuantity': 'The file has no quantity Flie can use here. Type it yourself.',
  'invoiceFile.notOrdered': 'Not on an order',
  'invoiceFile.fill': 'Fill in these quantities',
  'invoiceFile.other': 'This file is {number} from {supplier}, not the document on this page.',
  'invoiceFile.read':
    '{matched} of {count} lines have the same name and unit as an order line. Choose the others yourself.',
  'invoiceFile.filled': 'Quantities filled in: {count}. Check them, then save.',
  'invoiceOrder.open': 'Order',
  'invoiceOrder.openNamed': 'Match {number} to an order',
  'invoiceOrder.title': 'Invoice and order',
  'invoiceOrder.hint':
    'Choose the order this document belongs to and what it charges. Add the other orders of a monthly invoice. Flie compares it with what arrived and with the prices ordered. Approving pays and books nothing.',
  'invoiceOrder.back': 'Back to supplier invoices',
  'invoiceOrder.toPurchases': 'Purchases',
  'invoiceOrder.choose': 'Order',
  'invoiceOrder.chooseNext': 'Order {number}',
  'invoiceOrder.add': 'Add another order',
  'invoiceOrder.remove': 'Leave out order {number}',
  'invoiceOrder.amountMatches': 'The amount matches the prices ordered.',
  'invoiceOrder.none': 'Choose an order',
  'invoiceOrder.sameSupplier': 'Orders from this supplier',
  'invoiceOrder.others': 'Other orders',
  'invoiceOrder.noOrders': 'There is no order from the last year. Record it under Purchases first.',
  'invoiceOrder.quantity': '{item}: quantity on the document, in {unit}',
  'invoiceOrder.lineHint':
    '{ordered} ordered, {received} arrived. Leave empty if it is not on the document.',
  'invoiceOrder.save': 'Save',
  'invoiceOrder.quantityInvalid': 'Type a quantity such as 8 or 2,5, or leave the field empty.',
  'invoiceOrder.empty': 'Type the quantity of at least one line.',
  'invoiceOrder.compare': 'Comparison',
  'invoiceOrder.state.open': 'Not approved',
  'invoiceOrder.state.approved': 'Approved',
  'invoiceOrder.approvedBy': 'Approved by {name}, {date}',
  'invoiceOrder.excess': '{item}: {invoiced} invoiced in all, {received} arrived',
  'invoiceOrder.amount':
    'The document asks {asked} without VAT; these quantities cost {expected} at the prices ordered.',
  'invoiceOrder.noPrice':
    'Not every line has a price on its order, so the amount was not compared.',
  'invoiceOrder.matches': 'The quantities and the amount match.',
  'invoiceOrder.quantitiesMatch': 'No more was invoiced than arrived.',
  'invoiceOrder.otherDocuments': 'Other documents for this order',
  'invoiceOrder.reason': 'Why do you approve it anyway?',
  'invoiceOrder.reasonNeeded': 'Something differs. Say why you approve it anyway.',
  'invoiceOrder.approve': 'Approve',
  'invoiceOrder.reopen': 'Take the approval back',
  'invoiceOrder.clear': 'Take off its orders',
  'invoiceOrder.saved': 'Saved.',
  'deliveries.title': 'Deliveries',
  'deliveries.cardHint':
    'Did ordered material arrive? Note the quantities and photograph the delivery note.',
  'deliveries.cardWaiting': 'Deliveries on this phone, not sent yet: {count}',
  'deliveries.open': 'Record a delivery',
  'deliveries.intro':
    'Choose the order, note what really arrived and photograph the delivery note. It also works without a signal.',
  'deliveries.expected': 'Expected on your sites',
  'deliveries.none': 'No orders are expected.',
  'deliveries.from': 'Delivery from {supplier}',
  'deliveries.progress': '{ordered} ordered, {received} arrived',
  'deliveries.record': 'Record delivery',
  'deliveries.recordFor': 'Record delivery from {supplier}',
  'deliveries.everything': 'Everything arrived',
  'deliveries.photo': 'Photo of the delivery note',
  'deliveries.noteNumber': 'Delivery note number (optional)',
  'deliveries.date': 'Arrived on',
  'deliveries.note': 'Note, for example damage (optional)',
  'deliveries.save': 'Save delivery',
  'deliveries.saved':
    'Saved on this phone. It is sent as soon as there is a signal, and counts once.',
  'deliveries.amountInvalid': 'Note what arrived of each line; type 0 if nothing came.',
  'deliveries.nothing': 'Nothing arrived according to this. There is nothing to record.',
  'deliveries.dateInvalid': 'Choose the day it arrived, today or earlier.',
  'deliveries.phoneFull': 'Ten deliveries are waiting on this phone. Send them first.',
  'deliveries.on': 'Arrived on {date}',
  'deliveries.withdraw': 'Withdraw',
  'deliveries.withdrawReason': 'What was wrong?',
  'deliveries.withdrawConfirm': 'Withdraw this delivery',
  'deliveries.withdrawn': 'The delivery no longer counts.',
  'deliveries.wasWithdrawn': 'withdrawn: {reason}',
  'expenseReceipts.reviewLink': 'Expense receipts to review',
  'expenseReceipts.cardTitle': 'Expenses',
  'expenseReceipts.cardHint': 'Paid for parking, fuel or a small purchase? Photograph the receipt.',
  'expenseReceipts.cardWaiting': 'Receipts on this phone, not sent yet: {count}',
  'expenseReceipts.cardOpen': 'Add a receipt',
  'expenseReceipts.title': 'Expense receipts',
  'expenseReceipts.intro':
    'Photograph a receipt and say what it was for. A supervisor of the site approves it; approved receipts count as costs of the project.',
  'expenseReceipts.back': 'Back to Today',
  'expenseReceipts.new': 'New receipt',
  'expenseReceipts.photo': 'Photo of the receipt',
  'expenseReceipts.takePhoto': 'Take a photo',
  'expenseReceipts.retakePhoto': 'Take another photo',
  'expenseReceipts.photoReady': 'Photo ready ({size} kB).',
  'expenseReceipts.amount': 'Amount in euro',
  'expenseReceipts.date': 'Paid on',
  'expenseReceipts.category': 'What for',
  'expenseReceipts.site': 'Site',
  'expenseReceipts.workOrder': 'Work order (optional)',
  'expenseReceipts.noWorkOrder': 'No work order',
  'expenseReceipts.supplier': 'Supplier (optional)',
  'expenseReceipts.invoiceNumber': 'Invoice number (optional)',
  'expenseReceipts.note': 'Note (optional)',
  'expenseReceipts.submit': 'Submit receipt',
  'expenseReceipts.noSite':
    'You were not on a site in the past year, so you cannot add a receipt here. Ask your supervisor.',
  'expenseReceipts.waitingTitle': 'On this phone',
  'expenseReceipts.refused': 'Refused',
  'expenseReceipts.waiting': 'Waiting to send. It goes as soon as there is a signal.',
  'expenseReceipts.retry': 'Try again',
  'expenseReceipts.discard': 'Discard',
  'expenseReceipts.mine': 'My receipts',
  'expenseReceipts.noneYet': 'No receipts yet.',
  'expenseReceipts.reasonWas': 'Reason: {reason}',
  'expenseReceipts.photoUnreadable': 'This photo could not be read. Take it again.',
  'expenseReceipts.photoMissing': 'Take a photo of the receipt first.',
  'expenseReceipts.amountInvalid': 'Enter the amount in euro, for example 12,50.',
  'expenseReceipts.dateInvalid': 'Choose the day you paid, today or earlier.',
  'expenseReceipts.phoneFull':
    'This phone already holds 10 receipts that are not sent. Send them first, when there is a signal.',
  'expenseReceipts.saved':
    'Saved on this phone. It is sent when there is a signal, and counted once.',
  'expenseReceipts.category.parking': 'Parking',
  'expenseReceipts.category.fuel': 'Fuel',
  'expenseReceipts.category.toll': 'Toll',
  'expenseReceipts.category.public-transport': 'Public transport',
  'expenseReceipts.category.small-material': 'Small purchase of material',
  'expenseReceipts.category.tools': 'Tools',
  'expenseReceipts.category.meal': 'Meal',
  'expenseReceipts.category.other': 'Other',
  'expenseReceipts.state.submitted': 'Waiting for a decision',
  'expenseReceipts.state.approved': 'Approved',
  'expenseReceipts.state.rejected': 'Rejected',
  'expenseReceipts.refused.worker-inactive': 'Your worker record is no longer active.',
  'expenseReceipts.refused.storage-budget':
    'The company’s photo storage is full. Tell an administrator.',
  'expenseReceipts.refused.too-many-receipts':
    'You have 50 receipts waiting for a decision. Ask your supervisor to decide them first.',
  'expenseReceipts.refused.demo-disabled':
    'The demo does not store photos, so receipts cannot be added here.',
  'expenseReceipts.refused.no-photo-storage':
    'This installation has no photo storage. Tell an administrator.',
  'expenseReceipts.refused.mutation-reused':
    'This receipt was already sent with other details. Discard it and add it again.',
  'expenseReceipts.refused.http-404':
    'You were not on this site that day, or the work order is not yours.',
  'expenseReceipts.refused.already-decided':
    'Someone already decided this receipt. The list is updated.',
  'expenseReceipts.refused.version-mismatch':
    'This receipt changed meanwhile. The list is updated.',
  'expenseReceipts.refused.other': 'The receipt was refused.',
  'expenseReceipts.reviewTitle': 'Receipts of your sites',
  'expenseReceipts.from': 'Paid from',
  'expenseReceipts.to': 'Paid until',
  'expenseReceipts.show': 'Show',
  'expenseReceipts.download': 'Download for the accountant (CSV)',
  'expenseReceipts.invoiceExport': 'Invoices for a period, for an inspector (zip with the files)',
  'expenseReceipts.costs': 'Approved costs per project in this period',
  'expenseReceipts.noCosts': 'No approved receipts in this period.',
  'expenseReceipts.noProject': 'No project',
  'expenseReceipts.approvedCount': '{count} receipts',
  'expenseReceipts.toDecide': 'To decide ({count})',
  'expenseReceipts.imageAlt': 'Receipt submitted by {name}',
  'expenseReceipts.rejectReason': 'Why is it rejected? The worker sees this.',
  'expenseReceipts.hideImage': 'Hide photo',
  'expenseReceipts.showImage': 'Show photo',
  'expenseReceipts.confirmReject': 'Reject with this reason',
  'expenseReceipts.approve': 'Approve',
  'expenseReceipts.reject': 'Reject',
  'expenseReceipts.nothingToDecide': 'Nothing to decide.',
  'expenseReceipts.repaidOn': 'Paid back on {date}',
  'expenseReceipts.repay.title': 'To pay back',
  'expenseReceipts.repay.intro':
    'Approved receipts of any period with nothing recorded about a repayment, per person. Flie pays nothing and does not know how a receipt was paid: untick what this does not concern, and choose No repayment needed for what the company paid itself, for example with its card.',
  'expenseReceipts.repay.day': 'Paid back on',
  'expenseReceipts.repay.record': 'Record as paid back',
  'expenseReceipts.repay.recordFor': 'Record as paid back to {name}: {amount}',
  'expenseReceipts.repay.invoice':
    'Looks like invoice {number} from {supplier}: {day}, {amount}. Check that it isn’t paid twice.',
  'expenseReceipts.repay.none': 'Nothing to pay back.',
  'expenseReceipts.repay.done': 'Paid back or not needed, for expenses in this period ({count})',
  'expenseReceipts.repay.line': '{name}: {amount} of {spent}, paid back on {date}',
  'expenseReceipts.repay.notNeeded': 'No repayment needed',
  'expenseReceipts.repay.notNeededFor': 'No repayment needed for {name}: {amount}',
  'expenseReceipts.repay.lineNotNeeded': '{name}: {amount} of {spent}, no repayment needed',
  'expenseReceipts.repay.skipped': 'Recorded that no repayment is needed for {name}: {amount}.',
  'expenseReceipts.repay.more':
    'There are more receipts than this list can show. The oldest come first.',
  'expenseReceipts.repay.undo': 'Undo',
  'expenseReceipts.repay.undoFor': 'Undo: {receipt}',
  'expenseReceipts.repay.recorded': 'Recorded as paid back to {name}: {amount}.',
  'expenseReceipts.repay.undone': 'Cleared: the receipt is to pay back again.',
  'expenseReceipts.repay.dayMissing': 'Fill in the day it was paid back.',
  'expenseReceipts.repay.beforeExpense':
    'That day is before one of the expenses. Choose a later day.',
  'expenseReceipts.decided': 'Decided in this period',
  'expenseReceipts.noneDecided': 'None.',
  'expenseReceipts.incomplete':
    'There are more receipts than this list shows. Choose a shorter period.',
  'expenseReceipts.reasonMissing': 'Give a reason for the rejection.',
  'expenseReceipts.approved': 'Approved the receipt of {name}.',
  'expenseReceipts.rejected': 'Rejected the receipt of {name}. They see your reason.',
  'expenseReceipts.downloaded': 'The file lists the approved receipts of this period.',
  // Correcting a rejected receipt and other days (BC14, ADR 0037 amendment).
  'expenseReceipts.noSiteThatDay': 'You were not on a site that day. Choose the day you paid.',
  'expenseReceipts.withdraw': 'Withdraw',
  'expenseReceipts.withdrawConfirm':
    'Withdraw the receipt of {receipt}? It is deleted with its photo.',
  'expenseReceipts.withdrawn': 'Receipt withdrawn. It was deleted with its photo.',
  'expenseReceipts.withdrawLate':
    'This receipt was not withdrawn. Look below: it may have been decided in the meantime.',
  'expenseReceipts.correct': 'Correct and send again',
  'expenseReceipts.correctTitle': 'Correct a rejected receipt',
  'expenseReceipts.correctHint':
    'It was rejected because: {reason}. Change what was wrong. Without a new photo, the photo you sent stays with the receipt.',
  'expenseReceipts.resubmit': 'Send again',
  'expenseReceipts.cancel': 'Cancel',
  'expenseReceipts.correctSaved':
    'Saved on this phone. It is sent again when there is a signal; the rejection stays in its history.',
  'expenseReceipts.correction': 'Correction',
  'expenseReceipts.sentAt': 'Sent {date}',
  'expenseReceipts.history':
    'Rejected before ({round}): {amount}, {date}, {site}. {name}: {reason}',
  'expenseReceipts.resubmitted': 'Sent again',
  'expenseReceipts.refused.not-rejected':
    'This receipt is no longer rejected, so it cannot be corrected. Discard the correction.',
  'expenseReceipts.refused.too-many-resubmissions':
    'This receipt was already sent again five times. Talk to your supervisor.',
  // Suggestions from the browser's built-in translator (BC20, ADR 0034 amendment).
  'crewMessages.suggest': 'Suggest a translation',
  'crewMessages.suggesting': 'Translating on this device…',
  'crewMessages.suggestedNote':
    "Suggested by this browser's translator, on this device. Read it and correct it before sending; the crew sees that it was suggested.",
  'crewMessages.suggestFailed':
    'This browser could not suggest a translation. Write the version yourself.',
  'crewMessages.suggestedShown': 'Translation suggested by a translator and sent by {name}.',
  // Counterparty withholding checks (BC3, ADR 0041).
  'wageCategories.back': 'Payroll export',
  'wageCategories.title': 'Wage categories',
  'wageCategories.intro':
    'Record which category each manual worker of a construction employer (PC 124) is in, and from when. The payroll file repeats it on the worker’s lines. The employer decides the category; Flie suggests none and stores no wage.',
  'wageCategories.addTitle': 'Record a category',
  'wageCategories.worker': 'Worker',
  'wageCategories.workerChoose': 'Choose a worker',
  'wageCategories.category': 'Category',
  'wageCategories.named': 'Category {category}',
  'wageCategories.foreman': 'Foreman (meestergast)',
  'wageCategories.none': 'No category stated',
  'wageCategories.crewLeader':
    'Leads a crew (ploegbaas): helped by several workers, and works along',
  'wageCategories.crewLeaderPay':
    'A crew leader has a right to at least 10% more than the hourly wage for their own skill. If the workers in the crew have different skills, also to at least the agreed wage of the most skilled worker plus 10% (art. 14).',
  'wageCategories.from': 'From',
  'wageCategories.add': 'Record',
  'wageCategories.listTitle': 'Recorded',
  'wageCategories.noneToday': 'No category today',
  'wageCategories.leads': '{category}, leads a crew',
  'wageCategories.since': '{value}, from {from}',
  'wageCategories.remove': 'Remove',
  'wageCategories.removeOne': 'Remove for {name}: {value}',
  'wageCategories.empty': 'No categories recorded yet.',
  'wageCategories.unknownWorker': 'Unknown worker',
  'wageCategories.added': 'Recorded for {name}: {value}.',
  'wageCategories.removed': 'Removed for {name}: {value}.',
  'wageCategories.dateTaken':
    'This worker already has a category from that date. Remove it first to correct it.',
  'wageCategories.minimum':
    'Flie does not show the minimum hourly wage: it changes every quarter, and Flie has no agreement that states the current amounts. Look it up at the federal employment service:',
  'wageCategories.minimumLink': 'minimumlonen.be',
  'wageCategories.starter.assess':
    'If this worker is starting out: assess them by {by} at the latest, 9 months after {from} (art. 4).',
  'wageCategories.starter.trained':
    'If this worker is starting out with a construction diploma or after individual training: at least category II from {second}, and II A by {secondA} at the latest (art. 5, counted from {from}).',
  'wageCategories.starter.secondA':
    'If this worker started out with a construction diploma or after individual training: II A by {secondA} at the latest (art. 5, counted from {from}).',
  'wageCategories.starter.note':
    'The dates for a worker who is starting out count from the first category recorded here. Flie does not know who is starting out or when they were hired: with an earlier hiring date, the dates come sooner. For work with asbestos, art. 6 sets its own assessments, which Flie does not show.',
  'wageCategories.source':
    'Source: collective agreement of 12 June 2014 on worker categories (123570/CO/124), as changed in 2019, 2020 and 2022. The descriptions are shortened and have not been validated by a specialist.',
  'wageCategories.hint.I':
    'Very simple work, or starting out without a full-time construction diploma. The employer assesses a starter after 9 months at the latest, and pays at least category I A after a good result (art. 4).',
  'wageCategories.hint.I-A':
    'Category I work with more than average ability, or starting out with a full-time construction diploma or after individual training in a company. Those starters earn at least category II after 6 months and move to II A within 24 months (art. 5).',
  'wageCategories.hint.II':
    'Not fully familiar with one of the trades of categories III and IV, or some skill in the usual work (art. 6).',
  'wageCategories.hint.II-A':
    'Category II work with more than average ability; also drivers of vehicles with a payload under 18 tonnes (art. 7), except lorry drivers with at least three years of experience: they belong in category III (art. 8).',
  'wageCategories.hint.III':
    'Thorough knowledge of a trade, practised for at least three years with normal skill and output; also drivers of vehicles with a payload of 18 tonnes or more, and other lorry drivers with at least three years of experience (art. 8).',
  'wageCategories.hint.IV':
    'Clearly more skilled than category III; also certain machine operators with two years of practice (art. 9).',
  'wageCategories.hint.foreman':
    'Organises and leads several crews. The hourly wage is at least 20% above category IV (art. 13).',
  'wageCategories.hint.none':
    'From this date the payroll file shows no category for the worker, for example after a move to office work.',
  'travelDays.title': 'Daily travel',
  'travelDays.intro':
    'Record how each manual worker of a construction employer (PC 124) travelled and how many kilometres that day, there and back. The month downloads as a file for the payroll office. Flie stores no address and works out no allowance.',
  'travelDays.addTitle': 'Record a day',
  'travelDays.date': 'Day',
  'travelDays.role': 'How they travelled',
  'travelDays.km': 'Kilometres that day',
  'travelDays.kmHint':
    'The total really travelled, there and back, with at most one decimal. For the train, the kilometres on the train ticket. Record a mixed trip once per way of travelling.',
  'travelDays.badKm': 'Enter the kilometres as a number up to 2,000, with at most one decimal.',
  'travelDays.listTitle': 'Recorded',
  'travelDays.month': 'Month',
  'travelDays.monthTotal': '{km} km this month',
  'travelDays.dayTotal': '{date}: {km} km',
  'travelDays.short':
    'Under 10 km that day: the mobility allowance starts at 10 km a day (art. 5 § 1).',
  'travelDays.value': '{role}, {km} km',
  'travelDays.on': '{value}, on {date}',
  'travelDays.empty': 'No travel recorded for this month.',
  'travelDays.download': 'Download this month (CSV)',
  'travelDays.crewHint': 'Tick only who travelled the same way and the same distance.',
  'travelDays.roleTaken':
    'This worker already has kilometres for that day and way of travelling. Remove them first to correct them.',
  'travelDays.future': 'Choose today or an earlier day: only kilometres really travelled count.',
  'travelDays.source':
    'Source: collective agreement of 30 September 2019 on travel costs (156421/CO/124), as changed in 2023 and 2026. The descriptions are shortened and have not been validated by a specialist.',
  'travelYear.title': 'Kilometres in {year}',
  'travelYear.intro':
    'Counts towards the mobility day, which the sector agreement gives from {limit} km a year with a mobility allowance.',
  'travelYear.total': '{km} of {limit} km',
  'travelYear.reached':
    'By these kilometres the worker has a right to a mobility day, taken in agreement with you by 31 March {next}.',
  'travelYear.empty': 'No kilometres that count this year.',
  'travelYear.limits':
    'Only days recorded in Flie and still kept are counted: days driving staff in full, other days from 10 km, the bicycle not at all. Source: PC 124 agreement of 5 February 2026 (198496/CO/124), art. 5, and of 30 September 2019, art. 10. The federal labour service’s register of 24 December 2026 shows no royal decree making the 2026 agreement generally binding. It binds members of the signatory organisations and, since 16 April 2026, the other PC 124 employers unless a written individual contract departs from it (Act of 5 December 1968, arts. 19 and 26). No specialist has checked this.',
  'travelDays.role.passenger': 'Passenger in a company vehicle',
  'travelDays.role.driver-staff': 'Drove staff in a company vehicle',
  'travelDays.role.driver-alone': 'Drove alone at the employer’s request',
  'travelDays.role.driver-other': 'Drove a company vehicle without staff, otherwise',
  'travelDays.role.own': 'Own transport, not the train',
  'travelDays.role.train': 'Train',
  'travelDays.role.bicycle': 'Bicycle',
  'travelDays.hint.passenger': 'Carried to the site and back; the passenger rate ({article}).',
  'travelDays.hint.driver-staff':
    'Drove staff outside working hours in the employer’s vehicle. The driver’s rate counts for the whole trip, also the part driven alone ({article}). If one trip takes more than 2 hours, there are two drivers.',
  'travelDays.hint.driver-alone':
    'Went to the site alone in a company vehicle at the employer’s request, when shared transport was not possible ({article}).',
  'travelDays.hint.driver-other':
    'Carried no staff, and it was not at the employer’s request or shared transport was possible; the passenger rate ({article}).',
  'travelDays.hint.own':
    'By their own means other than the train, such as a car or bus ({article}).',
  'travelDays.hint.train':
    'The kilometres on the train ticket or on the railway’s website ({article}).',
  'travelDays.hint.bicycle':
    'A bicycle allowance replaces the travel costs and the mobility allowance ({article}).',
  'withholding.title': 'Withholding checks',
  'withholding.hint':
    'Record what the official withholding-obligation service reported for a company you pay. Checks are never changed: record a new one to correct a mistake.',
  'withholding.never':
    'Flie does not consult the service, compute an amount to withhold or say that a payment may be made. It shows what was recorded here and how old it is.',
  'withholding.neverService':
    'Flie asks the service only when you press the button. This page computes no amount to withhold and does not say that a payment may be made.',
  'withholdingConsult.title': 'Ask RSZ’s service',
  'withholdingConsult.hint':
    'Sends only this company number to RSZ. Ask only about a company you have or are considering a contract with.',
  'withholdingConsult.paymentHint':
    'Sends only this company number to RSZ and shows which debts to withhold for today. Ask only about a company you have a contract with or are considering one with.',
  'withholdingConsult.useDebts': 'Tick these debts',
  'withholdingConsult.noDebts':
    'The service shows no obligation now, unlike your recorded check. Record a new check before you pay.',
  'withholdingConsult.unknownDebts':
    'These percentages are not a combination RSZ describes. Look at the official service and tick the debts yourself.',
  'withholdingConsult.ask': 'Ask the service',
  'withholdingConsult.busy': 'Asking…',
  'withholdingConsult.numberFirst': 'Fill in a valid company number first.',
  'withholdingConsult.answer': 'Answer for {number}, {when}',
  'withholdingConsult.social': 'Social debts (RSZ and RSVZ)',
  'withholdingConsult.tax': 'Tax debts',
  'withholdingConsult.obligation': 'obligation to withhold, {percentage}%',
  'withholdingConsult.no-obligation': 'no obligation',
  'withholdingConsult.not-in-domain': 'not in the service’s scope (grey)',
  'withholdingConsult.until': 'the service says until {day}',
  'withholdingConsult.reference': 'Reference {reference}',
  'withholdingConsult.use': 'Fill in this answer',
  'withholdingConsult.useHint': 'Nothing is recorded until you save the check.',
  'withholdingConsult.mock': 'Test data: nothing comes from RSZ',
  'withholdingConsult.simulation':
    'RSZ simulation: invented data, so it cannot be recorded as a check',
  'withholdingConsult.refused': 'RSZ refused the request ({code}). There is no answer.',
  'withholdingConsult.unreadable':
    'RSZ’s answer was not in the published form, so Flie shows none of it. Consult the service yourself.',
  'withholdingConsult.unavailable':
    'RSZ gave no answer. That is not “no obligation”: try again or consult the service yourself.',
  'withholdingConsult.noToken':
    'RSZ gave no access. Whoever manages this installation checks the BillRetainment settings.',
  'withholding.service': 'Open the official withholding service',
  'withholding.counterparties': 'Companies you pay',
  'withholding.staleRule':
    'The law looks at the company’s debts on the day of each payment, so check on the day you pay. A check older than {days} days shows as stale; you can change that below. Check before you sign as well: joint liability looks at debts when the contract is concluded (art. 30bis, § 3).',
  'withholding.unknownLine':
    'Companies without a check: {count}. Flie can’t tell whether you must withhold for them; check the official service on the day you pay.',
  'withholding.companyNumber': 'Company number {number}',
  'withholding.freshness.unknown': 'Unknown',
  'withholding.freshness.fresh': 'Checked',
  'withholding.freshness.stale': 'Stale',
  'withholding.outcome.obligation': 'Reported: obligation to withhold',
  'withholding.outcome.no-obligation': 'Reported: no obligation to withhold',
  'withholding.outcome.unavailable': 'Service unavailable, no answer',
  'withholding.checkedWhen': 'checked {when} ({age}) by {name}',
  'withholding.age.today': 'less than a day ago',
  'withholding.age.one': '1 day ago',
  'withholding.age.many': '{count} days ago',
  'withholding.evidenceShown': 'Evidence: {evidence}',
  'withholding.noneRecorded': 'No check recorded.',
  'withholding.noCounterparties':
    'No company yet. Companies you hired in a project’s chain appear here, and so does any company you record a check for.',
  'withholding.record': 'Record a check',
  'withholding.recordFor': 'Record a check for {name}',
  'withholding.noObligationToday': 'No obligation today',
  'withholding.noObligationTodayFor': 'The service reported no obligation today for {name}',
  'withholding.obligationToday': 'Obligation today',
  'withholding.obligationTodayFor': 'The service reported an obligation today for {name}',
  'withholding.quickSaved': 'Check recorded for {name}, now.',
  'withholding.history': 'Earlier checks',
  'withholding.historyOf': 'Earlier checks of {name}',
  'withholding.recordedAt': 'recorded {when}',
  'withholding.recordTitle': 'Record a check',
  'withholding.recordHint':
    'Enter what the official service showed when you consulted it. You are recorded as the person who checked.',
  'withholding.numberField': 'Company number',
  'withholding.nameField': 'Company name (optional)',
  'withholding.checkedAt': 'Checked at',
  'withholding.outcome': 'What the service reported',
  'withholding.evidence': 'Official evidence (optional)',
  'withholding.evidenceHint':
    'The reference or text the service gave, if you want to keep it here.',
  'withholding.save': 'Save the check',
  'withholding.saved': 'Check recorded.',
  'withholding.badCompanyNumber': 'This is not a valid Belgian company number.',
  'withholding.future': 'A check cannot be in the future.',
  'withholding.settingTitle': 'When a check is stale',
  'withholding.staleDays': 'Stale after (days)',
  'withholding.staleHint':
    'From 1 to 365 days. The law looks at the day of each payment, so 1 day fits most offices.',
  'withholding.settingSaved': 'Saved.',
  'withholding.linkedProjects': 'Project: {projects}',
  'withholding.noProjectLink':
    'No project links this company. From 1 January 2027, RSZ’s data may be consulted only about a company you have or are considering a contract with (Act of 27 June 1969, art. 12, § 4).',
  'withholding.forProject': 'for {project}',
  'withholding.projectField': 'Project (optional)',
  'withholding.noProjectOption': 'No project',
  'withholding.projectHint': 'The contract this check is for, or one you are considering.',
  'withholding.projectAdvice':
    'From 1 January 2027 you must be able to justify each consultation: name the project.',
  'withholding.unknownProject': 'This project no longer exists. Choose another one.',
  'scope.chain.none': 'no subcontractors (from the chain)',
  'scope.chain.one': 'one subcontractor (from the chain)',
  'scope.chain.several': 'two or more subcontractors (from the chain)',
  'scope.chain.unclear': 'a subcontractor with its own subcontractors (from the chain)',
  'projectScope.fromChain':
    'From the chain of companies below: your company is {role}, with {levels}. Change the chain to change them.',
  'projectScope.chainWithoutOwn':
    'The chain of companies below does not mark your company yet, so the subcontractors below it are not known. Add your company to it with “This is our company”.',
  'projectScope.chainClient':
    'The chain of companies below marks your company as the client, so the declaration of works stays not decided. A client that builds for its own account, or to sell the property, is treated as a contractor and declares the works (art. 30bis, § 7); otherwise the contractor declares. Correct the chain or ask your adviser.',
  'chain.refused.reference': 'A declaration reference has 13 digits or letters, without I or O.',
  'declarations.prefilled':
    'Filled in from the project’s contract and its chain of companies. Check before saving.',
  'officialIds.placePrefilled':
    'Filled in from the site’s address and position. Check before saving.',
  'officialIds.numberFromChain': 'Filled in from the chain of companies. Check before saving.',
  'workers.numberFromChain': 'Also record company number {number} from the chain of companies',
  'dossier.startsOn': 'starts {date}',
  'dossier.withholdingLatest': 'Withholding check: {outcome}, {date}.',
  'dossier.withholdingNone': 'No withholding check recorded.',
  'choices.title': 'Company choices',
  'choices.linkHint': 'questions the law leaves open, answered for your company',
  'settings.pages': 'Other settings',
  'choices.intro':
    'The law leaves some questions open, and only your company can answer them, with the people named on each card. Flie starts from the careful reading, marked as the default. A choice changes Flie’s advice, wording and defaults; it never stops anyone from doing their work. Nothing on this page is legal advice.',
  'choices.back': 'Back to Settings',
  'choices.law': 'What the law says',
  'choices.who': 'Who can answer this for your company',
  'choices.default': 'default',
  'choices.changed': 'Last changed {when} by {name}.',
  'choices.changedNoName': 'Last changed {when}.',
  'choices.neverChanged': 'Not changed yet: Flie uses the default.',
  'choices.save': 'Save the choices',
  'choices.saved': 'Choices saved.',
  'choices.counting.title': 'Declaration of works: “one single subcontractor”',
  'choices.counting.question':
    'Below €5,000 a main contractor with one single subcontractor need not declare the works. When your direct subcontractor hires one of its own, how many subcontractors are there?',
  'choices.counting.law':
    'Art. 31 of the royal decree of 27 December 2007 exempts contractors who “call on one single subcontractor” for works below €5,000. Art. 30bis, § 1, 4°, of the Act of 27 June 1969 calls a subcontractor anyone who works on the contract “directly or indirectly, at whatever stage”, and a decree cannot exempt more than the Act allows. No text or RSZ instruction says which reading applies.',
  'choices.counting.every-level':
    'Count subcontractors at every level: one direct subcontractor with its own makes two, and the works are declared (the Act’s reading)',
  'choices.counting.direct-only':
    'Count direct subcontractors only (a possible reading of the royal decree)',
  'choices.counting.who': 'RSZ, your social secretariat or a labour lawyer.',
  'choices.agency.title': 'Official attendance of agency and posted workers',
  'choices.agency.question':
    'Where does your company register the official attendance of temporary agency workers and of workers posted from abroad?',
  'choices.agency.law':
    'For agency workers, art. 31octies of the Welfare Act puts the employer’s registration duties on the company where they work, not on the agency. It does not say this for workers posted from abroad by their own employer. Which company number goes on the registration is not settled: RSZ’s guidance names the agency’s, and the royal decree can be read either way. Nobody has tested it in RSZ’s simulation yet.',
  'choices.agency.rsz-service': 'In RSZ’s own free service, outside Flie, until a test settles it',
  'choices.agency.flie': 'Through Flie, like other workers',
  'choices.agency.who': 'RSZ, the agency, or your social secretariat.',
  'choices.agencyAdvice.rsz-service':
    'Agency and posted workers: your company registers their official attendance in RSZ’s own free service, outside Flie.',
  'choices.agencyAdvice.flie':
    'Agency and posted workers: your company registers them through Flie like other workers. Whose company number RSZ accepts on their registration has not been tested yet.',
  'choices.withholding.title': 'Withholding checks: how long, and evidence',
  'choices.withholding.question':
    'How many years does your company keep a withholding check, and should each check carry the service’s evidence?',
  'choices.withholding.law':
    'No text read sets a period for keeping a check. For reference: RSZ’s claims lapse after 3 years (10 after fraud); RSVZ can collect a fine for 5 years after its decision is final; bookkeeping documents are kept 7 years. A green result stays valid until RSZ’s next monthly update. RSZ says its database is the proof for the social part; for the tax part, when you must withhold on an invoice of €7,143 or more, ask the contractor for a certificate (Recovery Code art. 55 § 5).',
  'choices.withholding.years': 'Keep each check (years)',
  'choices.withholding.yearsHint':
    '1 to 30. Takes effect at the next nightly cleanup after you save.',
  'choices.withholding.rule':
    'Each check is kept until 31 December, {years} years after the year it was consulted, and deleted by the nightly cleanup after that. The latest check of a company is kept while it names a project that is still active.',
  'choices.withholding.deletesNone':
    'With {years} years, the next nightly cleanup deletes no checks.',
  'choices.withholding.deletesOne':
    'With {years} years, the next nightly cleanup deletes 1 check consulted before 1 January {year}. Saving deletes nothing by itself.',
  'choices.withholding.deletesMany':
    'With {years} years, the nightly cleanup deletes {count} checks consulted before 1 January {year}, from the next night on and at most 100 a night. Saving deletes nothing by itself.',
  'choices.withholding.evidence': 'Evidence on each check',
  'choices.withholding.optional': 'Optional',
  'choices.withholding.every-check': 'Ask for it on every check (a reminder, never a block)',
  'choices.withholding.who': 'Your accountant.',
  'choices.archive.title': 'Invoices: Flie as the company’s archive',
  'choices.archive.question':
    'Should Flie keep the invoice files it stores as your company’s archive for the seven-year VAT period?',
  'choices.archive.law':
    'Invoices are kept 7 years from 1 January after the invoice date (VAT Code art. 60, since the Act of 18 December 2025). The place is free if they can be shown on request without undue delay; outside Belgium only electronically, with full online access from Belgium. Origin, content and legibility must stay guaranteed for the whole period. A scan of a paper invoice is presumed a faithful copy, so that the paper may be destroyed, only when a qualified electronic archiving service makes and keeps it (Economic Law Code art. XII.25 § 6), and Flie is not one.',
  'choices.archive.where':
    'Where the files are stored was chosen when the installation’s Cloudflare account was created; the EU jurisdiction is recommended because of the GDPR, not the VAT law. See the company deployment guide (docs/company-deployment.md).',
  'choices.archive.off': 'No: Flie holds working copies; the company keeps its archive elsewhere',
  'choices.archive.on': 'Yes: keep the invoice files in Flie for the seven-year VAT period',
  'choices.archive.onNote':
    'Invoices and credit notes issued in Flie are then marked as kept until 31 December of the seventh year after the year they were issued; Flie deletes no issued invoice in any case. Approved expense receipts are then kept until 31 December of the seventh year after the later of the year they were paid and the year they were sent in, because the VAT Code counts from the invoice’s date, which Flie does not record. They keep the SHA-256 fingerprint taken when they were sent; neither the retention run nor erasing a person removes them earlier. Keep paper originals as well: Flie’s photo of a paper invoice is not presumed a faithful copy; keep the paper. This is the VAT period. If your financial year is not the calendar year, or a receipt concerns a building your company deducted VAT on, the legal period is longer: keep those in your own accounts. An invoice received as a PDF or XML file may be kept electronically (VAT Code art. 60 § 6).',
  'choices.archive.offNote':
    'Switching this off later deletes nothing already kept; it only stops new files from being kept longer.',
  'choices.archive.who': 'Your accountant.',
  'choices.archive.export':
    'For an inspector’s request, export the invoices of a period: every file as stored, with an index of the SHA-256 recorded at upload and the one computed now. It exports what Flie holds whether this is on or off; only with it on are approved receipts kept for the seven-year VAT period.',
  'choices.equipment.question':
    'Does the company keep its register of equipment inspections in Flie?',
  'choices.equipment.off': 'No: the office keeps it elsewhere',
  'choices.equipment.on': 'Yes: the office records each inspection in Flie',
  'choices.equipment.note':
    'Administrators record what was inspected, by which company, the day, what the report concluded and where it is kept. No copy and no names of people; only administrators see it. Switching it off hides the register and deletes nothing.',
  'choices.equipment.link': 'Open the register',
  'equipment.title': 'Equipment inspections',
  'equipment.hint':
    'What was inspected, by which company, and where the office keeps the report. Flie does not know which equipment needs an inspection or how often, and blocks nothing.',
  'equipment.off':
    'The company does not keep this register in Flie. An administrator can switch it on.',
  'equipment.add': 'Record an inspection',
  'equipment.kind': 'Kind of equipment',
  'equipment.kind.lifting': 'Lifting equipment and gear',
  'equipment.kind.scaffold': 'Scaffold',
  'equipment.kind.fall-protection': 'Fall protection',
  'equipment.kind.electrical': 'Electrical installation',
  'equipment.kind.other': 'Other equipment',
  'equipment.name': 'Equipment',
  'equipment.identifier': 'Serial or fleet number (optional)',
  'equipment.inspectedOn': 'Inspected on',
  'equipment.nextOn': 'Next inspection by (optional)',
  'equipment.nextHint': 'The day the report names. Flie works out none.',
  'equipment.liftingHint':
    'Equipment that lifts people, or loads above or near people: a check by a recognised body before first use and after a change that matters for safety, and a complete check at least every 12 months. Cables, chains, hooks and similar gear at least every three months. That body may agree to a longer period, 12 months at most, for goods equipment that is rarely used (ARAB, arts. 280 and 281).',
  'equipment.inspectedBy': 'Inspected by',
  'equipment.inspectedByHint': 'The company or service, not a person’s name.',
  'equipment.result': 'What the report says',
  'equipment.result.clear': 'No remarks',
  'equipment.result.remarks': 'Remarks to deal with',
  'equipment.result.out-of-use': 'Not to be used',
  'equipment.tool': 'From the tools list (optional)',
  'equipment.noTool': 'Not from the list',
  'equipment.toolHint':
    'Fills in the name, number and site. The next day of the report then goes to the tools list too.',
  'equipment.savedTool':
    'Inspection recorded. The tools list has the report’s next day, unless there is a later report.',
  'equipment.savedToolFailed':
    'Inspection recorded, but the tools list couldn’t be changed. Change the next inspection there yourself.',
  'equipment.site': 'Site (optional)',
  'equipment.noSite': 'No site',
  'equipment.reference': 'Where the report is kept (optional)',
  'equipment.save': 'Record inspection',
  'equipment.list': 'Recorded inspections',
  'equipment.none': 'No inspection recorded.',
  'equipment.addReport': 'Add the report itself',
  'equipment.nextPassed': 'Next inspection day passed',
  'equipment.inspectedShown': 'inspected on {date} by {company}',
  'equipment.nextShown': 'next by {date}',
  'equipment.remove': 'Remove',
  'equipment.removeOne': 'Remove {name}, {date}',
  'equipment.confirmRemove':
    'Remove this inspection of {name}? Do this only for a line recorded by mistake.',
  'equipment.saved': 'Inspection recorded.',
  'equipment.removed': 'Inspection removed.',
  'equipment.tooMany': 'The register is full. Remove lines you no longer need.',
  'equipment.future': 'Choose today or an earlier day.',
  'equipment.nextOrder': 'The next inspection must be after this one.',
  'choices.accidents.question': 'Does the company keep a log of accidents and first aid in Flie?',
  'choices.accidents.off': 'No: the office keeps it elsewhere',
  'choices.accidents.on': 'Yes: administrators record each accident in Flie',
  'choices.accidents.note':
    'This is data about a named worker’s health. It holds who, when, where, what happened and what the office decided, and no injury, care, incapacity or pay. Only administrators see it, and each reading is recorded. It is stored encrypted, which needs the installation’s key for personal data. Ask your adviser what privacy law asks of you before you switch it on. Switching it off hides the log and deletes nothing.',
  'choices.accidents.years': 'Years to keep a line',
  'choices.accidents.yearsHint':
    'From 1 to 30. Older lines are deleted at night, also while the log is off.',
  'choices.accidents.law':
    'The Code of well-being at work asks for a register of first aid (art. I.5-6, § 3) and names no period for it in the text read. Accident sheets, or copies of the declaration, are kept at least ten years (art. I.6-12). This log replaces neither.',
  'choices.accidents.who':
    'Your prevention adviser, and your data protection adviser for the period.',
  'choices.accidents.link': 'Open the log',
  'choices.installed.title': 'Installer notices',
  'choices.installed.question':
    'Does the company record installed solar panels, batteries, heat pumps, charging points and oil boilers in Flie?',
  'choices.installed.off': 'No: the office makes the notices elsewhere',
  'choices.installed.on': 'Yes: administrators record them on the work order',
  'choices.installed.note':
    'This keeps the customer’s name, contact details and EAN code. Only administrators see them. Flie never asks for the national register number. Switching it off hides the lists and deletes nothing.',
  'choices.installed.years': 'Years to keep a device',
  'choices.installed.yearsHint':
    'From 1 to 30. Older devices are deleted at night, also while this is off.',
  'choices.installed.law':
    'In Flanders the installer tells the network operator every month which solar panels and batteries it placed (Energy Decree, art. 4.1.18/2), and VEKA every quarter which oil boilers (art. 11.1/1.4). The texts read name no period for keeping these facts.',
  'choices.installed.who': 'Your data protection adviser, for the period.',
  'choices.installed.link': 'Open the notices',
  'accidents.title': 'Accidents and first aid',
  'accidents.hint':
    'The facts the office needs to declare an accident to the insurer. Flie declares nothing and keeps no injury, care, incapacity or pay.',
  'accidents.off': 'The company does not keep this log in Flie. An administrator can switch it on.',
  'accidents.serious':
    'After a serious accident, ask your prevention service at once: some must be reported to the labour inspectorate immediately. Flie does not judge how serious an accident is. A detailed report on a serious accident must reach the inspectorate within ten days after it (Welfare Act, art. 94ter).',
  'accidents.add': 'Record an accident or first aid',
  'accidents.change': 'Change this line',
  'accidents.worker': 'Worker',
  'accidents.chooseWorker': 'Choose a worker',
  'accidents.day': 'Day of the accident',
  'accidents.time': 'Time',
  'accidents.told': 'The company learned of it on',
  'accidents.otherEmployer':
    'On that day this worker was employed by {employer}. The employer declares an accident to its own insurer.',
  'accidents.kind': 'Kind',
  'accidents.atWork': 'At work',
  'accidents.commuting': 'On the way to or from work',
  'accidents.site': 'Site (optional)',
  'accidents.noSite': 'No site',
  'accidents.place': 'Place',
  'accidents.activity': 'What the worker was doing, and with what',
  'accidents.event': 'What went wrong',
  'accidents.eventHint': 'Do not describe the injury or the care, and name nobody.',
  'accidents.protection': 'Protective equipment worn',
  'accidents.protection.helmet': 'Helmet',
  'accidents.protection.gloves': 'Gloves',
  'accidents.protection.glasses': 'Safety glasses',
  'accidents.protection.face-shield': 'Face shield',
  'accidents.protection.vest': 'Protective vest',
  'accidents.protection.high-visibility': 'High-visibility clothing',
  'accidents.protection.hearing': 'Hearing protection',
  'accidents.protection.shoes': 'Safety shoes',
  'accidents.protection.fresh-air-mask': 'Mask with fresh air supply',
  'accidents.protection.filter-mask': 'Mask with filter',
  'accidents.protection.face-mask': 'Ordinary mouth mask',
  'accidents.protection.fall-protection': 'Fall protection',
  'accidents.protection.other': 'Other',
  'accidents.police': 'Police report made',
  'accidents.thirdParty': 'Somebody else may be liable',
  'accidents.witnesses': 'Witnesses present',
  'accidents.known.yes': 'Yes',
  'accidents.known.no': 'No',
  'accidents.known.unknown': 'Not known',
  'accidents.measures': 'Measures to avoid it happening again (optional)',
  'accidents.handling': 'What the office decided',
  'accidents.handling.undecided': 'Not decided yet',
  'accidents.handling.first-aid': 'First aid only, not declared',
  'accidents.handling.declare': 'Declare to the insurer',
  'accidents.handlingHint':
    'A light accident in the first-aid register is not declared: no lost wages, no incapacity, and care only at the workplace without a doctor (royal decree of 12 March 2003, arts. 1 and 2).',
  'accidents.firstAidRegister':
    'Also write it in your first-aid register (Code of well-being at work, art. I.5-6, § 3). This log is not that register.',
  'accidents.worsened':
    'Light accident from the first-aid register that got worse: learned on (optional)',
  'accidents.worsenedHint':
    'Only for an accident first written down as light. In every other case the eight days run from the accident, also when you heard of it later (same decree, art. 2).',
  'accidents.declaredOn': 'Declared on (optional)',
  'accidents.reference': 'The insurer’s reference (optional)',
  'accidents.save': 'Record',
  'accidents.saveChange': 'Save the change',
  'accidents.list': 'Recorded',
  'accidents.kept':
    'Lines are kept for {years} years after the year of the accident, then deleted.',
  'accidents.none': 'Nothing recorded.',
  'accidents.status.declared': 'Declared on {date}',
  'accidents.status.first-aid': 'First aid only',
  'accidents.status.due': 'Declare by {date}',
  'accidents.status.decide': 'Decide; a declaration is due by {date}',
  'accidents.status.passed': 'No declaration recorded; the last day was {date}',
  'accidents.facts': 'Facts for the insurer’s form',
  'accidents.factsHint':
    'Preparation only, with the numbers of the Fedris form in use since 1 July 2022.',
  'accidents.field.8': 'Name of the worker',
  'accidents.field.16': 'Start of employment',
  'accidents.field.21': 'Day and time of the accident',
  'accidents.field.22': 'Employer told on',
  'accidents.field.23': 'Kind of accident',
  'accidents.field.25': 'Place of the accident',
  'accidents.field.28': 'What the worker was doing',
  'accidents.field.30': 'What went wrong',
  'accidents.field.33': 'Police report',
  'accidents.field.34': 'Liable third party',
  'accidents.field.35': 'Witnesses',
  'accidents.field.45': 'Protective equipment',
  'accidents.field.46': 'Measures taken',
  'accidents.notRecorded': 'not recorded',
  'accidents.formOnly': 'Fill in on the insurer’s own form:',
  'accidents.formOnly.employer': 'the company’s numbers, address and bank account',
  'accidents.formOnly.person':
    'the worker’s national number, address, language, occupation and contract',
  'accidents.formOnly.injury': 'the injury, the care and the consequences',
  'accidents.formOnly.witnesses': 'names and addresses of witnesses and of a liable third party',
  'accidents.formOnly.pay': 'pay',
  'accidents.formOnly.fund': 'the health insurance fund',
  'accidents.changeButton': 'Change',
  'accidents.changeOne': 'Change {name}',
  'accidents.remove': 'Remove',
  'accidents.removeOne': 'Remove {name}',
  'accidents.confirmRemove': 'Remove the line of {name}? This cannot be undone.',
  'accidents.saved': 'Saved.',
  'accidents.removed': 'Removed.',
  'accidents.tooMany': 'The log is full. Remove lines you no longer need.',
  'accidents.future': 'Choose today or an earlier day.',
  'accidents.before': 'This day cannot be before the accident.',
  'accidents.stale': 'Somebody changed this line in the meantime. Open it again.',
  'accidentNext.look': 'Look up that day’s hours and the days away',
  'accidentNext.away': 'Away on the plan in the {days} days after',
  'accidentNext.awayHint':
    'The plan shows days away, not whether the accident caused them or on which other days the worker was unfit. Approved leave is left out.',
  'accidentNext.planned': 'Planned hours that day',
  'accidentNext.recorded': 'Recorded time that day',
  'accidentNext.committee': 'Joint committee',
  'accidentNext.time.start': 'start',
  'accidentNext.time.break': 'break',
  'accidentNext.time.resume': 'back at work',
  'accidentNext.time.stop': 'end',
  'accidentNext.title': 'What else does the law ask?',
  'accidentNext.hint': 'Your answers stay on this screen. Flie does not save or send them.',
  'accidentNext.outcome': 'What the accident led to',
  'accidentNext.outcome.unknown': 'Not known yet',
  'accidentNext.outcome.death': 'The worker died',
  'accidentNext.outcome.permanent': 'A permanent injury',
  'accidentNext.outcome.listed': 'A temporary injury from the list below',
  'accidentNext.outcome.other': 'Another temporary injury, or none',
  'accidentNext.injuries': 'Temporary injuries on the list',
  'accidentNext.injury.wound': 'a wound with loss of tissue and several days off work',
  'accidentNext.injury.fracture': 'a broken bone',
  'accidentNext.injury.amputation': 'an amputation',
  'accidentNext.injury.internal':
    'concussion or internal injury that can threaten life without treatment',
  'accidentNext.injury.electricity': 'harm from electricity and several days off work',
  'accidentNext.injury.burn':
    'a burn with several days off work, a chemical or internal burn, or frostbite',
  'accidentNext.injury.poisoning': 'acute poisoning',
  'accidentNext.injury.suffocation': 'suffocation or drowning',
  'accidentNext.injury.radiation': 'radiation, other than heat, and several days off work',
  'accidentNext.onList': 'Is what happened, or an object involved, on the list?',
  'accidentNext.lists': 'The events and objects on the list',
  'accidentNext.event.electric': 'an electrical fault, explosion or fire',
  'accidentNext.event.spill': 'something that overflowed, tipped over, leaked or escaped',
  'accidentNext.event.collapse': 'something that broke, slid, fell or collapsed',
  'accidentNext.event.control': 'loss of control over a machine, vehicle, hand tool or object',
  'accidentNext.event.height': 'a fall from height',
  'accidentNext.event.caught': 'being caught or dragged along by an object',
  'accidentNext.object.scaffold': 'scaffolding or a structure above ground',
  'accidentNext.object.trench': 'an excavation, trench, pit or tunnel',
  'accidentNext.object.installation': 'an installation',
  'accidentNext.object.machine': 'a machine or appliance',
  'accidentNext.object.conveyor': 'a system for transport and storage',
  'accidentNext.object.vehicle': 'a vehicle for transport on land',
  'accidentNext.object.substance': 'a chemical, explosive, radioactive or biological substance',
  'accidentNext.object.safety': 'safety systems or equipment',
  'accidentNext.object.weapon': 'a weapon',
  'accidentNext.object.animal': 'an animal, micro-organism or virus',
  'accidentNext.fourDays': 'The worker is or was unfit for work for four days or more',
  'accidentNext.step.inspection-now':
    'Report it to the labour inspectorate for well-being at work now: the company’s name and enterprise number, the worker’s name, the day and place, the likely consequences and, briefly, what happened (Code, art. I.6-3).',
  'accidentNext.step.report-ten-days':
    'Have your prevention service investigate it at once. The detailed report must reach the inspectorate by {date} (Welfare Act, art. 94ter). That goes for every serious accident.',
  'accidentNext.step.inspection-maybe':
    'Not clear yet. Call your prevention service today: a death, or a permanent injury with an event or object on the list, must be reported to the inspectorate at once.',
  'accidentNext.step.sheet':
    'Four days or more: the prevention service draws up an accident sheet. A fully completed insurer’s form may replace it. Keep it at least ten years at the place of business it concerns (Code, art. I.6-12).',
  'accidentNext.step.not-serious':
    'With these answers it is not a serious accident as the Code defines it (art. I.6-2). Your prevention service can confirm this.',
  'accidentNext.step.commuting':
    'The rules for serious accidents cover the workplace itself, not the way to or from work (Welfare Act, art. 94bis). The declaration to the insurer stays.',
  'accidentNext.source':
    'Code of well-being at work, arts. I.6-2, I.6-3 and I.6-12 and annexes I.6-1 to I.6-3. Fedris’ page, which is guidance, says to report every serious accident at once. An AI reading; no lawyer checked it.',
  'choices.workerFields.title': 'Receipts: supplier and invoice number from workers',
  'choices.workerFields.question':
    'Does the receipt form on a worker’s phone ask for the supplier and the invoice number?',
  'choices.workerFields.off': 'No: the form stays short; the office fills them in at review',
  'choices.workerFields.on': 'Yes: workers may type them, never required',
  'choices.workerFields.note':
    'Either way the office can fill in or correct both at approval, and they appear in the accountant’s file and in the invoices for a period. A worker’s screens stay simple unless the company needs more.',
  'choices.mobility.title': 'Daily travel: the year’s kilometres',
  'choices.mobility.question': 'What does the daily travel page add up?',
  'choices.mobility.count': 'Each worker’s kilometres of the year, towards the mobility day',
  'choices.mobility.note':
    'Off by default. Only administrators see the count. It uses the travel you already record and stores nothing more; switching it off deletes nothing.',
  'choices.regional.title': 'Rules per region and for Belgium',
  'choices.regional.question': 'Which rules does Flie show?',
  'choices.regional.dust': 'Flanders: dust from works in the open air',
  'choices.regional.dewatering': 'Flanders: lowering groundwater',
  'choices.regional.walloonSoil': 'Wallonia: excavated soil',
  'choices.regional.brusselsSoil': 'Brussels: excavated soil',
  'choices.regional.flemishSoil': 'Flanders: excavated soil',
  'choices.regional.flemishCrusher': 'Flanders: rubble crusher on site',
  'choices.regional.brusselsWaste': 'Brussels: construction waste',
  'choices.regional.flemishWaste': 'Flanders: construction waste',
  'choices.regional.walloonWaste': 'Wallonia: construction waste',
  'choices.regional.finds': 'Each region: an archaeological find during the works',
  'choices.regional.flemishAsbestos': 'Flanders: removing asbestos yourself',
  'choices.regional.flemishDischarge': 'Flanders: discharging pumped groundwater',
  'choices.regional.brusselsHours': 'Brussels: working hours of a site',
  'choices.regional.brusselsDewatering': 'Brussels: lowering groundwater',
  'choices.regional.gasProof': 'New gas installation: what the network operator asks',
  'choices.regional.energyPapers': 'Energy performance: what the contractor hands over',
  'choices.regional.asbestos': 'Belgium: asbestos before and during works',
  'choices.regional.electrical': 'Belgium: check of an electrical installation before use',
  'choices.regional.note':
    'Administrators and the site’s supervisors see the site rules on the page of an active site: the regional ones when that region is recorded, the one on asbestos on every site in Belgium. The lines on gas, electricity and energy performance are beside a project’s certificates, for administrators only. They are advice: nothing is recorded or blocked.',
  'choices.diary.title': 'Site diary: cold and hot days',
  'choices.diary.question': 'What does the site diary offer?',
  'choices.diary.temperature': 'A tick list of measures for a day marked as cold or hot',
  'choices.diary.note':
    'Off by default. The foreman or the office marks the day; Flie measures nothing and shows no temperature. Days already marked stay in the diary when you switch it off.',
  'choices.workerScreens.title': 'What a worker’s phone shows',
  'choices.workerScreens.question':
    'Checking in and out is a worker’s main task, so Today shows only that and the day’s duties. Switch on what your workers should also do on the phone.',
  'choices.workerScreens.expenseReceipts': 'Workers hand in expense receipts',
  'choices.workerScreens.timeOff': 'Workers ask for time off in Flie',
  'choices.workerScreens.snags': 'Workers see and record snags',
  'choices.workerScreens.trips': 'Drivers record trips on the phone',
  'choices.workerScreens.materials': 'Workers book material on work orders',
  'choices.workerScreens.signature': 'Customer signs on the worker’s phone',
  'choices.workerScreens.firstAid': 'Workers see a first-aid card',
  'choices.workerScreens.firstAidLink': 'What the first-aid card says',
  'firstAid.title': 'First aid',
  'firstAid.people': 'Who gives first aid',
  'firstAid.reach': 'How to reach them',
  'firstAid.boxPlace': 'Where the first-aid box is',
  'firstAid.prevention': 'Prevention advisers',
  'firstAid.workRulesPlace': 'Where to read the work rules',
  'firstAidSettings.title': 'First-aid card',
  'firstAidSettings.back': 'Company choices',
  'firstAidSettings.intro':
    'What workers read on their phone, also without a connection once Today has loaded. A line you leave empty is not shown.',
  'firstAidSettings.on':
    'The card is on: everyone with a worker record sees it on Today once you fill in a line.',
  'firstAidSettings.off':
    'The card is off: nobody sees it yet. You can prepare it here and switch it on under Company choices.',
  'firstAidSettings.peopleHint':
    'Everyone who sees the card sees these names. Someone who is deactivated or erased leaves the card by themselves.',
  'firstAidSettings.tooMany': 'Choose at most 20 people.',
  'firstAidSettings.reachHint':
    'For example a company number, or where they usually are on the site. Do not type a private number without the person’s agreement.',
  'firstAidSettings.boxPlaceHint': 'For example: in every van, behind the driver’s seat.',
  'firstAidSettings.preventionHint':
    'The internal adviser and the external service, with their company phone number or e-mail address.',
  'firstAidSettings.workRulesPlaceHint': 'For example: at the office and in the site hut.',
  'firstAidSettings.law':
    'The work rules state where the person who gives first aid can be reached and where the first-aid box is (Work Rules Act, art. 6, § 1, 8° and 9°), and a notice posted in a visible place says where the work rules can be read (art. 15). This card replaces neither. A specialist has not reviewed this text.',
  'firstAidSettings.saved': 'Saved. Phones show it the next time they load Today.',
  'choices.workerScreens.deliveries': 'Workers record deliveries of material',
  'choices.workerScreens.vehiclePapers':
    'Drivers see until when their vehicle’s inspection certificate is valid (on the mileage card)',
  'choices.workerScreens.serviceJobs':
    'Workers open the appliance or complaint of their work order, and record the visit or repair',
  'choices.workerScreens.ownItems':
    'Workers see what the company handed to them, once the office records it',
  'choices.workerScreens.ownTravel':
    'Workers see the travel kilometres the office recorded for them',
  'choices.workerScreens.signRounds':
    'Workers record the check of the road signs on their own site, once rounds are recorded',
  'choices.workerScreens.ownSupplements':
    'Workers see the hours with a sector supplement the office recorded for them',
  'choices.workerScreens.tripCorrections':
    'Drivers correct a mistyped trip of their own, up to 7 days back',
  'choices.workerScreens.productSheets':
    'Workers open the safety data sheets of their sites of today and of what is recorded in the van they drive',
  'choices.workerScreens.note':
    'Each is off by default. Switching one off hides it on the phone and refuses nothing: a receipt, trip, request or snag a phone already holds is still accepted, and a worker’s receipts waiting for a decision or rejected and their recent time-off requests stay visible. Supervisors and administrators keep every card.',
  'crewPermits.until': 'until {date}',
  'schedule.daysOffSoon': 'Company days off, next six weeks',
  'choices.archive.exportLink': 'Invoices for a period',
  'choices.receipts.title': 'How long decided expense receipts are kept',
  'choices.receipts.question': 'How many years are decided receipts and their photos kept?',
  'choices.receipts.law':
    'Seven years: VAT Code art. 60 (since the Act of 18 December 2025) and Economic Law Code art. III.86. A receipt for building, buying or lastingly renovating a building your company uses and deducted VAT on is kept 15 years, or 25 if the building is let with VAT (royal decree no. 3, art. 11 § 4). Give those to your accountant.',
  'choices.receipts.current': 'Now: {years} years after the year of the decision.',
  'choices.receipts.link': 'Change it in Settings, under Record retention',
  'choices.receipts.who': 'Your accountant.',
  'choices.payroll.title': 'Agency workers in the payroll file',
  'choices.payroll.question':
    'Should the days a temporary work agency pays appear in your payroll file?',
  'choices.payroll.law':
    'The agency is the employer (Act of 24 July 1987, art. 7). While they work for you, your company remains answerable for working-time rules (art. 19). Leaving these days out of your payroll file does not mean not reporting them: agree with the agency how it gets the hours worked.',
  'choices.payroll.current': 'Now: {choice}',
  'choices.payroll.link': 'Change it in Settings, under Payroll file',
  'choices.payroll.who': 'Your payroll office or social secretariat.',
  'compliance.reason.subcontractors-every-level':
    'Your company counts subcontractors at every level: with a subcontractor’s own, there are two or more, and no amount is exempt.',
  'compliance.reason.below-threshold-direct-only':
    'Below €5,000 with one direct subcontractor: your company counts direct subcontractors only. Counting every level, as the Act reads, there are two and the works would be declared.',
  'scope.changed.counting': 'company choice on counting subcontractors',
  'withholding.evidenceReminder':
    'Your company asks for the service’s evidence on every check. You can still save without it.',
  'withholding.keptYears':
    'Your company keeps checks {years} years (Company choices): until 31 December of the year that many years after the check, then the nightly cleanup deletes them.',
  // Advice before a payment to a counterparty (BC3, ADR 0053).
  'withholding.beforePayment': 'Before a payment: what your checks say on the day you pay',
  'paymentAdvice.earlierReading': 'Reading this company’s earlier checks…',
  'paymentAdvice.earlierFailed':
    'This company’s earlier checks could not be read, so Flie says nothing about this day.',
  'paymentAdvice.earlierCut':
    'Flie read this company’s latest {count} checks, and all are later than this day. An older check may exist, so Flie says nothing about this day.',
  'paymentAdvice.title': 'Before a payment',
  'paymentAdvice.titleFor': 'Before a payment to {name}',
  'paymentAdvice.hint':
    'Choose the company you are about to pay, or paid, and the day of the payment. Flie shows what your recorded withholding checks say about that day. Nothing is saved here.',
  'paymentAdvice.never':
    'Advice only. Flie does not block or make a payment and never says a payment is cleared. An amount to withhold is a proposal you confirm.',
  'paymentAdvice.paymentTitle': 'The payment',
  'paymentAdvice.company': 'Company you pay',
  'paymentAdvice.chooseCompany': 'Choose a company',
  'paymentAdvice.day': 'Day of payment',
  'paymentAdvice.badDay': 'Choose the day of the payment.',
  'paymentAdvice.adviceFor': 'Paying {name}',
  'paymentAdvice.beforePaying': 'Before you pay',
  'paymentAdvice.line.none':
    'No withholding check is recorded for this company on or before this day, so Flie can’t tell whether you must withhold. Consult the official service and record what it shows.',
  'paymentAdvice.line.stale':
    'The latest check is older than your company’s stale period of {days} days on this day. Check again on the day you pay.',
  'paymentAdvice.line.other-day':
    'The latest check is from an earlier day. The law looks at the company’s debts on the day of each payment, so a check on the day you pay is the careful choice.',
  'paymentAdvice.line.obligation':
    'The latest check reported an obligation to withhold. After a fresh check, Flie proposes the amounts below.',
  'paymentAdvice.line.unavailable':
    'At the latest check the service gave no answer. That is not “no obligation”: check again.',
  'paymentAdvice.line.same-day':
    'A check on this day reported no obligation to withhold. This is what was recorded, not a clearance.',
  'paymentAdvice.line.later':
    'Checks recorded after this day: {count}. They do not show the debts on this day.',
  'paymentAdvice.age.same': 'the day of payment',
  'paymentAdvice.age.one': '1 day before the payment',
  'paymentAdvice.age.many': '{count} days before the payment',
  'paymentAdvice.record': 'Record a check for {name}',
  'paymentAdvice.staleSetting':
    'Your company treats a check as stale after {days} days. Change it on Withholding checks; it is your choice, not a legal period.',
  'paymentAdvice.back': 'Back to withholding checks',
  // A proposed withholding on a payment (BC34, ADR 0073).
  'withholdingProposal.title': 'Proposed withholding',
  'withholdingProposal.hint':
    'Fill in the payment and what the official service shows on the day you pay. Flie proposes the amounts; you confirm or change them. Agree them with your accountant. Flie sends and pays nothing, and saves the amounts only if you record the payment.',
  'withholdingProposal.kind': 'What you pay',
  'withholdingProposal.kind.invoice': 'An invoice, or part of one',
  'withholdingProposal.kind.advance': 'An advance without an invoice',
  'withholdingProposal.kind.credit-note': 'An invoice with a credit note',
  'withholdingProposal.reference': 'Invoice number (optional)',
  'withholdingProposal.invoice': 'Whole invoice, without VAT (€)',
  'withholdingProposal.payment': 'This payment, without VAT (€)',
  'withholdingProposal.vat': 'VAT you pay with it (€)',
  'withholdingProposal.shown': 'The service shows an obligation for',
  'withholdingProposal.regime.rsz': 'Social debts (RSZ)',
  'withholdingProposal.regime.tax': 'Tax debts (FOD Financiën)',
  'withholdingProposal.regime.rsvz': 'Self-employed contributions (RSVZ)',
  'withholdingProposal.certificateDebt': 'Debt on the certificate (€, optional): {name}',
  'withholdingProposal.certificateDay': 'Certificate issued on: {name}',
  'withholdingProposal.already':
    '{name}: Flie has {amount} recorded as withheld from this company since {day}. The certificate may not count that. Ask how much of the debt is left and fill that in; Flie subtracts nothing itself.',
  'withholdingProposal.alreadyUnread':
    'Flie could not read what was withheld from this company before.',
  'withholdingProposal.confirm': 'Withhold (€): {name}',
  'withholdingProposal.why': 'Proposed: {amount}, {percent}% without VAT. {source}.',
  'withholdingProposal.note.limited-by-certificate': 'Limited to the debt on the certificate.',
  'withholdingProposal.note.certificate-not-valid':
    'The certificate is not used: it is valid for 20 days after it was issued.',
  'withholdingProposal.note.invoice-below-certificate':
    'The certificate is not used: it counts from an invoice of €7,143.',
  'withholdingProposal.note.dropped-both-debts':
    'Nothing for RSVZ while social and tax debts are both shown.',
  'withholdingProposal.note.before-start':
    'This withholding had not started on the day of payment.',
  'withholdingProposal.refusal.advance':
    'No amount proposed. The law asks to withhold on every payment of part of the price, and an advance appears to fall under that. Ask your accountant before you pay.',
  'withholdingProposal.refusal.credit-note':
    'No amount proposed: the texts the project has read say nothing about credit notes. Ask your accountant.',
  'withholdingProposal.refusal.bad-amount': 'Fill in the invoice and the payment, such as 1250.50.',
  'withholdingProposal.refusal.part-exceeds-invoice':
    'The payment is more than the whole invoice. Check both amounts.',
  'withholdingProposal.refusal.none-shown': 'Tick what the service shows.',
  'withholdingProposal.badConfirmed':
    'Fill in each amount to withhold; together they can’t be more than the payment without VAT.',
  'withholdingProposal.rest': 'Withheld: {withheld}. Left for the company: {rest}, VAT included.',
  'withholdingProposal.download': 'Download the list for your bank or accountant',
  'withholdingProposal.record': 'Record this payment',
  'withholdingProposal.rates':
    'Rates version {version}, from texts read up to {day}. No specialist has validated them.',
  'inventory.link': 'All obligations and what Flie covers',
  'agreements.title': 'Collective agreements',
  'agreements.linkHint': 'the agreements behind Flie’s figures and dates, and from when they bind',
  'agreements.back': 'Settings',
  'agreements.intro':
    'The construction agreements (joint committee 124) behind the figures and dates Flie suggests, and from when each one binds.',
  'agreements.never':
    'This list is not complete and no specialist has checked it. Your social secretariat knows which agreements apply to your company.',
  'agreements.used': 'Used by Flie',
  'agreements.unused': 'Listed, not used by Flie yet',
  'agreements.number': 'No. {number}/CO/124 of {date}',
  'agreements.changes': 'Changes no. {number}/CO/124.',
  'agreements.state.not-yet': 'Not in force yet',
  'agreements.state.in-force': 'In force',
  'agreements.state.ending': 'Ends soon',
  'agreements.state.ended': 'Ended',
  'agreements.runs': 'Runs from {from} to {until}.',
  'agreements.runsOpen': 'Runs from {from}, without an end date.',
  'agreements.followed': 'Followed by no. {number}/CO/124.',
  'agreements.successorUnknown':
    'Successor not known: check the date with your social secretariat.',
  'agreements.binds.decree':
    'Binds every PC 124 employer from {from}: royal decree of {signed}, Belgian Gazette of {published}.',
  'agreements.checkMonth':
    'If you did not apply this agreement before the decree was published, ask your payroll office to check the pay of {month}.',
  'agreements.checkMonths':
    'If you did not apply this agreement before the decree was published, ask your payroll office to check the pay of {from} to {to}.',
  'agreements.binds.noDecree': 'Royal decree making it binding on everyone: not known.',
  'agreements.binds.notice':
    'Without that decree it binds employers outside the signing organisations from {from}, unless a written individual contract says otherwise: notice in the Belgian Gazette of {published}.',
  'agreements.binds.noNotice': 'Notice date in the Belgian Gazette: not known.',
  'agreements.usedIn': 'Used in',
  'agreements.law':
    'How the dates are worked out: Act of 5 December 1968, arts. 25, 26, 31 and 32. A royal decree works back to the start of the agreement, at most one year before its publication. A notice counts from fifteen days after it.',
  'agreements.behind': 'Collective agreement behind these figures:',
  'ownAgreements.title': 'Added by your company',
  'ownAgreements.intro':
    'Agreements that are not on the list above, such as your own company agreement. Type them from the agreement itself; Flie looks nothing up, and no figure in Flie changes because of one.',
  'ownAgreements.none': 'No agreement added.',
  'ownAgreements.add': 'Add an agreement',
  'ownAgreements.name': 'What it is about',
  'ownAgreements.number': 'Registration number, if known (for example 123456/CO/124)',
  'ownAgreements.concludedOn': 'Concluded on',
  'ownAgreements.startsOn': 'In force from',
  'ownAgreements.endsOn': 'Last day (leave empty without an end date)',
  'ownAgreements.noticeOn': 'Notice in the Belgian Gazette, if known',
  'ownAgreements.decreeSignedOn': 'Royal decree of, if any',
  'ownAgreements.decreePublishedOn': 'Royal decree published on',
  'ownAgreements.record': 'Add agreement',
  'ownAgreements.recorded': 'Added: {title}.',
  'ownAgreements.remove': 'Remove',
  'ownAgreements.removeOne': 'Remove {title}',
  'ownAgreements.removed': 'Removed: {title}.',
  'ownAgreements.concluded': 'Concluded on {date}',
  'ownAgreements.numbered': 'No. {number} of {date}',
  'ownAgreements.taken': 'An agreement with this number is already on your list.',
  'ownAgreements.full': 'Your list is full (100 agreements). Remove one you no longer need.',
  'ownAgreements.titleNeeded': 'Type what the agreement is about, in at most 160 characters.',
  'ownAgreements.daysNeeded': 'Fill in the day it was concluded and the day it starts.',
  'ownAgreements.endBeforeStart': 'The last day is before the first day.',
  'ownAgreements.decreeDays':
    'Fill in both days of the royal decree, or neither. It is published on or after the day it was signed.',
  'ownAgreements.binds.decree':
    'Binds every employer of its joint committee from {from}: royal decree of {signed}, Belgian Gazette of {published}.',
  'ownAgreements.binds.notice':
    'If it was made in a joint committee, it binds employers outside the signing organisations from {from}, unless a written individual contract says otherwise: notice in the Belgian Gazette of {published}. An employer that signed it is bound from its start.',
  'ownAgreements.binds.unknown':
    'An employer that signed it, or is a member of an organisation that did, is bound from its start (Act of 5 December 1968, art. 19). No notice or royal decree is recorded.',
  'agreements.version': 'List version {number} of {date}.',
  'allowances.title': 'Sector supplements and allowances',
  'allowances.link': 'Supplements, meal vouchers, tools, and board and lodging',
  'allowances.intro':
    'What the construction agreements (joint committee 124) add to the hourly wage of manual workers, with the agreement behind each figure.',
  'allowances.never':
    'Flie calculates no pay. Which hours had a supplement, and who uses their own tools, can be recorded per worker if you switch that on under Company choices. The list is not complete and no specialist has checked it: ask your social secretariat. For travel and mobility, see their own agreement.',
  'allowances.article': 'no. {agreement}/CO/124, art. {articles}',
  'allowances.supplements': 'Supplements on the hourly wage',
  'allowances.supplements.source':
    'Agreement of 12 June 2014, in force since 1 July 2014 and binding on every PC 124 employer by the royal decree of 10 April 2015. Read on 23 December 2026.',
  'allowances.rule.time':
    'A supplement for special work is due only for the time that work really takes (arts. 2 and 3).',
  'allowances.rule.combine':
    'Two supplements from the same article cannot be combined, and together supplements for special work never exceed 50% of the normal wage (art. 4). The federal labour service’s guidance speaks of the same “section”, which could allow more combinations: ask before you combine unhealthy with heavy work.',
  'allowances.search': 'Search the kind of work',
  'allowances.none': 'No supplement in this list matches. That does not mean none is due.',
  'allowances.hours': 'Shifts, night and tide',
  'allowances.danger': 'Special work: height and danger',
  'allowances.unhealthy': 'Unhealthy work',
  'allowances.heavy': 'Troublesome or heavy work',
  'allowances.meals': 'Meal vouchers',
  'allowances.meals.count':
    'One voucher for each day the worker really works. A company with several working-time schedules may count hours instead, under the social security rules.',
  'allowances.meals.employer':
    'If the company gave no vouchers before 1 April 2026: the employer pays €1.50 per voucher from that day and €2.00 from 1 July 2026; the worker at least €1.09.',
  'allowances.meals.already':
    'If it already gave vouchers: the employer’s share rises by the same amounts, up to the legal maximum. Exceptions apply to companies that started or raised them in 2026 before 1 April (art. 10). A company that had turned the eco-vouchers into an equivalent benefit and keeps it in full may limit the start or rise on 1 April 2026 to €1.00 per voucher (art. 20).',
  'allowances.meals.when':
    'Credited every month. The number is corrected by the last day of the month after the quarter.',
  'allowances.meals.note':
    'Not for students or flexi-job workers. The FOD WASO register shows a royal decree of 17 December 2026 for agreement 199088, not yet found in the Belgian Official Gazette; none is known for 200904. Read on 24 December 2026.',
  'allowances.kit': 'Tools, clothing, and board and lodging',
  'allowances.kit.tools':
    'Own tools, €0.04 per hour worked: marble workers and stonemasons, joiners, carpenters and stair makers in a joinery, plumbers and zinc workers, carpenters and formworkers of structural companies on site, and white-stone sawyers, carvers and sculptors.',
  'allowances.kit.toolsLess':
    'Own tools, €0.035 per hour worked: plasterers, bricklayers on site and floor layers.',
  'allowances.kit.when':
    'Only for a worker who owns every tool on the sector’s list for that trade. Paid on 15 April and 15 October, or with the final pay.',
  'allowances.kit.provided':
    'Structural companies give diggers and steel fixers all the tools they need.',
  'allowances.kit.clothing':
    'The employer provides clothing against rain and cold to workers exposed to it.',
  'allowances.kit.lodging':
    'A worker who cannot go home every day gets board and lodging, or per working day €16.9503 for lodging and €35.4838 for meals. These are the amounts of October to December 2026; they are adjusted at the start of every quarter. For 2027, look at minimumlonen.be.',
  'allowances.kit.note':
    'Agreement of 12 June 2014, made generally binding by the royal decree of 10 April 2015. The amounts for board and lodging come from the federal labour service’s wage database, as changed on 8 October 2026. The sector’s tool lists were not read. Read on 23 December 2026.',
  'payRecords.hoursLink': 'Hours with a supplement',
  'payRecords.toolsLink': 'Own tools',
  'payRecords.hoursTitle': 'Hours with a sector supplement',
  'payRecords.hoursIntro':
    'Record how long a worker did work for which the construction agreement (joint committee 124) sets a supplement. The month downloads as a file for the payroll office.',
  'payRecords.off': 'Your company does not record this. An administrator can switch it on.',
  'payRecords.kind': 'Kind of work',
  'payRecords.kindChoose': 'Choose the kind of work',
  'payRecords.kindHint': 'Your company decides whether the work fits the description.',
  'payRecords.kindWhole': '{work}: {percent} ({article}).',
  'payRecords.case': 'Which case',
  'payRecords.caseHint': 'In the order of the description above.',
  'payRecords.time': 'Time on that work',
  'payRecords.timeHint': 'In hours, such as 1:30 or 1.5. Only the time that work really took.',
  'payRecords.badTime': 'Enter the time in hours, such as 1:30 or 1.5, at most 24.',
  'payRecords.future': 'Choose today or an earlier day: only time really worked counts.',
  'payRecords.crew': 'Same for others of the crew ({count} chosen)',
  'payRecords.crewHint': 'Tick only who did the same work for the same time.',
  'payRecords.crewTaken': 'Not recorded for {names}: they already have an entry for that day.',
  'payRecords.kindTaken':
    'This worker already has a time for that work on that day. Remove it first to correct it.',
  'payRecords.value': '{time} hours, {percent}: {work}',
  'payRecords.hoursEmpty': 'Nothing recorded for this month.',
  'payRecords.note.same-article':
    'Two kinds of work from the same article. For the same time, only one supplement counts (art. 4).',
  'payRecords.note.over-half':
    'Together more than 50%. For the same time, supplements for special work stop at 50% of the normal wage (art. 4).',
  'payRecords.note.longer-than-approved':
    'Longer than the approved time that started on this day. Check both.',
  'payRecords.note.none-approved':
    'No approved time started on this day. Approve the week first, or check the day.',
  'payRecords.hoursSource':
    'Agreement of 12 June 2014 (no. 123049/CO/124), read on 23 December 2026. Flie calculates no pay and does not compare these hours with the approved time. Not validated by a specialist: ask your social secretariat.',
  'payRecords.toolsTitle': 'Own tools',
  'payRecords.toolsIntro':
    'Record which workers own every tool on the sector’s list for their trade. The payroll office needs it for the allowance for wear, due on 15 April and 15 October.',
  'payRecords.toolsAdd': 'Record a worker’s tools',
  'payRecords.trade': 'Trade of the list',
  'payRecords.trade.marble-stone': 'Marble worker or stonemason',
  'payRecords.trade.joinery': 'Joiner, carpenter or stair maker in a joinery',
  'payRecords.trade.plumbing': 'Plumber or zinc worker',
  'payRecords.trade.plastering': 'Plasterer',
  'payRecords.trade.structural-carpentry':
    'Carpenter or formworker of a structural company, on site',
  'payRecords.trade.bricklaying': 'Bricklayer, on site',
  'payRecords.trade.white-stone': 'White-stone sawyer or cutter, or sculptor',
  'payRecords.trade.floor-tiling': 'Floor layer',
  'payRecords.trade.none': 'No longer owns every tool',
  'payRecords.trade.hint':
    'The agreement sets {amount} per hour really worked (art. 3, A, {item}). Only for a worker who owns every tool on the list; one missing now and then does not matter.',
  'payRecords.trade.noneHint': 'From this date the allowance for wear stops.',
  'payRecords.toolsNoneToday': 'Nothing recorded for today',
  'payRecords.toolsEmpty': 'No own tools recorded yet.',
  'payRecords.toolsDateTaken':
    'This worker already has a line from that date. Remove it first to correct it.',
  'payRecords.toolsSource':
    'Agreement of 12 June 2014 (no. 123026/CO/124), art. 3, binding by the royal decree of 10 April 2015. The sector’s tool lists date from 1963; Flie does not hold them. Not validated by a specialist.',
  'choices.payRecords.title': 'Payroll office: extra records per worker',
  'choices.payRecords.question': 'What do you want to record per manual worker?',
  'choices.payRecords.special': 'Hours of special, unhealthy or heavy work',
  'choices.payRecords.shifts': 'Hours in shifts, at night or with the tide',
  'choices.payRecords.tools': 'Whether the worker uses their own tools',
  'choices.payRecords.what':
    'Per worker: the day, the kind of work and the time, or the trade whose tools they own and from when. No wage and no amount. Only administrators record and see it, under Payroll export. It is in the worker’s data export; the hours are deleted with the approved time of that week. If you switch one off later, what is there is hidden, not deleted.',
  'choices.payRecords.law':
    'The construction agreements set supplements for this work and an allowance for own tools (nos. 123049 and 123026/CO/124). The payroll office needs the facts, whether or not you record them in Flie. Not validated by a specialist.',
  'privacyPapers.title': 'Privacy papers',
  'privacyPapers.linkHint':
    'Drafts of your processing record and privacy notices, from your settings',
  'privacyPapers.intro':
    'Flie drafts your processing record and privacy notices for workers, customers and others from what this installation keeps. You complete, check and approve them, and hand them out yourself.',
  'privacyPapers.changed': 'Settings changed since your draft',
  'privacyPapers.change': '{name}: from {before} to {after}',
  'privacyPapers.changeOther': 'Another setting',
  'privacyPapers.yes': 'yes',
  'privacyPapers.no': 'no',
  'privacyPapers.unset': 'not set',
  'privacyPapers.drafted': 'Last draft kept on {date} by {name}.',
  'privacyPapers.answers': 'What only your company knows',
  'privacyPapers.answersHint':
    'What you leave empty stays a marked blank in the papers. Your text appears as you type it, in every language.',
  'privacyPapers.contact': 'Address and contact person for privacy questions',
  'privacyPapers.officer': 'Data protection officer, or that you have none',
  'privacyPapers.transfers': 'Transfers outside the European Economic Area, with the safeguards',
  'privacyPapers.duty': 'Whether workers must give their data, and what happens if they do not',
  'privacyPapers.customerDuty':
    'Whether customers must give their data, and what happens if they do not',
  'privacyPapers.measures': 'Your own security measures',
  'privacyPapers.recipients': 'Who else receives the data',
  'privacyPapers.recipientsHint':
    'For example your payroll office, your accountant or whoever looks after your computers. They appear in the papers about the people whose data they get.',
  'privacyPapers.recipient': 'Recipient {number}',
  'privacyPapers.recipientName': 'Name',
  'privacyPapers.recipientPurpose': 'What for',
  'privacyPapers.recipientAbout': 'Whose data',
  'privacyPapers.about.workers': 'Workers',
  'privacyPapers.about.customers': 'Customers',
  'privacyPapers.about.both': 'Workers and customers',
  'privacyPapers.recipientRole': 'How it uses the data',
  'privacyPapers.role.unknown': 'Not known yet',
  'privacyPapers.role.processor': 'Only on your company’s behalf (a processor)',
  'privacyPapers.role.own': 'For its own purposes',
  'privacyPapers.agreementOn': 'Day of the agreement about the data',
  'privacyPapers.agreementHint':
    'A processor needs a written agreement about the data (GDPR, art. 28(3) and (9)). Leave empty if you have none yet.',
  'privacyPapers.remove': 'Remove',
  'privacyPapers.removeRecipient': 'Remove recipient {number}',
  'privacyPapers.addRecipient': 'Add a recipient',
  'privacyPapers.recipientIncomplete':
    'Give each recipient a name and what it receives the data for, or remove it. Nothing was saved.',
  'privacyPapers.bases': 'Legal basis per kind of record',
  'privacyPapers.basesHint': 'Ask your adviser. Flie suggests none.',
  'privacyPapers.save': 'Save answers',
  'privacyPapers.saved': 'Your answers are saved.',
  'privacyPapers.draft': 'Draft',
  'privacyPapers.paper': 'Paper',
  'privacyPapers.paper.record': 'Processing record',
  'privacyPapers.paper.workers': 'Notice for your own workers',
  'privacyPapers.paper.others': 'Notice for people whose data came from others',
  'privacyPapers.paper.customers': 'Notice for your customers',
  'privacyPapers.language': 'Language of the paper',
  'privacyPapers.language.nl': 'Dutch',
  'privacyPapers.language.fr': 'French',
  'privacyPapers.language.en': 'English',
  'privacyPapers.print': 'Print',
  'privacyPapers.download': 'Download to edit',
  'privacyPapers.keep': 'Keep as our draft',
  'privacyPapers.keepHint':
    'Flie then tells you when a setting changes. It keeps your answers and the settings, not the paper itself.',
  'privacyPapers.kept': 'Kept as your draft. Flie tells you here when a setting changes.',
  'privacyPapers.stale':
    'Someone else saved in the meantime. Copy your text, reload the page and try again.',
  'privacyPapers.settingsChanged':
    'A setting changed while this page was open. Save your answers, reload the page and check the draft.',
  'privacyPapers.periods': 'Record retention',
  'privacyPapers.source':
    'Follows arts. 13, 14, 28 and 30 of the GDPR. The papers cover only what Flie keeps, not your other files or tools. Flie does not say whether your company complies. Not validated by a specialist.',
  'privacyLog.title': 'Privacy requests and incidents',
  'privacyLog.intro':
    'Note who asked about their data and what went wrong with data. Flie shows the last day to answer and the 72-hour moment. It informs nobody.',
  'privacyLog.off': 'Your company does not keep this log. An administrator can switch it on.',
  'privacyLog.add': 'Add a line',
  'privacyLog.edit': 'Change the line',
  'privacyLog.kind': 'What happened?',
  'privacyLog.kindRequest': 'Someone asked about their data',
  'privacyLog.kindIncident': 'Data was lost, leaked or seen by the wrong person',
  'privacyLog.received': 'Request received on',
  'privacyLog.type': 'What the person asks',
  'privacyLog.type.access': 'See the data',
  'privacyLog.type.rectification': 'Correct the data',
  'privacyLog.type.erasure': 'Erase the data',
  'privacyLog.type.restriction': 'Restrict the use',
  'privacyLog.type.portability': 'Transfer the data',
  'privacyLog.type.objection': 'Object to the use',
  'privacyLog.type.other': 'Something else',
  'privacyLog.worker': 'Worker in Flie',
  'privacyLog.workerNone': 'Nobody from the list',
  'privacyLog.who': 'Who asked',
  'privacyLog.whoUnknown': 'no name noted',
  'privacyLog.extended': 'We told the person, with the reason, that we need two more months',
  'privacyLog.noticed': 'When your company noticed',
  'privacyLog.authority': 'Data Protection Authority',
  'privacyLog.authority.open': 'Not decided yet',
  'privacyLog.authority.notified': 'We informed the authority',
  'privacyLog.authority.not-needed': 'Not informed: we see no likely risk',
  'privacyLog.authorityAt': 'Authority informed at',
  'privacyLog.peopleTold': 'People concerned told on, if you told them',
  'privacyLog.noteRequest': 'What you decided',
  'privacyLog.noteIncident': 'What happened, the consequences and what you did',
  'privacyLog.noteHint': 'Do not copy the data itself here.',
  'privacyLog.closed': 'Finished on',
  'privacyLog.save': 'Save',
  'privacyLog.cancel': 'Cancel',
  'privacyLog.list': 'Log',
  'privacyLog.editShort': 'Change',
  'privacyLog.editOne': 'Change: {line}',
  'privacyLog.remove': 'Remove',
  'privacyLog.removeOne': 'Remove: {line}',
  'privacyLog.empty': 'Nothing noted yet.',
  'privacyLog.requestLine': '{type}: {who}, {date}',
  'privacyLog.incidentLine': 'Data incident, noticed {at}',
  'privacyLog.answerBy': 'Answer by {date}',
  'privacyLog.answerLate': 'The answer was due on {date}',
  'privacyLog.notifyBy': 'If the authority must know: by {at}',
  'privacyLog.notifyLate':
    'The 72 hours ended at {at}. A later notification states the reason for the delay.',
  'privacyLog.notifiedAt': 'Authority informed at {at}',
  'privacyLog.closedOn': 'Finished on {date}',
  'privacyLog.kept':
    'Finished lines are deleted {years} years after they were finished; open ones stay.',
  'privacyLog.saved': 'Saved.',
  'privacyLog.removed': 'Removed.',
  'privacyLog.stale': 'Someone else changed this line in the meantime. Check it and try again.',
  'privacyLog.beforeStart': 'That moment is before the request or incident itself.',
  'privacyLog.required':
    'Write why the authority was not informed, and decide on that before you finish the line.',
  'privacyLog.future': 'Enter a date and time that have passed.',
  'privacyLog.source':
    'Follows GDPR art. 12(3): answer within one month, two more when needed if you say so within the first; and art. 33: inform the authority within 72 hours, unless a risk is unlikely. Not validated by a specialist.',
  'choices.privacyLog.title': 'Log of privacy requests and incidents',
  'choices.privacyLog.question': 'Do you want to keep this log in Flie?',
  'choices.privacyLog.on': 'Yes, keep the log',
  'choices.privacyLog.years': 'Years to keep a finished line',
  'choices.privacyLog.yearsHint': 'From 1 to 30. Five is our suggestion; the law gives no number.',
  'choices.privacyLog.what':
    'Who asked something about their data, when, and what you decided; what happened in a data incident and who was told. Only administrators see it. Switching it off hides the log and deletes nothing.',
  'choices.privacyLog.law':
    'The GDPR asks an answer within one month (art. 12) and that you document every incident (art. 33). You may also do that elsewhere.',
  'inventory.title': 'Obligations and what Flie covers',
  'inventory.hint':
    'The obligations a Belgian construction company can meet, with what Flie does about each. What is not covered stays your own job.',
  'inventory.never':
    'This is not a statement of compliance and not legal advice. The list is not complete, no specialist has validated it, and it does not say which obligations apply to your company. “Unknown” means the project has not recorded it, not that there is no rule.',
  'inventory.version': 'Version {number}, {date}',
  'inventory.filter': 'Filter the list',
  'inventory.search': 'Search',
  'inventory.coverage': 'What Flie does',
  'inventory.region': 'Where it applies',
  'inventory.all': 'All',
  'inventory.allRegions': 'Everywhere',
  'inventory.count': '{count} of {total} obligations',
  'inventory.none': 'No obligation matches these filters.',
  'inventory.unknown': 'Unknown',
  'inventory.coverage.not-covered': 'Not covered',
  'inventory.coverage.by-hand': 'Recorded by hand',
  'inventory.coverage.advice': 'Advice',
  'inventory.coverage.simulation': 'Connection in simulation',
  'inventory.coverage.qualified': 'Qualified connection',
  'inventory.region.federal': 'All of Belgium',
  'inventory.region.flanders': 'Flanders',
  'inventory.region.brussels': 'Brussels',
  'inventory.region.wallonia': 'Wallonia',
  'inventory.region.municipal': 'Per municipality',
  'inventory.actor.principal': 'Principal',
  'inventory.actor.contractor': 'Contractor',
  'inventory.actor.subcontractor': 'Subcontractor',
  'inventory.actor.employer': 'Employer',
  'inventory.actor.worker': 'Worker',
  'inventory.instrument': 'Law and article',
  'inventory.from': 'In force from',
  'inventory.until': 'Until',
  'inventory.noEnd': 'No end recorded',
  'inventory.actors': 'Who must act',
  'inventory.trigger': 'When it applies',
  'inventory.deadline': 'Deadline',
  'inventory.evidence': 'What shows it was done',
  'inventory.service': 'Official service or information',
  'inventory.note': 'Note',
  'inventory.owner': 'Project ticket and decision',
  'inventory.back': 'Back to Obligations',
  // Payments to counterparties recorded by hand (BC3, ADR 0053 amendment).
  'withholding.payments': 'Payments you recorded, with the check behind each',
  // Invoices received from suppliers (BC38, ADR 0080).
  'withholding.supplierInvoices': 'Invoices you received from suppliers',
  'supplierInvoices.title': 'Supplier invoices',
  'supplierInvoices.hint':
    'Record an invoice or credit note you received, link it to a project and start its payment from here.',
  'supplierInvoices.never':
    'Flie keeps the main facts only. Keep the invoice itself in your accounting. Flie does not book or pay it, and does not say it is valid.',
  'supplierInvoices.addTitle': 'Record an invoice',
  'supplierInvoices.file': 'Invoice file (optional)',
  'supplierInvoices.fileHint':
    'The XML file of a structured invoice, as you receive it over Peppol. It is read on this device and not sent. Without a file, fill in the fields.',
  'supplierInvoices.addressedTo':
    'Addressed to: {name}, {number}. Check that this is your company.',
  'supplierInvoices.missing':
    'Not found in the file: {list}. An invoice must state these (royal decree no. 1, art. 5, § 1). Consider asking the supplier for a corrected one.',
  'supplierInvoices.missing.number': 'number',
  'supplierInvoices.missing.date': 'date',
  'supplierInvoices.missing.supplier': 'supplier’s name and address',
  'supplierInvoices.missing.supplier-vat-number': 'supplier’s VAT number',
  'supplierInvoices.missing.customer': 'your name and address',
  'supplierInvoices.missing.customer-vat-number': 'your VAT number',
  'supplierInvoices.missing.description': 'description of what was delivered',
  'supplierInvoices.missing.amounts': 'amounts without VAT and of the VAT',
  'supplierInvoices.missing.earlier-invoice': 'the invoice this credit note corrects',
  'supplierInvoices.totalsDiffer':
    'The amounts in the file do not add up to its total. Compare them with the invoice.',
  'supplierInvoices.payable':
    'The file asks {amount}, which is not its total. An advance may have been deducted.',
  'supplierInvoices.kind': 'Document',
  'supplierInvoices.kind.invoice': 'Invoice',
  'supplierInvoices.kind.credit-note': 'Credit note',
  'supplierInvoices.supplier': 'Supplier',
  'supplierInvoices.companyNumber': 'Belgian company number',
  'supplierInvoices.number': 'Number',
  'supplierInvoices.issuedOn': 'Date',
  'supplierInvoices.dueOn': 'Due date (optional)',
  'supplierInvoices.net': 'Amount without VAT (€)',
  'supplierInvoices.vat': 'VAT on it (€)',
  'supplierInvoices.project': 'Project',
  'supplierInvoices.projectOf': 'Project of {number}',
  'supplierInvoices.noProject': 'No project yet',
  'supplierInvoices.save': 'Save',
  'supplierInvoices.saved': '{number} saved.',
  'supplierInvoices.alreadyRecorded':
    'This document is already recorded: same supplier, number and date.',
  'listSearch.label': 'Search this list',
  'listSearch.found': '{shown} of {total} match.',
  'customerPayments.searchHint': 'By number, customer, VAT number, reference, project or amount.',
  'purchases.searchHint': 'By supplier, site, reference, item or invoice number.',
  'tools.searchHint': 'By name, number, kind, hire company or place.',
  'workers.searchHint': 'By name or employer.',
  'sites.searchHint': 'By name, address or project.',
  'invoices.searchHint': 'By number, customer, project or amount.',
  'invoices.truncated':
    'At most 1,000 documents are shown here: the drafts, then the newest. The registers hold every issued one.',
  'supplierInvoices.searchHint': 'By supplier, company number, document number, project or amount.',
  'quotes.searchHint': 'By project, title, version state or amount.',
  'supplierInvoices.listTitle': 'Recorded',
  'supplierInvoices.none': 'Nothing recorded yet.',
  'supplierInvoices.truncated': 'Only the 1,000 latest are shown.',
  'supplierInvoices.due': 'due {day}',
  'supplierInvoices.amounts': '{net} without VAT, {vat} VAT',
  'supplierInvoices.keptUntil': 'kept until the end of {year}',
  'supplierInvoices.notKnown': 'Not in a project’s chain and never checked.',
  'supplierInvoices.pay': 'Before you pay',
  'supplierInvoices.payNamed': 'Before you pay {number}',
  'supplierInvoices.remove': 'Remove',
  'supplierInvoices.removeNamed': 'Remove {number}',
  'supplierInvoices.confirm': 'Remove {number}? This cannot be undone.',
  'supplierInvoices.removed': '{number} removed.',
  'supplierInvoices.linked': 'Project of {number} saved.',
  'supplierInvoices.problem.not-xml':
    'This is not an XML file Flie can read. A PDF cannot be read: fill in the fields.',
  'supplierInvoices.problem.not-an-invoice':
    'This XML file is not an invoice or credit note in the format used on Peppol (UBL).',
  'supplierInvoices.problem.not-euro': 'Only documents in euro can be recorded.',
  'supplierInvoices.problem.too-large': 'This file is too large to read (25 MB at most).',
  'payments.title': 'Payments to companies',
  'payments.hint':
    'Record what your company paid a company, by hand. Each payment keeps the withholding check that counted on that day: the latest one made on or before it.',
  'payments.never':
    'Flie makes and blocks no payment and never says one is cleared. The amounts withheld are the ones you enter or confirm. A payment to a self-employed person is personal data: record only what your company needs.',
  'payments.forInvoice': '{amount} for invoice {number}',
  'payments.notLinked': '{amount} is not linked to an invoice yet',
  'payments.link': 'Link to an invoice',
  'payments.linkNamed': 'Link the payment of {day} to an invoice',
  'payments.linkTo': 'Supplier invoice',
  'payments.record': 'Record a payment',
  'payments.recordFor': 'Payments to {name}',
  'payments.correctTitle': 'Correct a payment',
  'payments.company': 'Company you paid',
  'payments.amount': 'Amount paid (€)',
  'payments.amountHint':
    'What this company received, without any amount you withheld. For example 1250.50.',
  'payments.zeroHint': 'Enter 0 if this payment was not made.',
  'payments.invoice': 'Invoice reference (optional)',
  'payments.withheldTitle': 'Amounts you withheld (€, optional)',
  'payments.withheldHint':
    'What you withheld from this payment and paid to the authority instead. Leave all three empty if you do not want to record it; enter 0 if you withheld nothing.',
  'payments.withheldPart': '{name}: {amount}',
  'payments.withheldShown': 'Withheld: {parts}',
  'payments.withheldNone': 'Nothing withheld',
  'payments.save': 'Save the payment',
  'payments.cancel': 'Cancel the correction',
  'payments.saved': 'Payment saved.',
  'payments.badAmount': 'Enter an amount above 0.',
  'payments.future': 'A payment day cannot be in the future.',
  'payments.changed': 'This payment was changed meanwhile. The list shows what is stored now.',
  'payments.listTitle': 'Payments to {name}',
  'payments.none': 'No payments recorded for this company.',
  'payments.notMade': 'Not made (corrected)',
  'payments.invoiceShown': 'Invoice: {reference}',
  'payments.attention': 'Check this',
  'payments.check.none': 'No withholding check was recorded on or before this day.',
  'payments.check.stale':
    'The latest check was older than your company’s stale period on this day.',
  'payments.check.other-day': 'The latest check was from an earlier day.',
  'payments.check.obligation': 'The latest check reported an obligation to withhold.',
  'payments.check.unavailable': 'At the latest check the service gave no answer.',
  'payments.check.same-day':
    'A check on this day reported no obligation to withhold. This is what was recorded, not a clearance.',
  'payments.recordedBy': 'Recorded by {name}, {when}.',
  'payments.keptUntil': 'Kept until {day}.',
  'payments.earlier': 'Earlier entry: {day}, {amount}, invoice {reference}, by {name}.',
  'payments.correct': 'Correct',
  'payments.correctNamed': 'Correct the payment of {day}, {amount}',
  'payments.truncated':
    'Only the 2,000 latest entries are shown, and the download holds only those.',
  'payments.download': 'Download these payments (CSV)',
  'payments.deleteTitle': 'Delete these payments early',
  'payments.deleteHint':
    'Flie deletes payments by itself after {years} years. If a self-employed person asks for erasure, you can delete all their payments now. First check with your accountant or adviser whether your company must keep them: Flie does not know. Withholding checks and files already downloaded stay.',
  'payments.delete': 'Delete all payments to this company',
  'payments.confirmDelete':
    'Delete all {count} payments to {name}? This cannot be undone, and the link between each payment and its check is lost.',
  'payments.deleted': '{count} payments deleted.',
  'choices.payments.title': 'Payments to companies: how long they are kept',
  'choices.payments.question':
    'How many years does your company keep the payments it records by hand under Withholding checks?',
  'choices.payments.law':
    'Flie has not established a legal period for this record. Bookkeeping documents are kept 7 years, but a payment recorded here does not replace them. A payment to a self-employed person is personal data: keep it no longer than your company needs.',
  'choices.payments.years': 'Keep each payment (years)',
  'choices.payments.rule':
    'Each payment is kept until 31 December, {years} years after the year it was made, and deleted by the nightly cleanup after that. The withholding check behind a payment is kept at least as long.',
  'choices.payments.deletesNone':
    'With {years} years, the next nightly cleanup deletes no payments.',
  'choices.payments.deletes':
    'With {years} years, the nightly cleanup deletes payments made before 1 January {year}: {count} now, at most 50 a night. Saving deletes nothing by itself.',
  'choices.payments.link': 'Open the payments',
  'signIn.microsoftHint':
    "A work or school Microsoft account may need your organisation's approval. If it is refused, use Google or a code by email.",
  'invoiceExport.title': 'Invoices for a period',
  'invoiceExport.intro':
    'For an inspector’s request (VAT Code art. 60: “on every request and without undue delay”). The zip holds every approved expense receipt paid in the period, each file exactly as stored, and index.csv: date paid, who paid, category, amount, project and site, receipt id, file name, the SHA-256 recorded when the file was sent, the one computed now and whether they match. It is built on this device.',
  'invoiceExport.back': 'Back to company choices',
  'invoiceExport.archiveTitle': 'The invoice archive',
  'invoiceExport.archiveOn':
    'Flie is your company’s invoice archive: approved receipts are kept until 31 December of the seventh year after the later of the year they were paid and the year they were sent in, because the VAT Code counts from the invoice’s date, which Flie does not record.',
  'invoiceExport.archiveOff':
    'Flie is not your company’s invoice archive: approved receipts are kept as long as Record retention says, and the company keeps its archive elsewhere.',
  'invoiceExport.archiveNote':
    'The export holds what Flie has, either way. Expense receipts are the only invoice files Flie stores; keep paper originals as well.',
  'invoiceExport.periodTitle': 'Period',
  'invoiceExport.from': 'Paid from',
  'invoiceExport.to': 'Paid until',
  'invoiceExport.periodHint':
    'At most 366 days in one export. Each export is recorded in the audit trail with its period and count.',
  'invoiceExport.build': 'Build the export',
  'invoiceExport.working': 'Checking file {done} of {total}…',
  'invoiceExport.empty': 'No approved receipts were paid in this period.',
  'invoiceExport.tooLarge':
    'The files of this period take {size} MB, more than this device builds at once ({max} MB). Choose a shorter period.',
  'invoiceExport.done': 'Downloaded {name}. Invoices listed: {count}; files in the zip: {files}.',
  'invoiceExport.allMatch': 'Every file matches the SHA-256 recorded when it was sent.',
  'invoiceExport.problemsTitle': 'Invoices that could not be confirmed: {count}',
  'invoiceExport.problemsIntro':
    'They are in index.csv with match “no” and the reason. Keep this list with the export and tell the inspector.',
  'invoiceExport.problem.hash-mismatch':
    'the file differs from the one sent: its SHA-256 does not match',
  'invoiceExport.problem.file-missing': 'the file is missing from storage',
  'invoiceExport.problem.no-file-kept': 'no file is kept for this receipt',
  'invoiceExport.listTitle': 'The invoices in this export, as in index.csv',
  'invoiceExport.paidOn': 'Paid on',
  'invoiceExport.paidBy': 'Paid by',
  'invoiceExport.amount': 'Amount',
  'invoiceExport.supplier': 'Supplier',
  'invoiceExport.invoiceNumber': 'Invoice number',
  'invoiceExport.problem.no-hash-recorded': 'no SHA-256 was recorded when it was sent',
  'invoiceExport.offline': 'The export stopped: no connection. Try again when you are online.',
  'invoiceExport.failed': 'The export stopped before it was complete. Try again.',
  // The site diary (BC7, ADR 0051).
  // An inspection dossier per site and period (BC37, ADR 0110).
  'inspection.earlier': 'Made earlier for this site',
  'inspection.earlierHint':
    'The last 50. Flie does not keep the dossier itself; made again, it shows what is recorded now.',
  'inspection.noneEarlier': 'None made yet.',
  'inspection.again': 'Fill in again',
  'inspection.againFor': 'Fill in again: {what}',
  'inspection.made': 'Made {when}',
  'inspection.madeBy': 'Made {when} by {name}',
  'inspection.people': 'People: {count}',
  'inspection.title': 'Inspection dossier',
  'inspection.intro':
    'What Flie holds about this site for an inspection, with what is not recorded named. You print it and hand it over yourself; Flie sends nothing.',
  'inspection.for': 'Made for',
  'inspection.kind.social': 'Social inspection',
  'inspection.kind.well-being': 'Well-being at work inspection',
  'inspection.scope.social':
    'Holds people, employers, hours, posting papers, insurance, basic safety training and risk assessments. Leaves out the prior notice, the coordinator, toolbox talks and other qualifications.',
  'inspection.scope.well-being':
    'Holds people, employers, safety qualifications, risk assessments, toolbox talks, the prior notice, the coordinator’s company and the company’s prevention plans and external service. Leaves out hours, posting papers and insurance.',
  'inspection.from': 'First day',
  'inspection.to': 'Last day',
  'inspection.make': 'Make the dossier',
  'inspection.audited':
    'At most {days} days. Flie records in the audit who made a dossier, for which kind of inspection and which days.',
  'inspection.print': 'Print or save as PDF',
  'inspection.madeAt': 'Made by {company} with Flie on {when}.',
  'inspection.notComplete':
    'This lists what was recorded in Flie at that moment. It is not an official document and does not say that the file is complete. An inspector may ask for more.',
  'inspection.open': 'Not recorded, or to check',
  'inspection.noneOpen': 'Nothing from this list.',
  'inspection.recorded': 'Recorded',
  'inspection.noneRecorded': 'Nothing recorded for this period.',
  'inspection.state.recorded': 'Recorded',
  'inspection.state.partly': 'Recorded for some of the days only',
  'inspection.state.not-recorded': 'Not recorded',
  'inspection.state.not-read': 'Not read: no longer active in Flie. Check your own files.',
  'inspection.time.not-recorded': 'On the site’s crew, no time recorded',
  'inspection.time.partly': 'A working time that was not stopped',
  'inspection.exempt': 'exemption recorded',
  'inspection.item.declaration': 'Declaration of works',
  'inspection.copyOnSite':
    'Check that a copy is on the site for everyone to read (joint committee 124 agreement of 4 December 2014, art. 4). Flie does not record it.',
  'inspection.item.engagement': 'Employer',
  'inspection.item.posting': 'Whether posted to Belgium',
  'inspection.item.time': 'Working time',
  'inspection.item.risk-assessment': 'Risk assessment',
  'inspection.item.equipment': 'Equipment inspection',
  'inspection.item.toolbox-talk': 'Toolbox talk',
  'inspection.item.notice': 'Prior notice',
  'inspection.item.coordinator': 'Safety coordinator appointed',
  'inspection.time': 'Working time at this site',
  'inspection.timeHint':
    'Internal working time, not Checkinatwork or CIaO. These records do not replace the official registration of presence.',
  'inspection.notStopped': 'not stopped',
  'inspection.col.day': 'Day',
  'inspection.col.person': 'Person',
  'inspection.col.start': 'Start',
  'inspection.col.stop': 'Stop',
  'inspection.col.worked': 'Worked',
  'inspection.outside': 'Not in this dossier',
  'inspection.outsideHint':
    'An inspector may ask for these too. Ask your social secretariat or adviser, or look in your own files.',
  'inspection.outside.attendance': 'Registrations in Checkinatwork or CIaO',
  'inspection.outside.dimona': 'Dimona declarations',
  'inspection.outside.contracts': 'Employment, agency and student contracts',
  'inspection.outside.pay': 'Individual accounts, pay slips and proof of payment',
  'inspection.outside.work-rules': 'Work rules with every schedule',
  'inspection.outside.permits':
    'Residence permits and professional cards, and work permits not listed here',
  'inspection.outside.control-cards': 'Unemployment control cards',
  'inspection.outside.company': 'KBO and RSZ registration, share register and invoices',
  'inspection.outside.equipment': 'Inspection reports of cranes, lifts, forklifts and lifting gear',
  'inspection.outside.health': 'Health assessment forms, which do not belong in Flie',
  'inspection.outside.plan':
    'Safety and health plan, coordination journal and post-intervention file',
  'inspection.outside.accidents': 'Accident sheets and the first-aid register',
  'inspection.error.order': 'The last day cannot be before the first day.',
  'inspection.error.tooLong': 'Choose at most 31 days.',
  'inspection.error.future': 'The last day cannot be after today.',
  'sites.diary': 'Site diary',
  'sites.weatherStop': 'Weather stop',
  'sites.jumpTo': 'On this page',
  'diary.back': 'Back to the site',
  'diary.title': 'Site diary',
  'diary.dayNav': 'Choose the day',
  'diary.previous': 'Day before',
  'diary.next': 'Day after',
  'diary.day': 'Day',
  'diary.entryTitle': 'Weather and note',
  'diary.weather': 'Weather',
  'diary.notRecorded': 'Not recorded',
  'diary.weather.dry': 'Dry',
  'diary.weather.rain': 'Rain',
  'diary.weather.wind': 'Strong wind',
  'diary.weather.frost': 'Frost',
  'diary.weather.snow': 'Snow',
  'diary.weather.heat': 'Heat',
  'diary.note': 'Note for the day',
  'diary.noteHint':
    'What happened on the site: work done, visits, problems. Do not write about anyone’s health.',
  'diary.save': 'Save',
  'diary.saved': 'Saved.',
  'diary.mark': 'Cold or hot day',
  'diary.mark.none': 'Not marked',
  'diary.mark.cold': 'Cold day',
  'diary.mark.hot': 'Hot day',
  'diary.measures': 'Measures taken',
  'diary.measuresHint':
    'You decide whether the day counts as cold or hot. An empty box does not say a measure was required or missing. Articles of the Code of well-being at work; no specialist has checked this list.',
  'diary.noMeasures': 'no measures ticked',
  'diary.measure.cold.heating':
    'Heaters at outdoor workplaces, from 1 November to 31 March (art. V.1-6)',
  'diary.measure.cold.heating-on': 'Heaters switched on (art. V.1-6)',
  'diary.measure.cold.clothing': 'Clothing that protects against the cold (art. V.1-4)',
  'diary.measure.cold.warm-drinks':
    'Warm drinks, free of charge (art. V.1-4; agreement of 10 March 2016 of joint committee 124, art. 32)',
  'diary.measure.cold.less-exposure': 'Shorter exposure or other working methods (art. V.1-4)',
  'diary.measure.hot.cool-drinks':
    'Cool drinks, free of charge (art. V.1-11; agreement of 10 March 2016 of joint committee 124, art. 32)',
  'diary.measure.hot.rest': 'Work alternated with rest periods (art. V.1-11)',
  'diary.measure.hot.sun-shelter': 'Shelter from the sun or adapted work (art. V.1-12)',
  'diary.measure.hot.sun-gear': 'Protective equipment against direct sun (art. V.1-12)',
  'diary.measure.hot.clothing': 'Clothing that protects against the heat (art. V.1-4)',
  'diary.measure.hot.lighter-work': 'Lighter work or adapted hours (art. V.1-4)',
  'diary.noNote': 'No note written.',
  'diary.readOnly': 'A note can be written for today and the six days before, on an active site.',
  'diary.lastChanged': 'Last changed by {name}, {when}.',
  'diary.crewTitle': 'Crew and hours',
  'diary.noTime': 'No time recorded at this site on this day.',
  'diary.total': 'People: {people} · hours worked: {hours}',
  'diary.noEmployer': 'No employer recorded',
  'diary.employerLine': 'people: {people}, hours: {hours}',
  'diary.notCheckedOut': 'work not stopped',
  'diary.assignedWithoutTime': 'Assigned to the site, no time recorded here: {names}.',
  'diary.planned': 'Planned here in the published plan: {people}.',
  'diary.plannedNone': 'Nobody was planned here in the published plan.',
  'diary.plannedWithoutTime': 'Planned here, no time recorded here: {names}.',
  'diary.noMessages': 'No message for the crew of this day.',
  'diary.workTitle': 'Work',
  'diary.workOrdersUnread': 'Work orders could not be read.',
  'diary.noWorkOrders': 'No work order planned for this day.',
  'diary.photosUnread': 'Photos could not be read.',
  'diary.noPhotos': 'No photos taken on this day’s work orders.',
  'diary.photos': 'Photos taken on this day’s work orders: {count}.',
  'diary.snagsUnread': 'Snags could not be read.',
  'diary.noSnags': 'No snag recorded on this day.',
  'diary.snags': 'Snags recorded on this day: {count}.',
  'diary.delivery': 'Delivery from {supplier}: {items}',
  'diary.noDeliveries': 'No deliveries recorded.',
  'diary.deliveriesUnread': 'Deliveries could not be read.',
  'diary.material': 'Material booked on {order}: {items}',
  'diary.noMaterials': 'No material booked on this day.',
  'diary.materialsUnread': 'Material could not be read.',
  'diaryPeriod.link': 'Several days on one page',
  'diaryPeriod.title': 'Site diary of several days',
  'diaryPeriod.from': 'First day',
  'diaryPeriod.to': 'Last day',
  'diaryPeriod.show': 'Show',
  'diaryPeriod.hint': 'At most 31 days, up to and including today.',
  'diaryPeriod.tooLong': 'Choose at most 31 days.',
  'diaryPeriod.order': 'The last day must be the same as or after the first day.',
  'diaryPeriod.future': 'The last day cannot be after today.',
  'diaryPeriod.none': 'Nothing was recorded in this period.',
  'diaryPeriod.empty': 'Nothing recorded on: {days}.',
  'diaryPeriod.partly': 'You see only the days on which you led this site ({count}).',
  'diaryPeriod.company': '{company}: people {people}, hours {hours}',
  'diaryPeriod.notStopped': 'work not stopped: {count}',
  'diaryPeriod.totals': 'Hours per company in this period',
  'diaryPeriod.totalLine': '{company}: {hours}',
  'diaryPeriod.orders': 'Work orders',
  'diaryPeriod.ordersUnread': 'Work orders could not be read.',
  'diaryPeriod.open': 'Open this day',
  'diaryPeriod.print': 'Print this period',
  'diaryPeriod.printHint':
    'People and hours are printed per company, without names. The notes are printed as they were written, so read them first. Photos, snags, deliveries and material are on the page of each day.',
  'diaryPeriod.noTime': 'No time recorded at this site.',
  'diary.print': 'Print this day',
  'diary.printHint':
    'People and hours are printed per company, without names. The note is printed as it was written, so read it first.',
  'diary.printUnsaved': 'Save the note first; only what is saved is printed.',
  'diary.advice':
    'Assembled from what Flie recorded. It is a working aid, not an official site journal, and missing items are shown as not recorded.',
  'diary.error.stale':
    'Someone changed this day’s note in the meantime. Open the day again to see it.',
  'diary.error.window': 'A note can only be written for today and the six days before.',
  // Weather stops (BC6, ADR 0091).
  'weatherStop.title': 'Weather stop',
  'weatherStop.offline':
    'No connection. What you record here is kept on this phone and sent later.',
  'weatherStop.saved': 'Recorded.',
  'weatherStop.rejected': 'A change was not accepted: {reason}',
  'weatherStop.since': 'stopped since {from}',
  'weatherStop.between': 'stopped from {from} to {to}',
  'weatherStop.recordedBy': 'Recorded by {name}',
  'weatherStop.waiting': 'waiting to be sent',
  'weatherStop.withdrawn': 'Recorded by mistake. It counts nowhere.',
  'weatherStop.crewLater':
    'The crew is taken from the plan and the recorded time when this reaches Flie.',
  'weatherStop.kept':
    'The crew was told to stay available, with a sheltered task or protective clothing',
  'weatherStop.resumeTime': 'Work resumed at',
  'weatherStop.resume': 'Resume work',
  'weatherStop.changeResume': 'Change the time',
  'weatherStop.withdraw': 'Recorded by mistake',
  'weatherStop.otherWork': 'Other open work on this site',
  'weatherStop.otherWorkHint': 'A suggestion: something here may be possible under shelter.',
  'weatherStop.new': 'Record a weather stop',
  'weatherStop.time': 'Work stopped at',
  'weatherStop.crew': 'Who was stopped',
  'weatherStop.record': 'Record weather stop',
  'weatherStop.planned': 'planned {times}',
  'weatherStop.notPlanned': 'not planned here',
  'weatherStop.started': 'started {time}',
  'weatherStop.notStarted': 'no start recorded',
  'weatherStop.lost': '{hours} planned hours lost',
  'weatherStop.workedDuring': '{hours} recorded during the stop',
  'weatherStop.noStart': 'no start recorded before the stop, check',
  'weatherStop.noPlan': 'nothing planned during the stop',
  'weatherStop.left':
    'Left before work resumed while told to stay available. Art. 4: the half wage may not be owed; check with payroll.',
  'weatherStop.hoursHint':
    'Hours lost are the planned hours during the stop, less the time recorded in it. Planned breaks are not taken off. Flie shows no amounts and decides nothing about wage.',
  'weatherStop.law.unknown':
    'If your company’s normal activity is on the list of the royal decree of 16 December 1981, a manual worker who had started keeps the day’s wage. Your social secretariat can confirm this; the answer goes under Settings, Company choices.',
  'weatherStop.law.yes':
    'Royal decree of 16 December 1981: a manual worker who had started keeps the day’s wage. The employer may pay half for the hours lost when the construction fund pays the rest.',
  'weatherStop.law.no':
    'Your company answered that its normal activity is not on the list of the royal decree of 16 December 1981. Ask payroll how to pay the hours lost.',
  'weatherStop.error.stale':
    'Someone changed this weather stop in the meantime. Look at it again and repeat your change.',
  'weatherStop.error.window':
    'A weather stop can be recorded or changed for today and the six days before.',
  'weatherStop.error.notAtSite':
    'Someone chosen was not planned, assigned or recorded at this site that day.',
  'weatherStop.error.beforeStop': 'Work resumes after it stopped. Check the time.',
  'weatherStop.error.noCrew': 'Nobody was planned or recorded at this site that day.',
  'weatherStop.kind': 'What happened',
  'weatherStop.kind.stopped': 'The work had started and was stopped',
  'weatherStop.kind.told-not-to-come': 'The crew was told not to come',
  'weatherStop.kind.could-not-start': 'The crew arrived and could not start',
  'weatherStop.day.told-not-to-come': 'told not to come',
  'weatherStop.day.could-not-start': 'arrived, could not start',
  'weatherStop.crewAbsent': 'Who did not work',
  'weatherStop.recordAbsent': 'Record the day',
  'weatherStop.absentWorked': 'time was recorded that day, check',
  'timesheets.weatherDay':
    'Recorded as not worked because of the weather: {days}. There is also time that day, so check it before you approve.',
  'weatherStop.absentHint':
    'A day on which someone was told not to come or could not start is recorded as a whole day, without hours lost. Flie does not decide whether that day is paid or is temporary unemployment, and sends no notice to the RVA.',
  'weatherStop.error.choiceOff':
    'Your company no longer records these days (Settings, Company choices).',
  'weatherMonth.title': 'Hours lost to weather stops',
  'weatherMonth.intro': 'Per worker and month, from the stops recorded on site.',
  'weatherMonth.total': '{hours} hours lost',
  'weatherMonth.none': 'No weather stops recorded in this month.',
  'weatherMonth.note':
    'Hours lost are for days on which work had started and was then stopped. Days on which someone was told not to come or could not start are listed without hours, if your company records them (Settings, Company choices). Flie sends nothing to the RVA or the construction fund.',
  // The facts for the RVA's monthly bad-weather notice (BC6, ADR 0091).
  'weatherYear.title': 'Bad-weather days this service year',
  'weatherYear.intro':
    'Whole days not worked because of the weather, recorded in Flie from {from} to {to}.',
  'weatherYear.count': 'Count the days per worker',
  'weatherYear.days': 'Days recorded: {days}',
  'weatherYear.none':
    'No whole day not worked is recorded for a manual worker of the construction sector.',
  'weatherYear.above':
    'Above 24 days in the six-day week (more than 20 recorded days): Constructiv may reclaim from the employer the allowances for bad-weather days above 24, up to day 60, and also the legal allowance of €2 a day for the first 24 days. For a worker without a valid legitimation card it is that €2 for all bad-weather and economic days. Accepted frost periods do not count.',
  'weatherYear.notCovered':
    'The agreement Flie read runs from 1 October 2025 to 30 September 2027, so these days are not compared with its 24 days.',
  'weatherYear.unsure':
    'The workers’ categories could not be read, so this may include workers outside PC 124.',
  'weatherYear.failed': 'The days could not be read. Try again.',
  'weatherYear.limits':
    'Days recorded in Flie only: Flie does not know which days were temporary unemployment, or were accepted. The 24 days are counted in a six-day week; Flie converts from five days to six. The agreement does not say how to round. Agreement 199120/CO/124 of 5 February 2026, arts. 12, 14 and 15. Not validated by a specialist.',
  'weatherNotice.title': 'For the monthly notice to the RVA',
  'weatherNotice.intro':
    'If your company puts these workers on temporary unemployment for bad weather, the RVA gets one electronic notice per worker and calendar month, about the first day. Flie sends nothing and does not know whether you do. A day someone had started on is never such a day.',
  'weatherNotice.first':
    'First whole day not worked: {first}. Notice that day or by {due} at the latest.',
  'weatherNotice.employer': 'Employer: {employer}',
  'weatherNotice.noEmployer': 'not recorded',
  'weatherNotice.place': 'Would have worked at: {place}',
  'weatherNotice.weather': 'Weather: {weather}',
  'weatherNotice.owed':
    'Catch-up rest to give first, for work on: {days}. The contract can be suspended only after full rest days that are owed have been given (Act of 3 July 1978, art. 51bis).',
  'weatherNotice.number': 'RVA receipt number typed by the office: {number}',
  'weatherNotice.noNumber': 'RVA receipt number: none typed',
  'weatherNotice.numberField': 'RVA receipt number, {name}',
  'weatherNotice.numberHint':
    'The unique number on the receipt of the electronic notice (royal decree of 14 November 2011, art. 2). Flie does not check it. Clear the field and save to remove it.',
  'weatherNotice.saveOne': 'Save the RVA receipt number of {name}',
  'weatherNotice.numbersFailed':
    'RVA receipt numbers can’t be shown or kept now. They are stored encrypted, and this installation may have no key for that.',
  'weatherNotice.missing':
    'Still to add yourself: the employer’s address and enterprise number, the worker’s national number, the kind of work under way and why this weather made it impossible.',
  'weatherNotice.partial':
    'Catch-up rest is worked out from the recorded time of the last six weeks, and not everything could be checked for these days. Check older Sunday and public-holiday work yourself.',
  'weatherNotice.source':
    'Royal decree of 14 November 2011, art. 1bis. If you are sure the work will stop, the working day before is allowed too. The next working day skips Sundays, public holidays and the rest days in your calendar, as RVA leaflet E21 counts for economic reasons; sending on the first day itself is in time either way. No notice is needed for a worker already reported that month for a technical breakdown or economic reasons (Act of 3 July 1978, art. 50). The worker’s own employer makes the notice. Other staff and days with recorded time are left out. Not validated by a specialist.',
  // Invoices to customers (B3, ADR 0068).
  'invoices.title': 'Invoices',
  'invoices.hint':
    'Draft invoices and credit notes for your customers from approved hours, booked material, accepted work orders and quotation lines, and progress on the contract value. Flie prints them and exports a CSV for your accounting; it sends nothing.',
  'invoices.list': 'Invoices and credit notes',
  'invoiceRegister.title': 'Registers of issued documents',
  'invoiceRegister.back': 'Back to the invoices',
  'invoiceRegister.intro':
    'Every credit note or invoice issued in a year, in the order of its number. Drafts are not in it.',
  'invoiceRegister.law':
    'To get VAT back with a credit note, a company keeps a register of correcting documents and shows it when the VAT office asks. Without it you pay the refunded VAT back (royal decree no. 4, art. 4). This list holds only the credit notes made in Flie. The decree lets the minister lay down how the register is kept, so ask your accountant whether this list is enough. An AI reading; no lawyer checked it.',
  'invoiceRegister.which': 'Documents',
  'invoiceRegister.credits': 'Credit notes',
  'invoiceRegister.invoices': 'Invoices',
  'invoiceRegister.year': 'Year',
  'invoiceRegister.show': 'Show',
  'invoiceRegister.none': 'Nothing was issued in {year}.',
  'invoiceRegister.count': '{count} in {year}. Total VAT: {tax}.',
  'invoiceRegister.gaps':
    'Numbers missing from the series: {numbers}. Ask your accountant how to explain this.',
  'invoiceRegister.download': 'Download as a CSV file',
  'invoiceRegister.number': 'Number',
  'invoiceRegister.issued': 'Issued on',
  'invoiceRegister.corrects': 'Corrects',
  'invoiceRegister.customer': 'Customer',
  'invoiceRegister.net': 'Excl. VAT',
  'invoiceRegister.tax': 'VAT',
  'invoiceRegister.gross': 'Incl. VAT',
  'invoiceRegister.of': '{number} of {date}',
  'invoiceRegister.yearWrong': 'Type a year, such as 2026.',
  'priceRevision.title': 'Price revision calculator',
  'priceRevision.hint':
    'Work out a revised price from the formula in your contract. You type the weights and the index values; Flie holds none and saves nothing on this page.',
  'priceRevision.contract': 'From your contract',
  'priceRevision.formula':
    'Revised price = price × (wage weight × S now / S at signing + material weight × I now / I at signing + the part that is not revised)',
  'priceRevision.amount': 'Price to revise, excluding VAT (€)',
  'priceRevision.wageWeight': 'Wage weight (for example 0.4; 0 if wages are not revised)',
  'priceRevision.wageStart': 'Wage index S at signing',
  'priceRevision.wageNow': 'Wage index S at the revision',
  'priceRevision.materialWeight':
    'Material weight (for example 0.4; 0 if materials are not revised)',
  'priceRevision.materialStart': 'Material index I at signing',
  'priceRevision.materialNow': 'Material index I at the revision',
  'priceRevision.invalid':
    'Type a positive number, with at most five decimals, or two for the price.',
  'priceRevision.result': 'Revised price',
  'priceRevision.revised': 'Revised price: {amount}, excluding VAT',
  'priceRevision.more': '{amount} more than the price you typed.',
  'priceRevision.less': '{amount} less than the price you typed.',
  'priceRevision.same': 'The price does not change.',
  'priceRevision.weights': 'The two weights together are more than 1. Check them in your contract.',
  'priceRevision.incomplete': 'Fill in the price, both weights and the index values that count.',
  'priceRevision.line.link': 'Work out a price revision for this invoice',
  'priceRevision.line.title': 'Put it on the draft invoice',
  'priceRevision.line.notDraft': 'This is not a draft invoice any more, so nothing can be added.',
  'priceRevision.line.nothing': 'Once the calculation gives a difference, you can add it here.',
  'priceRevision.line.amount': 'Line to add: {amount}, excluding VAT',
  'priceRevision.line.hint':
    'Adds one line with the difference only. The price itself must already be on this or an earlier invoice. Check the VAT on the invoice afterwards.',
  'priceRevision.line.add': 'Add to the draft',
  'priceRevision.line.text': 'Price revision: {worked}',
  'priceRevision.line.short': 'Price revision under the contract',
  'priceRevision.note.contract':
    'Only your contract says whether the price is revised, with which formula and on which dates. Another formula gives another result. The revised price is rounded once, to the cent; your contract may round differently.',
  'priceRevision.note.public':
    'Public works: the contract documents contain a revision clause based on hourly wages with social charges and on elements such as material prices. It is not mandatory for a contract estimated below €120,000 that also takes less than 120 working days or 180 calendar days (royal decree of 14 January 2013, art. 38/7).',
  'priceRevision.note.private':
    'Private contracts: article 57 of the Act of 30 March 1976 sets its own rules for price revision. Flie has not read that text and does not check them.',
  'priceRevision.note.index':
    'The FPS Economy publishes the indices S and I-2021 on its website. This type of formula comes from its guide on index I-2021, which is guidance, not law. The calculator does not cover the switch from the old index I during a contract.',
  'priceRevision.note.status': 'Not validated by a specialist.',
  'invoices.none': 'No invoices yet.',
  'invoices.new': 'New invoice',
  'invoices.setupFirst':
    'Add your seller details and at least one tax code below before you issue an invoice.',
  'invoices.project': 'Project',
  'invoices.customer': 'Customer',
  'invoices.address': 'Address',
  'invoices.customerVat': 'Customer VAT number (if any)',
  'invoices.term': 'Payment term in days',
  'invoices.create': 'Start the draft',
  'invoices.seller': 'Your details on invoices',
  'invoices.sellerHint':
    'Copied onto each invoice when it is issued; a later change does not alter issued invoices.',
  'invoices.sellerName': 'Company name',
  'invoices.sellerVat': 'Your VAT number',
  'invoices.sellerBank': 'Bank account for payment',
  'invoices.saveSeller': 'Save your details',
  'invoices.taxOn': '{label} ({rate}) on {net}',
  'invoices.taxShifted': '{statement}: {net}',
  'invoices.notSent':
    'Flie does not send invoices and does not say whether one meets the rules for your customer. Check with your accountant how it must reach them.',
  'invoices.invoice': 'Invoice',
  'invoices.creditNote': 'Credit note',
  'invoices.state.draft': 'draft',
  'invoices.draftHeading': '{kind} (draft, no number yet)',
  'invoices.back': 'All invoices',
  'invoices.issue': 'Issue with the next number',
  'invoices.discard': 'Discard draft',
  'invoices.correct': 'Correct with a credit note',
  'invoices.print': 'Print',
  'invoices.csv': 'Download CSV for accounting',
  // premium sheet (BC17)
  'premium.link': 'Renovation premium sheet',
  'premium.back': 'Back to the invoice',
  'premium.title': 'Renovation premium sheet',
  'premium.intro':
    'For a private customer who applies for a regional premium. Mark the lines it concerns and fill in what the region asks of the contractor. Advice only: Flie applies for nothing, signs nothing and works out no premium.',
  'premium.advice': 'What to look at',
  'premium.facts': 'Facts for the premium',
  'premium.site': 'Site where the works were done',
  'premium.openSite': 'Open the site',
  'premium.unrecorded': 'Not recorded',
  'premium.yes': 'Yes',
  'premium.no': 'No',
  'premium.applied': 'When does the customer apply?',
  'premium.applied.from': 'On or after 1 March 2026',
  'premium.applied.before': 'From 1 July 2025 to 28 February 2026',
  'premium.named': 'Is the invoice in the name of the person who applies?',
  'premium.namedHint': 'In Flanders, an adult who lives with that person is fine too.',
  'premium.done': 'Works done on',
  'premium.useOrder': 'Use {date}, from the work order “{title}”',
  'premium.takeOver': 'Take over from the quotation',
  'premium.certificate.hint':
    'Pick a recorded certificate or type a number. Only the number goes on the sheet.',
  'premium.certificate.none':
    'No certificate of the kind “Other” with a number is recorded in the dossier. You can type one.',
  'premium.certificate.until': '{name}, {label}, valid until {date}',
  'premium.takenOver':
    'The product facts come from the quotation. Check them against what was placed, then save the sheet.',
  'premium.kind': 'Premium category',
  'premium.kind.none': 'Not for a premium',
  'premium.kind.roof-insulation': 'Roof or attic floor insulation',
  'premium.kind.asbestos-roof': 'Asbestos removed from the roof',
  'premium.kind.roof-works': 'Other roof works',
  'premium.kind.cavity-wall': 'Cavity wall insulation',
  'premium.kind.wall-outside': 'Outer wall insulated on the outside',
  'premium.kind.wall-inside': 'Outer wall insulated on the inside',
  'premium.kind.wall-works': 'Other outer wall works',
  'premium.kind.windows': 'New windows or glazed doors',
  'premium.kind.glazing': 'New glazing in existing frames',
  'premium.kind.solid-door': 'Solid outer door',
  'premium.kind.joinery-works': 'Railings at low windows',
  'premium.kind.floor-insulation': 'Floor or cellar ceiling insulation',
  'premium.kind.floor-works': 'Other ground floor or foundation works',
  'premium.kind.insulation-preparation': 'Damp, dry rot or insect treatment',
  'premium.kind.electrical': 'Electrical installation',
  'premium.kind.pipes': 'Heating pipes, water pipes or drains',
  'premium.kind.heat-pump': 'Heat pump in a home',
  'premium.kind.heat-pump-boiler': 'Heat pump boiler',
  'premium.kind.adaptation': 'Home adapted for a person aged 65 or over',
  'premium.kind.brussels': 'Works with a code of Brussels annex I',
  'premium.category.roof': 'roof',
  'premium.category.wall': 'outer wall',
  'premium.category.joinery': 'windows and doors',
  'premium.category.floor': 'floor and foundations',
  'premium.category.preparation': 'preparation for insulation',
  'premium.category.services': 'electricity and sanitary',
  'premium.or': 'or',
  'premium.field.placement': 'Where the insulation is',
  'premium.field.material': 'Kind of insulation',
  'premium.field.brand': 'Brand',
  'premium.field.type': 'Type',
  'premium.field.materialCost': 'Cost of the material, excluding VAT (€)',
  'premium.field.placementCost': 'Cost of placing it, excluding VAT (€)',
  'premium.field.area': 'Area placed (m²)',
  'premium.field.thickness': 'Total thickness (cm)',
  'premium.field.rd': 'Rd or R value (m²K/W)',
  'premium.field.lambda': 'Lambda value (W/mK)',
  'premium.field.ug': 'Ug value of the glass (W/m²K)',
  'premium.field.u': 'U value of the door (W/m²K)',
  'premium.field.stsNumber': 'STS 71-1 number',
  'premium.field.certificateNumber': 'Certificate of competence number',
  'premium.field.architectNumber': 'Registration number of the supervising architect',
  'premium.field.replaced': 'Glazing that was replaced',
  'premium.field.ventilation': 'Proof of ventilation',
  'premium.field.photo': 'Dated photo of the glass that shows the building',
  'premium.field.underlayArea': 'Asbestos cement underlay removed (m²)',
  'premium.field.slatesArea': 'Asbestos slates removed (m²)',
  'premium.field.corrugatedArea': 'Corrugated asbestos sheets removed (m²)',
  'premium.field.declarationNumber': 'Number of the 30bis declaration of works',
  'premium.field.declaredOn':
    'Date of the 30bis declaration or of the notice to the federal labour department',
  'premium.field.inspectedOn': 'Date of the electrical inspection attestation',
  'premium.field.pumpType': 'Kind of heat pump',
  'premium.field.thermalPower': 'Thermal power (kW)',
  'premium.field.compressorPower': 'Electrical compressor power (kW)',
  'premium.field.gasPower': 'Installed gas power (kW)',
  'premium.field.energyLabel': 'European product label',
  'premium.field.efficiency': 'Seasonal energy efficiency (%)',
  'premium.field.refrigerant': 'Refrigerant',
  'premium.field.litres': 'Storage tank (litres)',
  'premium.field.annexCode': 'Code in Brussels annex I',
  'premium.placement.pitched': 'Pitched roof',
  'premium.placement.flat': 'Flat roof',
  'premium.placement.attic': 'Attic floor',
  'premium.placement.ground': 'Floor on solid ground',
  'premium.placement.cellar': 'Ceiling of a cellar or ventilated space',
  'premium.material.bio': 'Bio-ecological',
  'premium.material.mineral': 'Mineral wool',
  'premium.material.pir': 'PIR or PUR',
  'premium.material.eps': 'EPS beads',
  'premium.material.other': 'Other insulation',
  'premium.replaced.single': 'Single glazing',
  'premium.replaced.double': 'Double glazing',
  'premium.replaced.both': 'Single and double glazing',
  'premium.ventilation.invoice': 'The invoice names the ventilation',
  'premium.ventilation.certificate': 'An energy certificate made after the works shows it',
  'premium.ventilation.not-asked': 'Not asked: permit works, or no living room, bedroom or study',
  'premium.ventilation.none': 'No proof yet',
  'premium.pumpType.geothermal': 'Geothermal',
  'premium.pumpType.air-water': 'Air to water',
  'premium.pumpType.air-air': 'Air to air',
  'premium.pumpType.hybrid': 'Hybrid air to water',
  'premium.photo.caption': '{order}, added {date}',
  'premium.photo.gone': 'Photo no longer kept',
  'premium.tone.missing': 'Missing',
  'premium.tone.check': 'Check this',
  'premium.tone.info': 'Good to know',
  'premium.particular.customer': 'the customer’s name',
  'premium.particular.site-address': 'the site address',
  'premium.particular.seller-address': 'your address',
  'premium.particular.seller-number': 'your VAT and enterprise number',
  'premium.particular.bank-account': 'your account number',
  'premium.particular.delivery-date': 'the date the works were done',
  'premium.note.no-site':
    'Choose the site where the works were done. Its region decides which rules apply.',
  'premium.note.region-unknown':
    'The region of this site is not recorded, so Flie shows no premium rules. Record it on the site’s page.',
  'premium.note.wallonia':
    'Flie makes no premium sheet for Wallonia. Since 1 October 2026 the region gives loans for new files, not premiums. Did the customer order the works before 14 February 2025, with a dated and signed quotation or other proof of the order? Then an old premium may still be possible: apply by 30 September 2027. Under the scheme without an audit, heat pumps, biomass heating and solar water heaters must be done and invoiced by 31 December 2026. Ask the region.',
  'premium.note.no-lines': 'No invoice line is marked for a premium yet.',
  'premium.note.applied-unknown':
    'The technical rules changed on 1 March 2026. Until you say when the customer applies, the sheet uses the rules from that day.',
  'premium.note.not-named':
    'The invoice is not in the applicant’s name, so the region may not count it.',
  'premium.note.name-unknown':
    'Ask the customer who will apply: the invoice must be in that person’s name.',
  'premium.note.no-works-date': 'The date the works were done is missing.',
  'premium.note.no-site-address': 'The site has no address.',
  'premium.note.brussels-suspended':
    'The Brussels administration’s page said on 23 December 2026 that the RENOLUTION premiums are suspended. Check their status before you promise the customer anything.',
  'premium.note.brussels-attestation':
    'Brussels asks for a separate contractor’s attestation on the administration’s own model. Flie does not have that model, so this sheet does not replace it.',
  'premium.note.brussels-annex':
    'The codes are those of annex I in its version of 1 January 2023. Check that they still apply.',
  'premium.note.brussels-legal-form':
    'The invoice must also show your company’s legal form. Flie cannot see whether your name includes it.',
  'premium.note.subcontractor':
    'The contractor who did the work fills in and signs the region’s form. For subcontracted work, that is the subcontractor.',
  'premium.note.apply-by.flanders':
    'The invoice may be at most two years old when the customer applies: until {date}.',
  'premium.note.pump-apply-by':
    'For heat pumps and heat pump boilers, investors and owner-occupiers in income category 1 or 2 apply by 31 December 2027 at the latest, even if the invoice is less than two years old. Ask the customer which group they are in.',
  'premium.note.apply-by.brussels':
    'If this is the final invoice, the customer applies within 12 months: by {date}.',
  'premium.note.brussels-particulars': 'The invoice must also show: {items}.',
  'premium.note.below-minimum':
    'The marked lines for “{category}” add up to {amount} excluding VAT. A category counts from €1,000, over all the customer’s invoices.',
  'premium.note.other-region':
    '{line}: this category belongs to another region, so the sheet leaves it out.',
  'premium.note.credited': '{line}: this line was credited, so the sheet leaves it out.',
  'premium.note.fields': '{line}: still missing for the premium sheet: {fields}.',
  'premium.note.limit.min':
    '{line}: {field} is below {limit}, the lowest value the region accepts.',
  'premium.note.limit.max':
    '{line}: {field} is above {limit}, the highest value the region accepts.',
  'premium.note.ventilation-missing':
    '{line}: no proof of ventilation. Name the ventilation grilles or system on the invoice, or the customer adds an energy certificate made after the works.',
  'premium.note.inspection-early':
    '{line}: the electrical inspection is dated before the works were done. It must be dated after them and before the application.',
  'premium.note.split':
    '{line}: the costs of material and placing together differ from the line’s amount.',
  'premium.note.photo-gone': '{line}: the chosen photo is no longer kept.',
  'premium.note.adaptation':
    '{line}: whether the Flemish adaptation premium still takes applications is not known. The sheet only names the works.',
  'premium.note.pump-statement':
    '{line}: the rules also ask a statement that the heating runs at 55 °C at most. The region’s form for homes has no such line, so put it on the invoice.',
  'premium.note.pump-only-heating':
    '{line}: for an air-to-water heat pump the rules also ask a statement that it is the building’s only central heating.',
  'premium.note.asbestos-cost':
    '{line}: the rules also ask what the asbestos removal cost. Put that amount on the invoice as its own line.',
  'premium.note.together':
    '{line}: this counts only together with {kinds}, and no such line is marked on this invoice.',
  'premium.save': 'Save sheet',
  'premium.saved': 'Sheet saved.',
  'premium.badNumber': 'Type a number for “{field}”, for example 4.5.',
  'premium.stale':
    'Someone else changed this sheet. The latest version is shown; check it and save again.',
  'premium.print': 'Print this sheet',
  'premium.issue': 'Keep as issued',
  'premium.issueHint':
    'Save first. What you keep as issued stays word for word as it is now, also when the rules change later. Gaps do not stop you; the sheet names them.',
  'premium.issued': 'Kept as issued.',
  'premium.draftHint':
    'This invoice is a draft. You can keep a sheet as issued once the invoice has its number.',
  'premium.statements': 'Sheets kept as issued',
  'premium.statementsHint':
    'These never change. For a correction, change the facts and keep a new one.',
  'premium.statement': 'Issued {date}, rules version {version}',
  'premium.printStatement': 'Print the issued sheet',
  'premium.refused.not-issued': 'Issue the invoice first.',
  'premium.refused.too-many-statements':
    'This invoice already has 20 issued sheets, the most Flie keeps.',
  'premium.doc.title': 'Premium sheet for invoice {number}',
  'premium.doc.general': 'Company, works and invoice',
  'premium.doc.company': 'Company',
  'premium.doc.companyAddress': 'Company address',
  'premium.doc.companyNumber': 'VAT and enterprise number',
  'premium.doc.customer': 'Invoice in the name of',
  'premium.doc.site': 'Address of the works',
  'premium.doc.worksDone': 'Works done on',
  'premium.doc.invoiceNumber': 'Invoice number',
  'premium.doc.invoiceDate': 'Invoice date',
  'premium.doc.net': 'Amount excluding VAT',
  'premium.doc.gross': 'Amount including VAT',
  'premium.doc.kind': 'Category',
  'premium.doc.quantity': 'Quantity on the invoice',
  'premium.doc.missing': 'missing',
  'premium.doc.offForm': '{field} – on the invoice, not on the form',
  'premium.doc.form': 'Region’s form: {title} ({code})',
  'premium.doc.formIntro':
    'The signer reads these declarations on the form itself, in Dutch. Flie ticks and signs none of them. The form was read on 6 December 2026; use the region’s current version.',
  'premium.doc.notes': 'Points to look at',
  'premium.doc.about': 'About this sheet',
  'premium.doc.disclaimer':
    'This is not the region’s form and not an application. It says nothing about whether the customer gets a premium or how much.',
  'premium.doc.rules':
    'Made with Flie’s premium rules, version {version}, read by an AI and not validated by a specialist.',
  'invoices.particulars.title': 'What the invoice must state',
  'invoices.particulars.summary': 'Missing: {missing}. To check yourself: {check}.',
  'invoices.particulars.rest': 'Show the rest of the list',
  'invoices.particulars.missing': 'Missing',
  'invoices.particulars.check': 'Check',
  'invoices.particulars.present': 'Filled in',
  'invoices.particulars.article': 'art. 5, § 1, {number}',
  'invoices.particulars.hint':
    'From royal decree no. 1 on VAT, art. 5, as read by Flie and not checked by a specialist. The list leaves out special cases, such as a seller or customer outside Belgium. You can always issue the invoice, and a complete list does not mean that it is valid. Ask your accountant.',
  'invoices.particular.number-and-date': 'Number and date of issue',
  'invoices.particular.number-on-issue': 'Number and date: Flie fills these in when you issue it',
  'invoices.particular.seller': 'Your name and address',
  'invoices.particular.seller-vat-number': 'Your VAT number',
  'invoices.particular.customer': 'The customer’s name and address',
  'invoices.particular.customer-vat-number': 'The customer’s VAT number, if the customer has one',
  'invoices.particular.other-date':
    'The day of the work or of an advance payment, if it is known and differs from the invoice date: put it in the note',
  'invoices.particular.description': 'What was supplied and how much',
  'invoices.particular.amounts':
    'Unit prices, the amount per VAT rate, the rates and the total VAT',
  'invoices.particular.zero-rate':
    'A line at 0% has no statement that says why no VAT is charged. Add it to the tax code',
  'invoices.particular.zero-rate-wording':
    'The words for the 0% lines: “Btw verlegd” (French “Autoliquidation”) when the customer owes the VAT, “Bijzondere vrijstellingsregeling van belasting” (French “Régime particulier de la franchise de taxe”) for the small-business scheme, or the ground of the exemption',
  'invoices.particular.earlier-documents':
    'The number of the earlier invoice or invoices for the same work',
  'invoices.particular.earlier-documents-unknown':
    'Earlier invoices for the same work, if there are any: Flie finds only earlier progress claims',
  'invoices.particular.other-statements':
    'Statements that other VAT rules ask for, such as for reverse charge on construction work and the 6% rate for renovation',
  'inbox.title': 'From your Peppol provider',
  'inbox.hint':
    'Flie asks your provider when you press the button and keeps no copy. Open an invoice to read it into the form below; nothing is recorded until you save.',
  'inbox.mock': 'This is a test provider with invented invoices.',
  'inbox.look': 'Look for new invoices',
  'inbox.none': 'No new invoices at your provider.',
  'inbox.more': 'These are the first {count}. Record them or set them aside to see the rest.',
  'inbox.from': 'From company {number}',
  'inbox.unknownSender': 'Sender unknown',
  'inbox.open': 'Open',
  'inbox.openNamed': 'Open {reference}',
  'inbox.aside': 'Set aside',
  'inbox.asideNamed': 'Set {reference} aside',
  'inbox.confirm':
    'Set {reference} aside? Flie will not show it again. Your provider keeps it, and the supplier is not told.',
  'inbox.error.unauthorized':
    'Your provider did not accept this installation’s access. Check the settings with whoever manages it.',
  'inbox.error.rate-limited': 'Your provider asks to wait a moment.',
  'inbox.error.unavailable': 'Your provider did not answer. New invoices may be waiting there.',
  'inbox.error.switched-off': 'This installation has no provider any more.',
  'eInvoice.title': 'Structured e-invoice',
  'eInvoice.noVatNumber':
    'This customer has no VAT number on the invoice, so Flie offers no structured file. A business customer’s VAT number goes in the customer’s details before you issue the invoice.',
  'eInvoice.intro':
    'For a business customer in Belgium, the default is a structured invoice sent over the Peppol network. Flie makes the file and does not send it: load it into your own Peppol provider or invoicing tool.',
  'eInvoice.introSend':
    'For a business customer in Belgium, the default is a structured invoice sent over the Peppol network. Flie makes the file and can hand it to your Peppol provider, or you download it and send it yourself.',
  'eInvoice.send.title': 'Send over Peppol',
  'eInvoice.send.mock': 'This is a test provider: nothing leaves this installation.',
  'eInvoice.send.start': 'Send to the customer',
  'eInvoice.send.confirm':
    'Send {number} to {customer}? You cannot take it back; a mistake is corrected with a credit note.',
  'eInvoice.send.yes': 'Yes, send it',
  'eInvoice.send.retry': 'Try again',
  'eInvoice.send.ask': 'Ask what happened',
  'eInvoice.send.file': 'Download what was sent',
  'eInvoice.send.state.unconfirmed':
    'Not confirmed: no answer yet, so it may or may not have been sent.',
  'eInvoice.send.state.sent': 'Your provider took it.',
  'eInvoice.send.state.delivered': 'Delivered to the customer’s provider.',
  'eInvoice.send.state.refused': 'Refused.',
  'eInvoice.send.failure.rejected':
    'The provider or the customer’s side did not accept it. Check the file with your provider.',
  'eInvoice.send.failure.unknown-receiver':
    'The customer was not found on the Peppol network. Send the invoice another way, or ask the customer.',
  'eInvoice.send.failure.unauthorized':
    'Your provider did not accept this installation’s access. Check the settings with whoever manages it.',
  'eInvoice.send.failure.rate-limited': 'Your provider asks to wait a moment.',
  'eInvoice.send.failure.unavailable': 'Your provider did not answer.',
  'eInvoice.send.error.already-sent': 'This invoice was already handed to your provider.',
  'eInvoice.send.error.switched-off': 'This installation has no provider any more.',
  'eInvoice.send.error.other-provider':
    'It was handed to another provider than the one configured now. Look there what happened.',
  'eInvoice.send.error.amounts':
    'The amounts in the file differ from the invoice as issued. Reload the page and try again.',
  'eInvoice.send.error.parties':
    'The company numbers in the file differ from the invoice as issued. Reload the page and try again.',
  'eInvoice.send.error.unread':
    'Flie could not read whether this invoice was sent. Reload the page.',
  'eInvoice.send.error.general':
    'That did not work. Look below the title what was recorded, and try again.',
  'eInvoice.contract': 'Reference of the public contract',
  'eInvoice.contractHint':
    'Taken from the project’s contract terms. It goes into the file as the contract reference; empty leaves it out. Check the contract documents for what else the authority asks for.',
  'eInvoice.contractUnread':
    'Flie could not check whether this project is a public contract, so the file has no contract reference. Reload the page to try again.',
  'eInvoice.reference': 'Reference your customer asked for',
  'eInvoice.referenceHint':
    'The format needs one, such as an order number or the name of the person who ordered. It goes into the file only.',
  'eInvoice.unit': 'What does the unit “{unit}” mean?',
  'eInvoice.choose': 'Choose…',
  'eInvoice.zero': 'Why is there no VAT on “{label}”?',
  'eInvoice.zero.reverse-charge': 'The customer owes the VAT (reverse charge)',
  'eInvoice.zero.exempt': 'Exempt from VAT',
  'eInvoice.needs': 'The file still needs:',
  'eInvoice.needs.seller': 'Your company’s name and address, under Invoices',
  'eInvoice.needs.seller-number':
    'Your Belgian VAT number, with correct check digits, under Invoices',
  'eInvoice.needs.customer': 'The customer’s name and address',
  'eInvoice.needs.customer-number':
    'A Belgian VAT number for the customer, with correct check digits. Flie makes no file for a customer abroad',
  'eInvoice.needs.due-date': 'A payment term, so that there is a due date',
  'eInvoice.needs.lines': 'At least one line, each with a description',
  'eInvoice.needs.buyer-reference': 'The customer’s reference',
  'eInvoice.needs.unit': 'What each unit you typed yourself means',
  'eInvoice.needs.zero-reason': 'The reason for each 0% rate',
  'eInvoice.needs.exempt-statement':
    'The statement that says why the supply is exempt, on the tax code',
  'eInvoice.needs.totals':
    'Amounts that add up the way the format asks. Make this one in your invoicing tool',
  'eInvoice.issuedAlready':
    'An issued invoice no longer changes. If something is missing from the invoice itself, correct it with a credit note and issue a new one, or make the file in your invoicing tool.',
  'eInvoice.afterIssue':
    'Nothing is missing. You can download the file once the invoice has its number.',
  'eInvoice.noIban':
    'Your bank account is not in the file, because it is empty or not a valid IBAN.',
  'eInvoice.download': 'Download the e-invoice file',
  'eInvoice.about': 'About this file',
  'eInvoice.hint':
    'The file follows Peppol BIS Billing 3.0 as read by Flie. Your Peppol provider checks it against all the rules before sending; Flie does not. It states Belgium as the country of both addresses and uses both company numbers as Peppol addresses. The default comes from royal decree no. 1 on VAT, art. 13ter; exceptions exist, so ask your accountant.',
  'invoices.advice.no-due-date':
    'There is no payment term, so no due date is printed. Between businesses it is 30 days from receipt of the invoice when nothing was agreed (Act of 2 August 2002, art. 4).',
  'invoices.advice.long-term':
    'Between businesses you can agree at most 60 days, unless a royal decree allows more in your sector. A longer term does not count (Act of 2 August 2002, art. 4).',
  'invoices.advice.issue-by':
    'Issue the invoice by the 15th of the month after the one in which the work was finished or an advance was paid. If you invoice in stages, it is the month after each period (royal decree no. 1, art. 4).',
  'invoices.advice.register':
    'Enter this credit note in the register of correcting documents. If you cannot produce that register, you pay the refunded VAT back (royal decree no. 4, art. 4). Flie lists its credit notes under “Registers of issued documents”; ask your accountant whether that is enough.',
  'invoices.statement.reverse-charge':
    'Construction work under reverse charge: also put these words on the invoice if the customer did not tell you that they file no periodic VAT return (royal decree no. 1, art. 20, § 3). If they do not contest them in writing within a month, you are not liable if it turns out they need not file one, except in case of collusion.',
  'invoices.statement.renovation':
    'Renovation of a home at 6%: these words on the invoice are a condition of the rate (royal decree no. 20, table A, heading XXXI, § 1, 5°). Also state why the rate applies. Other rules apply to other work at 6%.',
  'invoices.statement.heat-pump':
    'Heat pump at 6% in a home of less than ten years: these words on the invoice are a condition of the rate (royal decree no. 20, art. 1quater/1, § 2, 5°). Also state why the rate applies. For a home nobody has lived in yet, ask your accountant which words to use.',
  'invoices.statement.adapted-home':
    'Home adapted for a person with a disability at 6%: these words on the invoice are a condition of the rate (royal decree no. 20, table A, heading XXXII, § 1, 4°). Also state why the rate applies.',
  'invoices.statement.disability-housing':
    'Residential building for people with a disability at 6%: these words on the invoice are a condition of the rate (royal decree no. 20, table A, heading XXXIII, § 1, 3°). Also state why the rate applies.',
  'invoices.statement.copy':
    'Copy the text to the note on the invoice. When in doubt, ask your accountant.',
  'invoiceVat.title': 'VAT treatment per line',
  'invoiceVat.before':
    'What invoice {number} of {date} to this customer shows is filled in already. Check that it still holds.',
  'invoiceVat.intro':
    'Answer the questions about the customer, the building and the work. Flie suggests a treatment for each line; you confirm it or choose another.',
  'invoiceVat.choose': 'Choose',
  'invoiceVat.customer': 'Who is the customer?',
  'invoiceVat.customer.returns': 'Files periodic VAT returns in Belgium',
  'invoiceVat.customer.end-user': 'Uses, lets or sells the home and files no VAT returns',
  'invoiceVat.customer.other': 'Someone else, for example a company without VAT returns',
  'invoiceVat.customerHelp':
    'A self-employed person who has work done only for their own private home belongs with the second choice, even with a VAT number. So does an owners’ association. A business under the small-business scheme files no periodic returns. A member of a VAT unit that files returns belongs with the first choice. Someone who offers hotel or holiday stays there belongs with the third.',
  'invoiceVat.job': 'What is the work done on?',
  'invoiceVat.job.existing-home': 'An existing home, or a building turned into one',
  'invoiceVat.job.rebuild': 'A home demolished and rebuilt, with the customer’s declaration',
  'invoiceVat.job.rebuild-undeclared': 'A home demolished and rebuilt, without that declaration',
  'invoiceVat.job.new-home': 'A new home',
  'invoiceVat.job.special':
    'A school, boarding school, rest home, shelter, social housing or housing for people with a disability',
  'invoiceVat.job.other': 'Another building, such as an office or a workshop',
  'invoiceVat.special': 'Which building is it?',
  'invoiceVat.special.school': 'A school, university or pupil guidance centre',
  'invoiceVat.special.social': 'A home of a social housing company or a housing fund',
  'invoiceVat.special.adapted': 'A rented home adapted for a person with a disability',
  'invoiceVat.special.disability':
    'A residential building of an institution for people with a disability',
  'invoiceVat.special.public': 'A home that a municipality, province or public welfare centre lets',
  'invoiceVat.special.care':
    'A rest home, assisted living, boarding school, youth home, shelter or psychiatric home',
  'invoiceVat.special.letting':
    'A home of a private owner, let to a social rental agency or a public body',
  'invoiceVat.special.let-care': 'A care building of a private owner, let to the body that runs it',
  'invoiceVat.specialHelp':
    'Each of these has its own conditions. They appear here once you choose.',
  'invoiceVat.specialHelp.school':
    'The building serves mainly for education that is exempt from VAT, whoever pays for the work. A boarding school that depends on a school and is itself exempt as education belongs here too. Ask the customer to confirm in writing what the building is and what it is used for: that protects you (circular 2018/C/6).',
  'invoiceVat.specialHelp.social':
    'A private home for housing under social policy, which the company or fund lets or sells. You invoice a regional housing company, a social housing company it or the government recognises, the Vlaams Woningfonds, or the Walloon or Brussels housing fund. If it only rents the home from a private owner, choose the private owner. Ask it to confirm the use in writing.',
  'invoiceVat.specialHelp.adapted':
    'After the work the home is specially adapted. A social housing company, province, municipality, public welfare centre, intermunicipal body, recognised non-profit, foundation of public utility or cooperative recognised as a social enterprise lets it to a person with a disability who gets support from a recognised fund or agency, and you invoice that body. For someone’s own home, choose an existing or a new home instead.',
  'invoiceVat.specialHelp.disability':
    'You invoice the institution. The tax administration also accepts an owner who lets the building to it; the fixed statement does not fit an owner, so ask your accountant. The institution houses people with a disability in a lasting way, by day or night, and gets support for that from a recognised fund or agency.',
  'invoiceVat.specialHelp.public':
    'You invoice the province, municipality, public welfare centre, intermunicipal body or a mixed holding company with a public majority, and it lets the private home for housing under social policy, not as ordinary letting: for that, choose an existing or a new home. A public welfare centre may also sell it. A home of at least ten years is at 6%. Ask the customer to confirm the use in writing.',
  'invoiceVat.specialHelp.care':
    'You invoice the body that runs the home. A rest home, a recognised group of assisted-living flats, youth home, shelter, psychiatric care home or sheltered housing is recognised by the government; a boarding school depends on a school or university; student rooms of a private owner do not count. If you invoice an owner who lets the building to that body, choose the care building of a private owner. A building of at least ten years is at 6%. If a boarding school is itself exempt as education, choose the school. Ask the customer to confirm the use in writing.',
  'invoiceVat.specialHelp.letting':
    'You invoice the owner or, for smaller work, the main tenant. The owner lets the home, or gives it to manage, to a social rental agency, social housing company, municipality, public welfare centre or another recognised body, which lets it on. The term ends no earlier than 31 December of the fifteenth year after the year in which the lease or the management takes effect (circular 2022/C/73), and is fixed from the start. A home of at least ten years is at 6%. After demolition, form 111/2 can give 6%: then choose demolished and rebuilt.',
  'invoiceVat.specialHelp.let-care':
    'You invoice the owner or, for smaller work, the main tenant. The owner lets the building, or gives it to manage, to the body that runs it: a recognised rest home, group of assisted-living flats, youth home, shelter, psychiatric care home or sheltered housing, or a boarding school of a school or university. The term ends no earlier than 31 December of the fifteenth year after the year in which the lease or the management takes effect (circular 2022/C/73), and is fixed from the start. A building of at least ten years is at 6%. For housing for people with a disability, choose their institution.',
  'invoiceVat.notOccupied': 'Nobody has lived there yet, or the work makes it a new building',
  'invoiceVat.existingHelp':
    'An extension only counts as an existing home if the old part stays larger than half of the total area and the new part cannot be used on its own. Rebuilding behind a front wall that stays is a new home. In a heavy conversion the bearing walls that stay must together be clearly longer than the new ones; otherwise it is a new home.',
  'invoiceVat.rebuildHelp':
    'Check your copy: form 111/1 (own home), 111/2 (social letting) or 111/5 (letting), not 111/3. The customer sent it before the VAT fell due, and the VAT falls due by 31 December of the year in which the home is first occupied. The new home stands on the same parcel. If one of several builders does not qualify, the amount is split. State the facts of the declaration on the invoice. The habitable area is at most 200 m² (not for 111/2). With 111/1 it is the customer’s only home of their own.',
  'invoiceVat.year': 'Year in which the home was first occupied',
  'invoiceVat.yearHelp':
    'Compared with {year}, the year of this invoice. The law names the first invoice for the work; the examples of the tax administration look at each invoice. Ask your accountant if the two differ. If another building becomes a home, take the year in which that building was first in use. For shared parts of an apartment building, the first occupied apartment counts.',
  'invoiceVat.yearHelpQuotation':
    'Compared with {year}, this year. The rate follows the invoice, so in a later year it can differ. If another building becomes a home, take the year in which that building was first in use. For shared parts of an apartment building, the first occupied apartment counts.',
  'invoiceVat.use': 'How is the home used after the work?',
  'invoiceVat.use.private': 'Only or mainly to live in',
  'invoiceVat.use.mixed':
    'Half or more for a business, or with a separate unit for one, such as a shop or office',
  'invoiceVat.workAll': 'What work do the lines cover?',
  'invoiceVat.work': 'Work on this line',
  'invoiceVat.asAbove': 'As chosen above',
  'invoiceVat.work.works': 'Work on the building',
  'invoiceVat.work.private-part': 'Work on the private part only',
  'invoiceVat.work.business-rooms': 'Work on business rooms only',
  'invoiceVat.work.heat-pump': 'Heat pump, supplied and placed',
  'invoiceVat.work.fossil-heating': 'New or replaced heating on gas, oil or coal',
  'invoiceVat.work.outside': 'Garden, fence, parking space, or a pool or sauna (indoors too)',
  'invoiceVat.work.cleaning': 'Ordinary cleaning, such as washing windows',
  'invoiceVat.work.not-works':
    'No work on a building: goods only, kitchen appliances, lamps, an inspection or another service',
  'invoiceVat.workHelp': 'Which work goes where?',
  'invoiceVat.workHelp.fossil':
    'Heating on gas, oil or coal: the boiler with its controls, built-in pump and hot-water tank, the burner, the flue, the fuel pipe, the fuel tank or the stove. Replacing one of those parts, or taking the old boiler away, belongs here too. For a stove on its own in a building with a rate of its own, choose “No work on a building”. Repairs, servicing, radiators and water pipes are work on the building. One price for everything together is at 21%, so split it.',
  'invoiceVat.workHelp.pump':
    'Heat pump: you supply and place it, it does not share its water circuit with a heater that uses anything but electricity, it does more than heat a pool or only cool, and the installer confirms that its energy label meets the rules. In a home of less than ten years, radiators, pipes and repairs are work on the building.',
  'invoiceVat.workHelp.outside':
    'Outside: a terrace against the home, the path from the street to the door, and a veranda or pergola fixed to the home may count as work on the building. Fences, gates, parking spaces and garden work do not. The front, the roof, windows and outside painting are work on the building; a garage at the home may be too. A heat pump or solar panels only for a pool belong with the pool.',
  'invoiceVat.workHelp.mixed':
    'A home with a business: put the private part and the business rooms on lines of their own.',
  'invoiceVat.workHelp.other':
    'Hiring out staff who do building work counts as work on the building.',
  'invoiceVat.suggested': 'Suggested: {treatment}.',
  'invoiceVat.treatment': 'VAT treatment',
  'invoiceVat.treatment.normal': '21%, the normal rate',
  'invoiceVat.treatment.reverse-charge': 'Reverse charge, the customer owes the VAT',
  'invoiceVat.treatment.renovation': '6%, home of at least ten years',
  'invoiceVat.treatment.rebuild': '6%, demolition and rebuilding',
  'invoiceVat.treatment.heat-pump': '6%, heat pump',
  'invoiceVat.treatment.education': '6%, building for education',
  'invoiceVat.treatment.social-housing': '6%, home of a social housing company',
  'invoiceVat.treatment.adapted-home': '6%, rented home adapted for a disability',
  'invoiceVat.treatment.disability-housing': '6%, institution for people with a disability',
  'invoiceVat.treatment.public-housing': '12%, housing of a public body or care home',
  'invoiceVat.treatment.social-letting':
    '12%, private home or care building let under social policy',
  'invoiceVat.reason.missing':
    'Answer the questions above for a suggestion. The normal rate is 21%.',
  'invoiceVat.reason.not-works':
    'The reverse charge and the lower rates for building work do not cover it.',
  'invoiceVat.reason.reverse-charge':
    'Work on a building for a customer who files periodic returns (royal decree no. 1, art. 20).',
  'invoiceVat.reason.fossil-heating':
    'The lower rates leave out new or replaced heating on gas, oil or coal.',
  'invoiceVat.reason.outside':
    'The lower rates leave out gardens, fences, parking spaces, pools and saunas.',
  'invoiceVat.reason.cleaning': 'The lower rates leave out ordinary cleaning.',
  'invoiceVat.reason.business-rooms': 'The lower rates are only for housing.',
  'invoiceVat.reason.rebuild':
    'Demolition and rebuilding with the customer’s declaration (royal decree no. 20, table A, heading XXXVII).',
  'invoiceVat.reason.customer-other': 'The lower rates for a home are only for the end user.',
  'invoiceVat.reason.job-other':
    'The lower rates are only for a private home and for the buildings with a rate of their own.',
  'invoiceVat.reason.new-home':
    'A new home has no lower rate without the declaration for demolition and rebuilding, unless it is one of the buildings with a rate of their own.',
  'invoiceVat.reason.heat-pump-new-home':
    'For a new home this rests on a circular of the tax administration (2026/C/19), under a contract for works and not a sale. It runs to the end of 2030.',
  'invoiceVat.reason.split':
    'Only the private part can have a lower rate. Split the price: one line for the private part, one for the business rooms.',
  'invoiceVat.reason.renovation':
    'Work on a private home first occupied at least ten calendar years ago, for the end user (royal decree no. 20, table A, heading XXXI).',
  'invoiceVat.reason.heat-pump':
    'A heat pump in a home of less than ten years, when the VAT falls due from 2026 to 2030 (royal decree no. 20, art. 1quater/1).',
  'invoiceVat.reason.young-home': 'The home was first occupied less than ten calendar years ago.',
  'invoiceVat.reason.education':
    'Work on a building for education or pupil guidance (royal decree no. 20, table A, heading XL).',
  'invoiceVat.reason.social-housing':
    'Work on a home of a social housing company or housing fund, invoiced to it (royal decree no. 20, table A, heading XXXVI).',
  'invoiceVat.reason.adapted-home':
    'Work on a rented home adapted for a person with a disability, invoiced to the body that lets it (royal decree no. 20, table A, heading XXXII).',
  'invoiceVat.reason.disability-housing':
    'Work on a residential building for people with a disability, invoiced to the institution (royal decree no. 20, table A, heading XXXIII).',
  'invoiceVat.reason.public-housing':
    'Housing under social policy, invoiced to the public body or the care home (royal decree no. 20, table B, heading X).',
  'invoiceVat.reason.social-letting':
    'A private home or care building let under social policy, with the customer’s papers (royal decree no. 20, table B, heading XI).',
  'invoiceVat.reason.school-outside':
    'The tax administration counts the grounds of a school and what is fixed there as part of it, such as a playground, a fence or parking (circular 2018/C/6). A pool or sports hall that someone else runs and the school may only enter does not count.',
  'invoiceVat.reason.split-care':
    'Only the rooms for the residents’ stay can have a lower rate. Split the price: one line for those rooms (choose “Work on the private part only”), one for the reception, administrative offices, meeting rooms or workshop (choose “Work on business rooms only”).',
  'invoiceVat.careUse': 'What are the rooms of the building used for after the work?',
  'invoiceVat.careUse.private':
    'All for the residents’ stay, with its kitchens, dining rooms care rooms and rooms for the care staff',
  'invoiceVat.careUse.mixed':
    'Also for a reception, administrative offices, meeting rooms or a workshop',
  'invoiceVat.reason.split-heating':
    'Only the part to live in can have a lower rate. Split the price: the rest is at 21%. For the rate of the part to live in, answer above that the whole building is for living in and see what Flie suggests. Do not choose “Work on the private part only” for heating: that hides its own rules.',
  'invoiceVat.reason.special-fossil':
    'For a stove on its own, choose “No work on a building”: it is at 21%. The law leaves out heating on gas, oil or coal only for renovation and for demolition and rebuilding, not for this building. The tax administration explains it for those two only (circular 2025/C/47).',
  'invoiceVat.reason.special-unclear':
    'The texts Flie read do not settle this for this building. The normal rate is 21%; ask your accountant whether a lower rate applies.',
  'invoiceVat.noCode.normal': 'You have no active tax code of 21%.',
  'invoiceVat.noCode.reverse-charge': 'You have no active tax code of 0%.',
  'invoiceVat.noCode.reduced': 'You have no active tax code of 6%.',
  'invoiceVat.noCode.twelve': 'You have no active tax code of 12%.',
  'invoiceVat.addCode': 'Add one on the invoices page',
  'invoiceVat.confirmed': '{treatment}, confirmed on {date}',
  'invoiceVat.confirm': 'Confirm for all lines',
  'invoiceVat.notReady': 'Choose a treatment and a tax code for every line first.',
  'invoiceVat.saved': 'VAT treatment confirmed.',
  'invoiceVat.notStored': 'Flie keeps the treatment you confirm, not your answers.',
  'invoiceVat.limits':
    'Rules version {version}, read by an AI and not checked by a lawyer. They are for a Belgian seller who charges VAT, not for the small-business scheme or a seller abroad. When in doubt, ask your accountant. They only cover work in Belgium.',
  'invoiceVat.work.demolition': 'Demolition only, no renovation',
  'invoiceVat.workHelp.appliances':
    'Put kitchen appliances and lamps on a line of their own, even if you place them. A lamp built into the ceiling may count as work on the building.',
  'invoiceVat.workHelp.cleaning':
    'Cleaning a front, sweeping a chimney and unblocking drains are work on the building.',
  'invoiceVat.reason.demolition': 'The 6% rate for renovation does not cover demolition alone.',
  'invoiceVat.earlierYear':
    'Confirmed in an earlier year. The rate can depend on the year of the invoice, so answer the questions and confirm again.',
  'invoiceVat.lettingDuty':
    'This rate needs papers from the customer. For a new building or a heavy conversion: a copy of declaration 110/1, signed by the customer and the body that rents or manages the building, and filed before the VAT falls due. Do not invoice 12% before it is filed. For other work: a certified copy of the lease. State on the invoice the date and number of the declaration, or the date of the lease, and the VAT office where the customer files. Send a copy of the invoice to your own VAT office by the last working day of the month after the invoice.',
  'invoiceVat.issueEarlierYear':
    'The VAT treatment was confirmed in an earlier year and may have changed. Issue the invoice anyway?',
  'quoteVat.title': 'VAT rate per line',
  'quoteVat.intro':
    'Not sure which rate to quote? Answer a few questions and Flie suggests a tax code for each line.',
  'quoteVat.open': 'Show the questions',
  'quoteVat.keep': 'Leave the line as it is',
  'quoteVat.apply': 'Put these tax codes on the lines',
  'quoteVat.applied': 'The lines have these tax codes. Save the quotation to keep them.',
  'quoteVat.notStored':
    'Flie does not keep your answers. The rate follows the invoice, so you confirm the VAT treatment again there.',
  'invoices.creditNotes': 'Credit notes for this invoice:',
  'invoices.lines': 'Lines',
  'invoices.noLines': 'No lines yet.',
  'invoices.remove': 'Remove',
  'invoices.removeLine': 'Remove {line}',
  'invoices.creditWhich': 'Lines of the invoice to credit',
  'invoices.creditedOn': 'credited on {number}',
  'invoices.creditLine': 'Credit this line',
  'invoices.creditLineFor': 'Credit {line}',
  'invoices.addLine': 'Add a line',
  'invoices.lineKind': 'What to bill',
  'invoices.kind.labour': 'Approved hours',
  'invoices.kind.material': 'Booked material',
  'invoices.kind.fixed': 'Fixed price',
  'invoices.kind.progress': 'Progress on the contract',
  'invoices.kind.other': 'Other line',
  'invoices.week': 'Worker and week',
  'invoices.unbilled': '{hours} not billed',
  'invoices.noWeeks': 'No approved week with hours left to bill on this project.',
  'invoices.hours': 'Hours to bill',
  'invoices.hoursHint': 'For example 7.5 or 7:30. Empty bills every hour not billed yet.',
  'invoices.booking': 'Material',
  'invoices.noMaterials': 'No booked material left to bill on this project.',
  'invoices.share': 'Share of the contract value',
  'invoices.shareHint': 'A percentage such as 30% or an amount in euro.',
  'invoices.contractLeft': 'Contract value {total}; claimed so far {claimed}; left {left}.',
  'invoices.noContractValue':
    'This project has no contract value yet. Record it on the project’s page first.',
  'invoices.order': 'Accepted work order (optional)',
  'invoices.noOrder': 'None',
  'invoices.signed': 'signed by the customer',
  'invoices.quantity': 'Quantity',
  'invoices.unit': 'Unit',
  'invoices.description': 'Description',
  'invoices.hourlyRate': 'Hourly rate in euro',
  'invoices.unitPrice': 'Unit price in euro',
  'invoices.tax': 'Tax',
  'invoices.add': 'Add line',
  'invoices.customerDetails': 'Customer and terms',
  'invoices.reference': 'Customer’s reference (optional)',
  'invoices.note': 'Note on the invoice (optional)',
  'invoices.saveDetails': 'Save',
  'invoices.taxNeeded': 'Choose a tax code. Add one on the invoices page first.',
  'invoices.priceWrong': 'Type the price in euro, for example 45 or 45,50.',
  'invoices.weekNeeded': 'Choose a worker and week.',
  'invoices.hoursWrong': 'Type the hours as 7.5 or 7:30.',
  'invoices.bookingNeeded': 'Choose the material to bill.',
  'invoices.descriptionNeeded': 'Type a description.',
  'invoices.shareWrong': 'Type a percentage such as 30% or an amount in euro.',
  'invoices.quantityWrong': 'Type a quantity above zero, with at most three decimals.',
  'invoices.labourOf': 'Labour, week of {date}',
  'invoices.progressOf': 'Progress claim: {share}',
  'invoices.confirmIssue':
    'Issue this invoice? It gets the next number and can no longer be changed; only a credit note corrects it.',
  'invoices.confirmDiscard': 'Discard this draft? Its lines become billable again.',
  'invoices.issued': 'Issued. Flie has not sent it to anyone.',
  'invoices.correctsInvoice': 'Corrects invoice {number}.',
  'invoices.earlierDocuments': 'Earlier invoices for this contract: {numbers}.',
  'invoices.archiveUntil': 'Kept in Flie as your invoice archive until {date}.',
  'invoices.archiveOff':
    'Flie is not your invoice archive (Settings → Company choices). Keep this invoice in your own archive too.',
  'invoices.from': 'From',
  'invoices.to': 'To',
  'invoices.vatNumber': 'VAT {number}',
  'invoices.issuedOn': 'Issued on {date}',
  'invoices.notIssued': 'Not issued',
  'invoices.dueOn': 'Due on {date}',
  'invoices.termDays': 'Payment term: {days} days',
  'invoices.projectIs': 'Project: {project}',
  'invoices.yourReference': 'Your reference: {reference}',
  'invoices.net': 'Net',
  'invoices.totals': 'Totals',
  'invoices.totalNet': 'Total excluding tax',
  'invoices.totalTax': 'Tax',
  'invoices.totalGross': 'Total including tax',
  'invoices.progressSummary': 'Progress on the contract',
  'invoices.contractValue': 'Contract value',
  'invoices.claimedBefore': 'Claimed on earlier invoices',
  'invoices.claimedNow': 'Claimed on this invoice',
  'invoices.claimedLeft': 'Left to claim',
  'invoices.payTo': 'Please pay to {account}.',
  'invoices.unit.hour': 'h',
  'invoices.unit.lump-sum': 'lump sum',
  'invoices.kind.quotation': 'Accepted quotation line',
  'invoices.quotationLine': 'Quotation line',
  'invoices.noQuotationLines': 'No accepted quotation on this project.',
  'invoices.quotedStatus':
    'Version {version}: quoted {quoted} at {price} each; billed {billed}; left {left}.',
  'invoices.quotedOtherUnit':
    'An earlier version of this line was billed in another unit. That quantity is not counted here.',
  'invoices.quotedQuantityHint': 'Empty bills the quantity not billed yet.',
  'invoices.billedBothWays':
    'This project bills both a part of the contract value and lines of a quotation. Check that the same work isn’t billed twice.',
  'invoices.overQuoted':
    'This is {over} more than was quoted. You can still bill it; check what you agreed with the customer.',
  'invoices.quotedAllBilled': 'The quoted quantity is billed. Type a quantity to bill more.',
  'invoices.billedOfQuoted': 'billed {billed} of {quoted} quoted',
  'invoices.billedOverQuoted': 'billed {billed}, more than the {quoted} quoted',
  'invoices.quotationLineNeeded': 'Choose the quotation line to bill.',
  'invoices.unit.day': 'days',
  'invoices.refused.quotation-not-accepted': 'Only a line of an accepted quotation can be billed.',
  'invoices.refused.stale-quotation':
    'A newer version of this quotation was accepted. The page now shows its lines.',
  'invoices.refused.already-billed':
    'That is already on another invoice that no credit note corrected.',
  'invoices.refused.already-credited': 'That line is already on a credit note.',
  'invoices.refused.over-cap':
    'That is more than is left to bill: approved hours or the contract value would be billed twice.',
  'invoices.refused.week-not-approved':
    'That week is no longer approved. Approve it again on Hours first.',
  'invoices.refused.reversed': 'That booking was reversed, so there is nothing to bill.',
  'invoices.refused.order-not-accepted': 'Only an accepted work order can be billed.',
  'invoices.refused.no-contract-value': 'This project has no contract value yet.',
  'invoices.refused.tax-code-inactive': 'That tax code is switched off.',
  'invoices.refused.stale-version':
    'Someone changed this in the meantime. The page now shows the latest version.',
  'invoices.refused.issued':
    'This invoice is issued and can no longer be changed. Correct it with a credit note.',
  'invoices.refused.no-lines': 'Add at least one line first.',
  'invoices.refused.seller-missing': 'Fill in your details on the invoices page first.',
  'invoices.refused.too-many-lines': 'An invoice holds at most 200 lines.',
  'invoices.refused.mutation-reused':
    'This was already sent with other details. Reload the page and try again.',
  'plan.economicUnemploymentLink':
    'Economic unemployment: notice days, limits and the notice to print',
  'economic.back': 'Plan',
  'economic.title': 'Economic unemployment (PC 124)',
  'economic.intro':
    'For stopping work for economic reasons: the last day to give notice, the limits, the monthly message to the RVA and a notice to print. Worked out on this device from what you type; Flie sends nothing to the RVA and keeps nothing of it when you leave the page. Advice only, not legal advice: check it with your social secretariat.',
  'economic.planTitle': 'The planned suspension',
  'economic.regime': 'Kind of suspension',
  'economic.full': 'Full suspension (no work at all)',
  'economic.partial': 'Partial work (some days without work)',
  'economic.start': 'First day without work',
  'economic.end': 'Last day of the period',
  'economic.endBeforeStart': 'The last day is before the first day.',
  'economic.patternTitle': 'Days without work',
  'economic.patternWeekdays': 'The same weekdays every week',
  'economic.patternDates': 'Days picked one by one',
  'economic.weekdaysOut': 'Weekdays without work',
  'economic.pickDay': 'Day without work',
  'economic.addDay': 'Add the day',
  'economic.removeDay': 'Remove {date}',
  'economic.remove': 'Remove',
  'economic.form': 'How the workers are told',
  'economic.formPosting': 'A posted notice: all manual workers of the company or of one site',
  'economic.formLetter': 'A written notice to each worker (by post to a worker who is away)',
  'economic.place': 'Company or site address on the posted notice (optional)',
  'economic.noticeTitle': 'Notice to the workers',
  'economic.count.rva-e21': 'Last notice day, RVA count',
  'economic.count.weekdays': 'Last notice day, Monday-to-Friday count',
  'economic.count.rva-e21Source':
    'Four working days with the notice day included, Saturday a working day and Sunday not: the RVA’s leaflet E21, guidance, not law.',
  'economic.count.weekdaysSource':
    'Four working days from Monday to Friday with the notice day included: the stricter reading.',
  'economic.passed':
    'The notice day has passed for this first day. A notice given today allows the suspension to start at the earliest on {date}. Nothing is refused.',
  'economic.countUnknown':
    'The royal decree of 30 July 2010 asks for notice “ten laatste vier werkdagen op voorhand” and no law text says which days are working days, so Flie does not know which count applies and your company has not recorded its own. A notice by {date} meets both counts.',
  'economic.skipped': 'Days off not counted as working days: {days}.',
  'economic.daysOffNote':
    'Public holidays and the company’s days off are not counted as working days in either count: the leaflet does not say how they count, and leaving them out never gives a later day.',
  'economic.chooseCount': 'Record the count your company applies under Company choices',
  'economic.partialNotice': 'Last notice day: {date}',
  'economic.practical': 'In practice, the working day before: {date}.',
  'economic.partialSource':
    'At least seven calendar days before, the notice day and the first day without work not counted (royal decree of 30 July 2010, art. 2; leaflet E21).',
  'economic.rvaTitle': 'The prior communication to the RVA',
  'economic.rvaPrior':
    'Send it on the day of the notice itself (Employment Contracts Act, art. 51, § 1; leaflet E21: within the same term as the notice), so at the latest on {date}. Give the first and last date, the planned arrangement, the economic reasons and either the workers’ names and INSZ numbers or the departments concerned. Also undertake not to contract this work out (art. 30quinquies). Flie sends nothing.',
  'economic.council':
    'The same day, tell the works council or, without one, the union delegation the economic reasons (Employment Contracts Act, art. 51, § 2bis).',
  'economic.limitsTitle': 'Limits',
  'economic.fullDays': 'The period runs {days} calendar days.',
  'economic.fullOver':
    'Above the four-week limit from {date} (the 29th day). The normal wage is due for the days after the limit.',
  'economic.workingWeek':
    'A full working week is needed before a new period: seven consecutive calendar days (leaflet E21). A new period may start at the earliest on {date}.',
  'economic.fullSource':
    'Four weeks at most (royal decree of 30 July 2010, art. 3), counted as 28 calendar days (leaflet E21).',
  'economic.class.light':
    'At least three working days a week, or one working week in two: the decree sets no maximum. The RVA asks for an end date, at most twelve months on (leaflet E21).',
  'economic.class.heavy':
    'Fewer than three working days a week or less than one working week in two: three months at most.',
  'economic.class.heavy-short':
    'Less than one working week in two, with a worked week of fewer than two working days: four weeks at most.',
  'economic.class.no-work':
    'Every usual working day is without work: this is a full suspension, with its four days of notice and four-week limit.',
  'economic.class.no-days': 'No day without work falls in the period.',
  'economic.lastAllowed': 'The regime may run until {date}.',
  'economic.partialOver':
    'Above the limit from {date}. The normal wage is due for the days after the limit.',
  'economic.rvaTwelve':
    'Past the RVA’s twelve months from {date} (leaflet E21, the RVA’s practice).',
  'economic.partialLimitSource':
    'Royal decree of 30 July 2010, art. 4. Flie assumes the usual working days are Monday to Friday.',
  'economic.unknownReturn':
    'Which absences count as a return to full work for the working week (royal decree of 3 May 1999, named by leaflet E21): not worked out here.',
  'economic.unknownHolidays':
    'Public holidays and closures inside the period: leaflet E21 says other suspensions do not lengthen the period and a collective closure can be left out explicitly in the communication; anything else is unknown.',
  'economic.monthlyTitle': 'The monthly message to the RVA',
  'economic.monthlyIntro':
    'Each calendar month, report the first actual day without work to the RVA on that day or the next working day, or at the earliest the fifth working day before (royal decree of 14 November 2011, art. 1ter, as amended in 2014). This is not needed if you already reported bad weather or a technical failure for the same worker that month (Employment Contracts Act, art. 51, § 3quater). Sending it on the first day itself is in time whichever days count.',
  'economic.monthlyLine': 'First day {first}; by {next} at the latest; at the earliest {earliest}.',
  'economic.noDays': 'No day without work in the period.',
  'economic.monthlySource':
    'Working days as leaflet E21 counts them for this message: every day except Sundays, public holidays, replacement days and bridge days, so Saturday counts; Flie uses the public holidays and the company’s rest days from the calendar. The RVA’s application accepts the message from the seventh calendar day before (leaflet E21).',
  'economic.itemsTitle': 'What the message holds (art. 1ter)',
  'economic.item1': 'The employer: name, address and company number.',
  'economic.item2': 'The worker: name, first name and national number (INSZ).',
  'economic.item3': 'The first day without work that month.',
  'economic.item4':
    'The full address of the place where the worker would normally have worked that day.',
  'economic.itemsNote':
    'Flie fills in none of these and keeps none of them; you send the message yourself or through your social secretariat.',
  'economic.moreTitle': 'Also to know',
  'economic.controlCard':
    'A PC 124 worker keeps the electronic control card eC3.2, compulsory since 1 January 2025 (royal decree of 25 November 1991, art. 71; decrees of 9 July 2024). Checking in with Flie is not the control card.',
  'economic.normalWage':
    'A missing or late notice or communication can cost the normal wage for seven days, then a wage capped at the unemployment wage limit (Employment Contracts Act, art. 51, § 7; royal decree of 3 May 1999, art. 1). Flie shows no amount.',
  'economic.peopleTitle': 'The notice to print',
  'economic.peopleIntro':
    'The notice names each worker and their days without work (royal decree of 30 July 2010, art. 5; leaflet E21). The names stay on this page: printing sends nothing and Flie keeps nothing. No national number goes on it.',
  'economic.pickWorker': 'Add a worker',
  'economic.pickWorkerNone': 'Choose a worker',
  'economic.typeName': 'Or type a name and first name',
  'economic.addPerson': 'Add the name',
  'economic.otherDays': 'Days for {name}, if different',
  'economic.removePerson': 'Remove {name}',
  'economic.print': 'Print the notice',
  'economic.printNote':
    'Your browser prints the page; save it as a PDF to keep it. The paper is the company’s own.',
  'economic.printTitle':
    'Notice of economic unemployment, PC 124 (royal decree of 30 July 2010, art. 2)',
  'economic.printPeriod': 'From {from} to {to}.',
  'economic.printPlace': 'Posted at: {place}',
  'economic.printName': 'Name and first name',
  'economic.printDays': 'Days without work',
  'economic.printDayCount': '{count} days: {days}',
  'economic.printFooter': 'Prepared with Flie; check it with your social secretariat.',
  'economic.enterDates': 'Enter the first and last day to see the notice days and limits.',
  'economic.companyCount':
    'The count your company applies: its own value, recorded on {when} by {name}, not validated by Flie.',
  'economic.companyCountAdvice':
    'The count your company applies: its own value, recorded on {when} by {name} on the advice of its {advice}, not validated by Flie.',
  'econDays.title': 'Economic unemployment per worker (PC 124)',
  'econDays.intro':
    'Plan days of “no work, economic reasons” for a worker or a site’s crew and see, per worker, the periods against their limits, the days planned in Flie per service year and the RVA monthly-message checklist. Advice only: nothing is refused. Workers see only “no work” on their plan. Flie sends nothing to the RVA.',
  'econDays.noticeHelper': 'Notice days and printable notice',
  'econDays.yearNav': 'Service year',
  'econDays.previousYear': 'Previous service year',
  'econDays.nextYear': 'Next service year',
  'econDays.serviceYear': 'Service year {from} – {to}',
  'econDays.markTitle': 'Plan days without work',
  'econDays.worker': 'Worker',
  'econDays.chooseWorker': 'Choose a worker',
  'econDays.from': 'First day',
  'econDays.to': 'Last day',
  'econDays.weekdays': 'Days of the week without work',
  'econDays.daysOffSkipped':
    'Public holidays and days already planned are skipped. A day with a planned shift is refused until the shift moves.',
  'econDays.toPlan': 'Days to plan: {count}',
  'econDays.mark': 'Plan as no work, economic reasons',
  'econDays.tooMany': 'At most {count} days at once.',
  'econDays.marked': '{count} days planned.',
  'econDays.markedSome': '{count} days planned, {failed} not: {reason}',
  'econDays.who': 'For whom',
  'econDays.who.worker': 'One worker',
  'econDays.who.crew': 'A site’s crew',
  'econDays.crew.days': 'Days chosen: {count}',
  'econDays.crew.legend': 'Crew of the site',
  'econDays.crew.none': 'Nobody is assigned to this site on these days.',
  'econDays.crew.member': '{name} ({count} days to plan)',
  'econDays.crew.other': 'Not recorded as a PC 124 manual worker.',
  'econDays.crew.rule':
    'Each worker is planned on the days they are assigned to the site. Someone with a shift or another absence on one of those days gets none of them and is named, so you can sort that out first; the others are planned.',
  'econDays.crew.mark': 'Plan {count} workers as no work, economic reasons',
  'econDays.crew.tooMany':
    'At most {count} days for all workers together. Choose fewer days or workers.',
  'econDays.crew.planned': '{days} days planned for {workers} workers.',
  'econDays.crew.already': '{count} workers already had these days.',
  'econDays.crew.leftOut': 'Not planned:',
  'econDays.crew.reason.not-on-site': 'not assigned to this site on these days',
  'econDays.crew.reason.worker-inactive': 'no longer active',
  'econDays.crew.reason.overlapping-shift': 'has a shift that must move first',
  'econDays.crew.reason.worker-absent': 'is already absent',
  'econDays.removed': 'Day removed.',
  'econDays.removeDay': 'Remove {date} for {name}',
  'econDays.countsTitle': 'Counts per worker',
  'econDays.countLabel':
    'Days planned in Flie, not the days for which Constructiv paid an allowance. Constructiv counts per employer, in a six-day week; Flie converts from five days to six. The agreement does not say how to round.',
  'econDays.statutoryOnly':
    'Only the statutory public holidays count as days off here; the company calendar is for administrators.',
  'econDays.leftOut':
    '{count} workers the company records as not PC 124 manual workers are left out.',
  'econDays.ifManual':
    'If this worker is a PC 124 manual worker: the company has not recorded whether they are, or its manual-worker committee.',
  'econDays.yearCount': '{days} economic days planned in Flie in the service year {from} – {to}.',
  'econDays.band.within': 'Within the 24 days (agreement 199120/CO/124).',
  'econDays.band.above-24':
    'Above 24 days in the six-day week (more than 20 planned days): Constructiv reclaims from the employer the allowances above day 24, and also the legal allowance of €2 a day for the first 24 days. For a worker without a valid legitimation card it is that €2 for all bad-weather and economic days, up to day 60 (agreement 199120/CO/124, arts. 12, 14 and 15).',
  'econDays.band.from-36':
    'From day 36 in the six-day week (30 planned days): plus €15 a day (agreement 199120/CO/124).',
  'econDays.band.from-45':
    'From day 45 in the six-day week (38 planned days): plus €30 a day, up to day 60 (agreement 199120/CO/124).',
  'econDays.band.above-60':
    'Above 60 days in the six-day week (more than 50 planned days): what applies beyond day 60 is not worked out here.',
  'econDays.periodLine':
    '{first} – {last}: {count} days in {weeks} consecutive weeks, {days} calendar days',
  'econDays.period.full':
    'Full suspension: four weeks at most, counted as 28 calendar days (royal decree of 30 July 2010, art. 3; leaflet E21).',
  'econDays.dayList': 'Days planned ({count})',
  'econDays.none': 'No economic days planned in this service year.',
  'econDays.rvaTitle': 'RVA monthly message: checklist',
  'econDays.rvaIntro':
    'For each worker and month, what Flie holds for the four items of art. 1ter (royal decree of 14 November 2011). You send the message yourself or through your social secretariat; Flie sends nothing and does not know whether it was received.',
  'econDays.rvaMonth': '{name}, {month}',
  'econDays.notInFlie': 'not in Flie',
  'econDays.rvaWorker': 'The worker: {name}.',
  'econDays.inszAdminsOnly':
    'National number (INSZ): only administrators see whether it is recorded.',
  'econDays.inszMissing': 'National number (INSZ): not recorded in Flie.',
  'econDays.inszRecorded':
    'National number (INSZ): recorded, ending in …{last4}; Flie never shows it whole.',
  'econDays.rvaFirstDay':
    'First day without work that month: {first}; send it that day or by {next} (leaflet E21’s count).',
  'econDays.noSite': 'no site assigned that day in Flie; type the address in the application.',
  'econDays.rvaNumber': 'RVA unique communication number typed by the office: {number}.',
  'econDays.rvaNumberMissing': 'RVA unique communication number: not typed.',
  'econDays.rvaFieldsUnknown':
    'The RVA application’s own fields: unknown. Flie does not know them and fills none in.',
  'econDays.noticesTitle': 'Notices as the office states them',
  'econDays.noticesIntro':
    'What the office states: the kind, the period, the form, the workers, the day it says it gave the notice and the RVA’s number. Flie never claims a notice was given or a message received. Administrators record them.',
  'econDays.noNotices': 'No notice recorded in this service year.',
  'econDays.form.posting-site': 'Posting at a site',
  'econDays.form.posting-company': 'Posting for the company',
  'econDays.form.letter': 'Letter per worker',
  'econDays.noticeDateStated': 'Notice given on {date}, as the office states.',
  'econDays.noticeDateMissing': 'Notice day not stated.',
  'econDays.rvaStated': 'RVA number {number} of {date}, as typed.',
  'econDays.correct': 'Correct',
  'econDays.removeNotice': 'Remove',
  'econDays.recordTitle': 'Record a notice',
  'econDays.correctTitle': 'Correct the notice',
  'econDays.form': 'Form',
  'econDays.site': 'Site',
  'econDays.chooseSite': 'Choose a site',
  'econDays.noticeWorkers': 'Workers concerned',
  'econDays.noticeDate': 'Day the notice was given (as the office states)',
  'econDays.rvaNumberField': 'RVA unique communication number',
  'econDays.rvaDateField': 'Date of the RVA number',
  'econDays.statedOnly': 'Type what the office states. Flie does not check it with the RVA.',
  'econDays.saveNotice': 'Record the notice',
  'econDays.saveCorrection': 'Save the correction',
  'econDays.cancel': 'Cancel',
  'econDays.noticeSaved': 'Notice saved.',
  'econDays.noticeRemoved': 'Notice removed.',
  'choices.groundPlans.title': 'Ground works without utility plans',
  'choices.groundPlans.question':
    'Should the ready-to-start check say when ground works are planned in Flanders and no plans are recorded as received?',
  'choices.groundPlans.on': 'Yes: show it as advice',
  'choices.groundPlans.off': 'No: leave it out of the check',
  'choices.groundPlans.law':
    'In Flanders, ground works may start only after the KLIP plans are received (KLIP decree, art. 11, § 2). Leaving the note out does not change that duty. Not validated by a specialist.',
  'choices.limosaSeen.title': 'Limosa receipt seen',
  'choices.limosaSeen.question':
    'Do you want to record, for each worker posted to Belgium, the day you saw the Limosa receipt?',
  'choices.limosaSeen.on': 'Yes: record the day in the dossier',
  'choices.limosaSeen.off': 'No: record nothing',
  'choices.limosaSeen.recorded': 'What is recorded',
  'choices.limosaSeen.what':
    'One day per posted worker, never the receipt or its number. Administrators record it in the dossier. A recorded day takes the Limosa question off the dossier, the ready-to-start check and the site’s papers, also for that site’s supervisor. The day is in the worker’s data export. If you choose No later, recorded days are hidden, not deleted.',
  'choices.limosaSeen.law':
    'A worker posted to Belgium must show the Limosa receipt before starting; if they cannot, the company they work for reports their identity data itself (Programme Act (I) of 27 December 2006, art. 141). Recording the day changes nothing about that duty, and Flie sends nothing to an authority. Not validated by a specialist.',
  'choices.chainCheck.title': 'Flemish subcontractors: statement and documents',
  'choices.chainCheck.question':
    'Should the ready-to-start check name a direct subcontractor in Flanders whose statement or documents have no day recorded?',
  'choices.chainCheck.on': 'Yes: show it as an open question',
  'choices.chainCheck.off': 'No: leave it out of the check',
  'choices.chainCheck.shown': 'What is shown',
  'choices.chainCheck.what':
    'On a day with work planned on a Flemish site, administrators see each company you hired directly on that project whose contract covers the day. The documents are named only where a declaration of works appears to be required. Supervisors and workers do not see it, and nothing new is recorded.',
  'choices.chainCheck.law':
    'In Flanders, whoever hires a contractor or subcontractor needs its written statement that it employs no one staying illegally, and in construction works under the declaration of works also asks for documents about its workers from outside the EU (Act of 30 April 1999, Flemish art. 12/4, § 1; Flemish government decree of 7 December 2018, arts. 79/1 to 79/3). Leaving the note out does not change that. Not validated by a specialist.',
  'choices.weatherAbsences.title': 'Weather: told not to come or could not start',
  'choices.weatherAbsences.question':
    'Do you want to record who did not work a whole day because of the weather?',
  'choices.weatherAbsences.on': 'Yes: record it on the site’s weather page',
  'choices.weatherAbsences.off': 'No: record only work that had started and was stopped',
  'choices.weatherAbsences.what':
    'Per worker and day: the site, the kind of weather, the planned times, and whether the worker was told not to come or arrived and could not start. Never a reason about the person. The site’s supervisor and administrators record and see it, and administrators see it in the month list; it does not go into the payroll file. The days are in the worker’s data export and are deleted with the plan. If you choose No later, recorded days are hidden, not deleted.',
  'choices.weatherAbsences.law':
    'The difference can matter for the day’s wage and for temporary unemployment (Act of 3 July 1978, arts. 27 and 50; royal decree of 16 December 1981, art. 1bis). Flie decides neither and sends nothing to the RVA. Not validated by a specialist.',
  'choices.asbestosCheck.title': 'Asbestos: ask before each job',
  'choices.asbestosCheck.question': 'Should work orders ask what is known about asbestos?',
  'choices.asbestosCheck.on': 'Yes: ask it, and let the crew record suspect material',
  'choices.asbestosCheck.off': 'No: don’t ask',
  'choices.asbestosCheck.what':
    'A page per work order with what your office knows, a request and a notice to the customer to copy or print, and suspect material the crew finds, with photos. The Ready to start check lists orders without an answer. A quotation for a project with a Flemish site shows two bans on asbestos roofs and facades. Switching this off deletes nothing.',
  'choices.asbestosCheck.law':
    'Code of well-being at work, art. VI.3-10; Flemish Materials Decree, arts. 33/1 and 33/2. Flie judges no material, sends nothing and stops no work. Not validated by a specialist.',
  'choices.wasteRegister.title': 'Waste removals per site',
  'choices.wasteRegister.question':
    'Do you want to keep your waste removals and their receipts in Flie?',
  'choices.wasteRegister.on': 'Yes: record them on each site’s page',
  'choices.wasteRegister.off': 'No: keep them elsewhere',
  'choices.wasteRegister.what':
    'Per container or van load: the day, the waste, the weight, who took it, where it went, which paper there is and a photo of it. No worker is named. The site’s supervisor and administrators record and see the lines; workers do not. Lines follow the period you set for ended records and are kept at least five years. If you choose No later, the lines are hidden, not deleted.',
  'choices.wasteRegister.law':
    'Flanders asks a waste producer for a waste register and for receipts of what was handed over (VLAREMA, art. 7.2.1.1; Materials Decree, art. 25); Brussels and Wallonia have their own rules. Flie points at what is empty, makes no official form and sends nothing. Not validated by a specialist.',
  'safety.kind.diisocyanate-training': 'Diisocyanate training (PU foam, glue, coating)',
  'safety.level': 'Level on the certificate',
  'safety.level.none': 'Not recorded',
  'safety.level.general': 'General training',
  'safety.level.intermediate': 'Intermediate training',
  'safety.level.advanced': 'Advanced training',
  'safety.fiveYears':
    'This training is renewed at least every five years, so Flie fills in the last day of five years. Change it if the certificate says otherwise. Which level a task needs is for your prevention adviser. Flie’s reading of the rule, not checked by a specialist.',
  'safety.firstAidYear':
    'First-aiders take a refresher every year, or every two years if your risk assessment and your prevention service allow it (Code of well-being at work, art. I.5-9). Fill in the day the next one is due.',
  'safety.basicSafetyWhere':
    'On sites where a safety coordinator is required, basic safety means a VCA diploma or an equal training at a centre recognised by Constructiv. Elsewhere at least eight hours of training in the company may do (agreement of 12 May 2022 of joint committee 124, arts. 4 and 5; exemptions in art. 6).',
  'safety.mayCount':
    'Before you plan the eight-hour training: does this worker have a valid VCA certificate, five years’ experience in construction in the last ten years, or a comparable training from another EU country? One of these may count instead (PC 124 agreement, arts. 6 and 7). Then tick the exemption and keep the proof.',
  'ready.code.diisocyanate-training':
    '{products} on {site} contains diisocyanates and no valid diisocyanate training is recorded. Whoever works with it or supervises that work needs the training: check before the work, or give the task to someone trained. Flie’s reading of the rule, not checked by a specialist.',
  'ready.code.diisocyanates-unknown':
    'nobody recorded whether {products} contains diisocyanates. Check the label or the safety data sheet, and record the answer.',
  'inspection.item.product-sheet': 'Safety data sheet',
  'products.title': 'Hazardous products',
  'products.hint':
    'The products your company uses that come with a safety data sheet. On a site’s page you say which are used there; the site’s supervisor can then open the sheets.',
  'products.add': 'Add a product',
  'products.editing': 'Change {name}',
  'products.name': 'Product name',
  'products.supplier': 'Supplier (optional)',
  'products.diisocyanates': 'Contains diisocyanates',
  'products.diisocyanates.yes': 'Yes, the label or sheet says so',
  'products.diisocyanates.no': 'No',
  'products.diisocyanates.unknown': 'Not known yet',
  'products.diisocyanatesHint':
    'Common in PU foam, two-part glues and coatings. Read it on the label or in section 3 of the sheet; Flie guesses nothing from the name. The training rule applies from 0.1% by weight (REACH, annex XVII, entry 74).',
  'products.url': 'Link to the supplier’s sheet (optional)',
  'products.dated': 'Date on the sheet (optional)',
  'products.language': 'Language of the sheet',
  'products.language.nl': 'Dutch',
  'products.language.fr': 'French',
  'products.language.de': 'German',
  'products.language.en': 'English',
  'products.language.other': 'Another language',
  'products.notRecorded': 'Not recorded',
  'products.save': 'Add product',
  'products.saved': 'Product saved.',
  'products.list': 'Your products',
  'products.none': 'No product recorded yet.',
  'products.badge': 'Diisocyanates',
  'products.file': 'Download the sheet (PDF)',
  'products.fileOf': 'Download the safety data sheet of {name} (PDF)',
  'products.link': 'Sheet at the supplier',
  'products.linkOf': 'Safety data sheet of {name} at the supplier, in a new tab',
  'products.sheetDated': 'Dated {date}',
  'products.addFile': 'Add the sheet as a PDF (at most 5 MB)',
  'products.replaceFile': 'Replace the PDF',
  'products.fileFor': 'PDF of the safety data sheet of {name}',
  'products.fileSaved': 'Safety data sheet stored.',
  'products.change': 'Change',
  'products.changeOne': 'Change {name}',
  'products.remove': 'Remove',
  'products.removeOne': 'Remove {name}',
  'products.confirmRemove': 'Remove {name} with its sheet, also from the sites that use it?',
  'products.removed': 'Product removed.',
  'products.note.noSheet': 'No safety data sheet recorded.',
  'products.note.unknown': 'Check the label for diisocyanates and record the answer.',
  'products.note.training':
    'Whoever works with it or supervises that work needs a diisocyanate training, recorded in the Dossier.',
  'products.unchecked':
    'Flie checks no sheet and gives no safety advice. What it says about training is its own reading of the rule, not checked by a specialist.',
  'products.refused.https':
    'Use a link that starts with https://, without a user name or password.',
  'products.refused.future': 'The date on the sheet cannot be after today.',
  'products.refused.size': 'The file is empty or larger than 5 MB.',
  'products.refused.type': 'This file is not a PDF.',
  'products.refused.budget':
    'The storage limit for photos and files is reached. An administrator can change it under Settings.',
  'products.refused.noStorage':
    'This installation has no file storage. Record a link to the sheet instead.',
  'products.refused.demo': 'Files cannot be added in the demo.',
  'products.refused.tooMany': 'The list is full. Remove products you no longer use.',
  'products.refused.stale': 'Somebody changed this product meanwhile. Open it again and retry.',
  'siteProducts.title': 'Hazardous products here',
  'siteProducts.hint': 'The products used on this site, with their safety data sheets.',
  'siteProducts.none':
    'No hazardous product recorded for this site. That does not mean there is none.',
  'siteProducts.toList': 'Your list of hazardous products',
  'siteProducts.add': 'Add a product to this site',
  'siteProducts.nothingToAdd':
    'Every product on your list is already here. Add a new one to the list first.',
  'siteProducts.product': 'Product',
  'siteProducts.order': 'Used for',
  'siteProducts.wholeSite': 'The whole site',
  'siteProducts.delivery': 'Arrived with delivery (optional)',
  'siteProducts.save': 'Add to this site',
  'siteProducts.saved': 'Product added to this site.',
  'siteProducts.remove': 'Take off',
  'siteProducts.removeOne': 'Take {name} off this site',
  'siteProducts.confirmRemove':
    'Take {name} off this site? The product and its sheet stay on your list.',
  'siteProducts.removed': 'Product taken off this site.',
  'siteProducts.forOrder': 'For {title}',
  'siteProducts.orderDone': 'For {title}, which is accepted',
  'siteProducts.delivered': 'Delivered {date}',
  'siteProducts.archived': 'This site is archived, so nothing is added.',
  'siteProducts.tooMany': 'This site already has as many products as Flie keeps.',
  'mySheets.title': 'Safety data sheets for today',
  'mySheets.none': 'No sheet recorded: ask your supervisor before you use it.',
  'waste.title': 'Waste removals',
  'waste.hint':
    'One line per container or van load. Leave empty what you do not know; the receipt can follow later.',
  'waste.missingReceipts': 'Lines without a receipt recorded: {count}.',
  'waste.openInvoices': 'Waste invoices linked to this site that no line names:',
  'waste.noReceipt': 'Receipt not recorded',
  'waste.empty': 'Empty in the register: {fields}.',
  'waste.name': '{stream}, {date}',
  'waste.none': 'No removal recorded for this site.',
  'waste.add': 'Record a removal',
  'waste.editing': 'Change this removal',
  'waste.save': 'Record removal',
  'waste.saved': 'Removal saved.',
  'waste.change': 'Change',
  'waste.changeOne': 'Change {name}',
  'waste.remove': 'Remove',
  'waste.removeOne': 'Remove {name}',
  'waste.confirmRemove': 'Remove {name} with its photo?',
  'waste.removed': 'Removal deleted.',
  'waste.photo': 'Photo of the receipt',
  'waste.photoOf': 'Photo of the receipt of {name}, in a new tab',
  'waste.addPhoto': 'Add a photo of the receipt',
  'waste.replacePhoto': 'Replace the photo',
  'waste.addFile': 'Add the receipt as a PDF or scan',
  'waste.photoFor': 'Photo of the receipt for {name}',
  'waste.photoSaved': 'Photo stored.',
  'waste.keptAt': 'Kept at: {place}',
  'waste.kilograms': 'Weight in kilograms',
  'waste.carrier': 'Who drove it away',
  'waste.carrier.collector': 'A waste collector',
  'waste.carrier.own': 'Our own transport',
  'waste.notRecorded': 'Not recorded',
  'waste.noNames': 'Do not type the name of a driver or worker.',
  'waste.group.what': 'What left',
  'waste.group.collector': 'Collector',
  'waste.group.destination': 'Where it went',
  'waste.group.paper': 'Receipt',
  'waste.field.removedOn': 'Day it left',
  'waste.field.stream': 'Kind of waste',
  'waste.field.description': 'Description',
  'waste.field.wasteCode': 'Waste code of 6 digits, as on the paper',
  'waste.field.transportMode': 'Way of transport',
  'waste.field.processing': 'What happens to it',
  'waste.field.documentKind': 'Paper received',
  'waste.field.documentNumber': 'Number on the paper',
  'waste.field.paperPlace': 'Where the paper is kept',
  'waste.field.collectorRole': 'The collector acts as',
  'waste.field.collectorName': 'Name of the collector',
  'waste.field.collectorAddress': 'Address of the collector',
  'waste.field.collectorNumber': 'Company number of the collector',
  'waste.field.destinationName': 'Name of the container park or processor',
  'waste.field.destinationAddress': 'Address of the destination',
  'waste.field.destinationNumber': 'Company number of the destination',
  'waste.stream.rubble': 'Rubble',
  'waste.stream.wood': 'Wood',
  'waste.stream.metal': 'Metal',
  'waste.stream.plasterboard': 'Plasterboard',
  'waste.stream.cellular-concrete': 'Cellular concrete',
  'waste.stream.roofing': 'Bituminous roofing',
  'waste.stream.insulation': 'Insulation',
  'waste.stream.plastic': 'Plastic',
  'waste.stream.paper': 'Paper and cardboard',
  'waste.stream.glass': 'Glass',
  'waste.stream.green': 'Green waste',
  'waste.stream.hazardous': 'Hazardous waste',
  'waste.stream.asbestos': 'Asbestos',
  'waste.stream.mixed': 'Mixed waste',
  'waste.stream.other': 'Other waste',
  'waste.transportMode.road': 'Road',
  'waste.transportMode.rail': 'Rail',
  'waste.transportMode.water': 'Water',
  'waste.processing.landfill': 'Landfill',
  'waste.processing.energy-recovery': 'Burning with energy recovery',
  'waste.processing.incineration': 'Burning without energy recovery',
  'waste.processing.reuse': 'Reuse',
  'waste.processing.composting': 'Composting',
  'waste.processing.recycling': 'Recycling',
  'waste.processing.sorting': 'Sorting',
  'waste.processing.storage': 'Storage',
  'waste.processing.drying': 'Drying',
  'waste.processing.other': 'Other',
  'waste.documentKind.receipt': 'Receipt',
  'waste.documentKind.identification-form': 'Identification form',
  'waste.documentKind.traceability-document': 'Traceability document',
  'waste.documentKind.other': 'Another paper',
  'waste.collectorRole.collector': 'Collector',
  'waste.collectorRole.dealer': 'Dealer',
  'waste.collectorRole.broker': 'Broker',
  'waste.note.brussels-own':
    'More than 500 kg with your own transport in Brussels: keep the traceability document. Flie’s reading of Brudalex, art. 1.5, not checked by a specialist.',
  'waste.note.flemish-2027':
    'From 1 January 2027 Flanders also asks to sort glass wool, rock wool, and bituminous roofing and sealing material (VLAREMA, art. 4.3.2, 30° to 32°).',
  'waste.invoice': 'Invoice for this waste',
  'waste.invoices': 'Waste invoices for this site',
  'waste.invoicesHint':
    'Mark a received invoice as one for this site’s waste. Flie then shows it here until a line names it.',
  'waste.link': 'Received invoice',
  'waste.linkButton': 'Mark as waste invoice',
  'waste.linked': 'Invoice linked to this site.',
  'waste.unlink': 'Unlink',
  'waste.unlinkOne': 'Unlink {invoice}',
  'waste.unlinked': 'Invoice unlinked.',
  'waste.register': 'Download the register',
  'waste.registerHint':
    'A spreadsheet with the columns of the Flemish waste register. What is empty says “Not recorded”. Check with your adviser whether it is enough for your region.',
  'waste.from': 'From',
  'waste.to': 'Up to',
  'waste.download': 'Download ({count})',
  'waste.column.site': 'Site',
  'waste.column.document': 'Paper',
  'waste.column.removedOn': 'date',
  'waste.column.transportMode': 'way of transport',
  'waste.column.kilograms': 'weight (tonnes)',
  'waste.column.stream': 'kind of waste',
  'waste.column.wasteCode': 'waste code',
  'waste.column.description': 'description',
  'waste.column.processing': 'treatment',
  'waste.column.collectorRole': 'role of the collector',
  'waste.column.collectorName': 'name of the collector',
  'waste.column.collectorAddress': 'address of the collector',
  'waste.column.collectorNumber': 'company number of the collector',
  'waste.column.destinationName': 'name of the destination',
  'waste.column.destinationAddress': 'address of the destination',
  'waste.column.destinationNumber': 'company number of the destination',
  'waste.refused.off':
    'Your company does not keep waste removals in Flie. An administrator can change that under Company choices.',
  'waste.refused.archived': 'This site is archived, so no line is added.',
  'waste.refused.tooMany': 'This site has as many lines as Flie keeps.',
  'waste.refused.future': 'The day it left cannot be after today.',
  'waste.refused.code': 'A waste code has six digits, such as 17 01 07.',
  'waste.refused.weight': 'Type the weight in whole kilograms.',
  'waste.refused.document': 'Choose which paper the number is on.',
  'waste.refused.stale': 'Somebody changed this line meanwhile. Open it again and retry.',
  'waste.refused.photo': 'This photo cannot be used. Take it again, or choose a JPEG or PNG.',
  'waste.refused.noStorage':
    'This installation has no photo storage. Record where the paper is kept.',
  'waste.refused.demo': 'Photos cannot be added in the demo.',
  'choices.economic.title': 'Economic unemployment: which days count for the notice',
  'choices.economic.question':
    'Which count of the four working days does your company apply to the notice of a full suspension?',
  'choices.economic.unknown': 'Not recorded: show both counts',
  'choices.economic.rva-e21': 'Monday to Saturday, as the RVA’s leaflet E21 counts',
  'choices.economic.weekdays': 'Monday to Friday',
  'choices.economic.advice': 'On whose advice (optional)',
  'choices.economic.advice.none': 'Not given',
  'choices.economic.advice.social-secretariat': 'social secretariat',
  'choices.economic.advice.accountant': 'accountant',
  'choices.economic.advice.lawyer': 'lawyer',
  'choices.economic.advice.other': 'other adviser',
  'choices.economic.own':
    'Flie shows this as your company’s own value, not validated, next to the other count. It changes the advice on the economic-unemployment page only, refuses nothing and is sent nowhere.',
  'choices.economic.law':
    'The royal decree of 30 July 2010, art. 2, asks for notice “ten laatste vier werkdagen op voorhand” and does not say which days are working days. The RVA’s leaflet E21 counts Saturday and not Sunday; that is guidance, not law. A suspension from Monday 11 January 2027 gives Wednesday 6 January by E21 and Tuesday 5 January from Monday to Friday.',
  'choices.economic.who': 'Your social secretariat, accountant or lawyer.',
  'choices.economic.link': 'Open the economic-unemployment page',
  'choices.weather.title': 'Weather stops: is your work on the 1981 list?',
  'choices.weather.question':
    'Is your company’s normal activity on the list of the royal decree of 16 December 1981?',
  'choices.weather.unknown': 'Not known yet',
  'choices.weather.yes': 'Yes, it is on the list',
  'choices.weather.no': 'No, it is not on the list',
  'choices.weather.law':
    'The decree covers workers stopped by bad weather after they started. Its list has, for example, ground works, foundations, roads, masonry and concrete, demolition, scaffolding and roofing. Painting, tiling, plastering and joinery are not on it. With “No”, Flie leaves the hours lost out of the payroll file.',
  'choices.weather.who': 'Your social secretariat.',
  'choices.workerScreens.energyPhoto':
    'On sites with energy evidence, a work order asks to photograph insulation before it is covered',
  'choices.maintenance.title': 'Boilers and cooling in service',
  'choices.maintenance.question':
    'Does the company follow the maintenance of customers’ boilers, heat pumps and cooling in Flie?',
  'choices.maintenance.off': 'No: the office follows it elsewhere',
  'choices.maintenance.on': 'Yes: administrators record appliances and visits in Flie',
  'choices.maintenance.what':
    'What the plate says, where the appliance stands, and per visit the day, the work, the technician with their certificate number, and where the certificate is kept. No copy of a certificate. Switching it off hides the register and deletes nothing.',
  'choices.maintenance.law':
    'For Flanders, Flie shows the intervals for central boilers (decree of 8 December 2006) and the thirty days to report a visit. For cooling it shows the leak checks of Regulation (EU) 2024/573. The boiler rules of Brussels and Wallonia are not in Flie. A specialist has not reviewed this.',
  'choices.maintenance.link': 'Open the register',
  'choices.energy.title': 'Evidence for the energy performance declaration',
  'choices.energy.question':
    'Does the company collect in Flie what its trades used that counts for the energy performance declaration?',
  'choices.energy.off': 'No: the office collects it elsewhere',
  'choices.energy.on': 'Yes: administrators keep a list per project',
  'choices.energy.what':
    'Per project: the parts, a product and thickness, and links to deliveries, booked material, work photos and quotation lines Flie already holds. Switching it off hides the lists and deletes nothing.',
  'choices.energy.law':
    'In Flanders contractors give the reporter the data of what was really used on first request (Energy Decree, art. 11.1.11). In Wallonia the contractor gives the PEB manager the documents and data needed (decree of 28 November 2013, art. 20). The saved Brussels text does not name the contractor. A specialist has not reviewed this.',
  'choices.energy.link': 'Open Projects & sites',
  'maintenance.title': 'Boilers and cooling in service',
  'maintenance.hint':
    'Appliances the company looks after for customers, with the visits done and the days that follow from the rules in Flie. This is advice: it does not say that an appliance is safe or in order, and Flie reports nothing to the region.',
  'maintenance.off':
    'The company does not follow maintenance in Flie. An administrator can switch it on.',
  'maintenance.back': 'All appliances',
  'maintenance.todo': 'To do',
  'maintenance.todo.none': 'Nothing to do on the appliances recorded.',
  'maintenance.task.service': 'Full service',
  'maintenance.task.report': 'Report the visit to the region',
  'maintenance.task.leak-check': 'Leak check',
  'maintenance.task.recheck': 'Check again after a leak repair',
  'maintenance.task.unknown': 'Next day not known',
  'maintenance.by': 'by {date}',
  'maintenance.passed': 'Day passed',
  'maintenance.list': 'Appliances',
  'maintenance.none': 'No appliance recorded.',
  'maintenance.ended': 'No longer looked after since {date}',
  'maintenance.add': 'Add an appliance',
  'maintenance.edit': 'Change these facts',
  'maintenance.save': 'Save',
  'maintenance.saved': 'Saved.',
  'maintenance.emptyHint':
    'Leave empty what you do not know. Flie then says that a day is not known.',
  'maintenance.kind': 'Kind',
  'maintenance.kind.boiler': 'Central heating boiler',
  'maintenance.kind.heat-pump': 'Heat pump',
  'maintenance.kind.air-conditioner': 'Air conditioning',
  'maintenance.kind.refrigeration': 'Refrigeration',
  'maintenance.label': 'Name',
  'maintenance.labelHint': 'For example the brand and the room. No name of a person.',
  'maintenance.site': 'Site',
  'maintenance.chooseSite': 'Choose a site',
  'maintenance.siteHint':
    'The customer’s address is a site under Projects & sites; its region decides which boiler rules apply.',
  'maintenance.identifier': 'Serial number',
  'maintenance.buildYear': 'Year built',
  'maintenance.fuel': 'Fuel',
  'maintenance.fuel.gas': 'Gas',
  'maintenance.fuel.liquid': 'Heating oil or other liquid',
  'maintenance.fuel.solid': 'Wood, pellets or other solid fuel',
  'maintenance.power': 'Nominal power (kW)',
  'maintenance.refrigerant': 'Refrigerant',
  'maintenance.gasGroup': 'Kind of refrigerant',
  'maintenance.gasGroup.hfc': 'HFC (annex I), such as R-32, R-410A or R-134a',
  'maintenance.gasGroup.hfo': 'HFO (annex II, part 1), such as R-1234yf or R-1234ze',
  'maintenance.gasGroup.blend': 'Blend with both, such as R-448A, R-449A or R-454B',
  'maintenance.gasGroup.none': 'Neither, such as propane (R-290) or CO₂ (R-744)',
  'maintenance.charge': 'Charge (kg)',
  'maintenance.co2e': 'CO₂ equivalent on the plate (tonnes)',
  'maintenance.sealed': 'Labelled as hermetically sealed',
  'maintenance.residential': 'In a residential building',
  'maintenance.leakDetection': 'With a leak detection system',
  'maintenance.endedOn': 'No longer looked after since (optional)',
  'maintenance.unknown': 'Not known',
  'maintenance.yes': 'Yes',
  'maintenance.no': 'No',
  'maintenance.number': 'Type a number, such as 24.5.',
  'maintenance.facts': 'The appliance',
  'maintenance.next': 'What follows from the rules',
  'maintenance.service.no-rule':
    'Flie does not hold a rule for boilers at this site: it counts days only when the site’s region is recorded as Flanders or Brussels. If the region is missing, record it with the site.',
  'maintenance.service.brussels':
    'Brussels asks a periodic check at least every two years for gas boilers and gas water heaters, and every year for oil or solid fuel, whatever the power (decree of 21 June 2018, art. 2.2.1). Also a check when a gas water heater is placed or replaced and after each work on the combustion part. A gas or oil boiler that is placed or replaced also needs an EPB acceptance check within a month of first use (art. 2.1.1). The certificate goes to Brussels Environment within 30 days. The owner has the check done, or the tenant unless the written lease says otherwise. Flie counts a full service as the periodic check and a first inspection as the EPB acceptance: record them that way only when there is a certificate. Read in the version of November 2024; later changes were not checked.',
  'maintenance.service.unknown':
    'The interval depends on the fuel, and in Flanders also on the power. What decides here is not recorded.',
  'maintenance.service.no-interval':
    'The Flemish decree names no interval for gas or liquid fuel below 20 kW. The manufacturer’s instructions may.',
  'maintenance.service.no-visit':
    'A full service every {months} months. No full service or first inspection is recorded, so the next day is not known.',
  'maintenance.service.due':
    'A full service every {months} months: next on {due}, at the latest on {latest}. A later day within those three months does not move the following one.',
  'maintenance.service.dueBrussels':
    'A periodic check every {months} months: next by {due}. Brussels gives no extra months.',
  'maintenance.service.fromInspection':
    'Counted from the first inspection, as no full service is recorded.',
  'maintenance.service.source':
    'Flemish decree of 8 December 2006, art. 8 and 15. The customer must have it done; the interval depends on what is recorded here.',
  'maintenance.leak.unknown':
    'Whether and how often leak checks are due cannot be said: the kind of refrigerant, its CO₂ equivalent or charge, the seal or the building is not recorded, or a blend’s shares decide.',
  'maintenance.leak.none':
    'With what is recorded, Regulation (EU) 2024/573 asks for no periodic leak check.',
  'maintenance.leak.due': 'A leak check every {months} months: next by {due}.',
  'maintenance.leak.no-visit':
    'A leak check every {months} months. No check or installation is recorded, so the next day is not known.',
  'maintenance.leak.recheck':
    'A leak was repaired: certified staff check again by {date}, and not before 24 running hours.',
  'maintenance.leak.flanders':
    'Flanders asks more (VLAREM II, arts. 5.16.3.3 and 6.8.1.2) from 5 tonnes CO₂ equivalent of fluorinated gas, or 10 when the unit is labelled hermetically sealed. Measures to find and close a leak within 14 days; no top-up before the repair and a leak check; another check within a month, but not on the day of the repair. Leak loss at most 5% per calendar year. Above 10% two years in a row: out of service within 12 months, and written notice to the environmental enforcement division within 14 days. The cooling company warns the owner in writing when the loss is too high (VLAREL, art. 53/7). Air conditioning above 70 kW: an inspection every five years. These Flemish texts still cite the former EU regulation 517/2014.',
  'maintenance.leak.brussels':
    'Brussels asks more (decree of 29 November 2018) from 5 tonnes CO₂ equivalent of fluorinated gas, from 3 kg of a refrigerant in safety group A2L, A2, B2L, B2, A3 or B3, such as R-32, propane or ammonia, or with more than 10 kW of compressor power on one circuit. A visual check every month, and a leak check and maintenance every year (art. 5). Repair a leak as soon as possible, with HFCs within 14 days; check right after the repair and, with HFCs, again within a month, but not on the day of the repair (art. 6). HFC loss at most 5% per calendar year. Above 10% two years in a row: out of service and dismantled within 12 months, unless Brussels Environment grants an exception (art. 4). The permit may set more. A new heat pump in a heating system also needs an EPB acceptance check within a month of first use (decree of 21 June 2018, art. 2.1.1). Air conditioning above 12 kW needs an EPB inspection at least every 15 years, above 100 kW every 5 (art. 3.1.1). These thresholds are those of 2018; later changes were not checked.',
  'maintenance.leak.wallonia':
    'Wallonia may ask more than this EU regulation. Flie does not hold the Walloon rules for cooling: ask the Walloon administration.',
  'maintenance.leak.source':
    'Regulation (EU) 2024/573, art. 4 and 5. Records are kept five years at least (art. 7).',
  'maintenance.loss.year':
    'Relative leak loss in {year}: {percent} ({added} topped up on a charge of {charge}).',
  'maintenance.loss.atLeast':
    'Relative leak loss in {year}: at least {percent} ({added} topped up on a charge of {charge}). One top-up has no quantity.',
  'maintenance.loss.noCharge':
    'Refrigerant was topped up in {year}, but the leak loss cannot be worked out: the appliance’s charge is not recorded.',
  'maintenance.loss.perhaps':
    'Above 5% in {years}. Whether that limit applies here depends on the kind of refrigerant, its CO₂ equivalent or the seal, and that is not recorded or not certain.',
  'maintenance.loss.over5':
    'Above 5% in {years}, the highest loss allowed per calendar year. The cooling company tells the owner or manager so in writing and proposes measures.',
  'maintenance.loss.over5Brussels':
    'Above 5% in {years}, the highest loss allowed per calendar year.',
  'maintenance.loss.twice':
    'Above 10% in {years}, two calendar years in a row: the owner takes the installation out of service within 12 months of finding it, and tells the environmental enforcement division in writing within 14 days. That division can grant an exception on a reasoned request.',
  'maintenance.loss.twiceBrussels':
    'Above 10% in {years}, two calendar years in a row: the installation goes out of service and is dismantled within 12 months, unless Brussels Environment grants an exception. The 12 months run from the top-up that passed 10% in the second year.',
  'maintenance.loss.over100':
    'Above 100% loss in {years} with a charge over 30 kg: the owner reports that too, in writing within 14 days, to the environmental enforcement division.',
  'maintenance.loss.source':
    'All top-ups of the calendar year divided by the nominal charge (VLAREM II, art. 1.1.2; guide of Brussels Environment of 6 March 2025). Counts only what is recorded in Flie. Refrigerant taken out for a repair and put back is not a leak: leave it out. If the appliance has several circuits, work it out per circuit.',
  'maintenance.plan': 'Plan a work order',
  'maintenance.plan.title': '{task}: {name}',
  'maintenance.planned': 'Work order made for {date}.',
  'maintenance.openSite': 'Open the site',
  'maintenance.visits': 'Visits',
  'maintenance.visits.none': 'No visit recorded.',
  'maintenance.visit.addCertificate': 'Add the certificate itself',
  'maintenance.visit.add': 'Record a visit',
  'maintenance.visit.save': 'Record visit',
  'maintenance.visit.saved': 'Visit recorded.',
  'maintenance.visit.kind': 'What was done',
  'maintenance.visit.kind.first-inspection': 'First inspection before use',
  'maintenance.visit.kind.full-service': 'Full service',
  'maintenance.visit.kind.partial-service': 'Partial service or repair',
  'maintenance.visit.kind.installed': 'Installed or first filled',
  'maintenance.visit.kind.leak-check': 'Leak check',
  'maintenance.visit.kind.leak-repair': 'Leak repaired',
  'maintenance.visit.kind.refrigerant-added': 'Refrigerant added',
  'maintenance.visit.kind.refrigerant-recovered': 'Refrigerant recovered',
  'maintenance.visit.kind.taken-out': 'Taken out of service',
  'maintenance.visit.doneOn': 'Done on',
  'maintenance.visit.worker': 'Technician',
  'maintenance.visit.workerNumber': 'Technician’s recognition or certificate number',
  'maintenance.visit.companyNumber': 'Company’s recognition or certificate number',
  'maintenance.visit.reference': 'Where the certificate or report is kept',
  'maintenance.visit.quantity': 'Quantity (kg)',
  'maintenance.visit.reason': 'Reason',
  'maintenance.visit.gasOrigin': 'Origin of the refrigerant',
  'maintenance.visit.gasOrigin.new': 'New',
  'maintenance.visit.gasOrigin.recycled': 'Recycled',
  'maintenance.visit.gasOrigin.reclaimed': 'Reclaimed',
  'maintenance.visit.gasSource':
    'Name, address and certificate number of who recycled or reclaimed it',
  'maintenance.visit.findings': 'What was checked, found or done',
  'maintenance.visit.parts': 'Parts used',
  'maintenance.visit.reportBy':
    'Whoever did this visit reports it to the Flemish energy agency by {date}, in its own web application. Flie does not send it.',
  'maintenance.visit.reportByBrussels':
    'Send the certificate of this visit to Brussels Environment by {date}: through EPB-Desk, or by e-mail for solid fuel. Flie does not send it.',
  'maintenance.visit.markReported': 'Reported today',
  'maintenance.visit.reported': 'Noted as reported on {date}',
  'maintenance.visit.undoReported': 'Not reported after all',
  'maintenance.visit.copy': 'Print the owner’s copy',
  'maintenance.visit.copyMissing': 'Not recorded for the owner’s copy: {fields}.',
  'maintenance.remove': 'Remove',
  'maintenance.removeVisit': 'Remove {name}, {date}',
  'maintenance.confirmRemoveVisit':
    'Remove this visit? Only do this for a line recorded by mistake.',
  'maintenance.removeAppliance': 'Remove this appliance',
  'maintenance.confirmRemove':
    'Remove {name} and its visits? Only do this for an appliance recorded by mistake; otherwise fill in since when you no longer look after it. Refrigerant records are kept five years at least.',
  'maintenance.gone': 'This appliance is not in the register.',
  'maintenance.copy.title': 'Copy for the owner or manager of the installation',
  'maintenance.copy.company': 'Company',
  'maintenance.copy.missing': 'Not recorded: fill in by hand',
  'maintenance.copy.loss': 'Relative leak loss this calendar year, up to this visit',
  'maintenance.copy.note':
    'Made from what the company recorded. The relative leak loss counts only the top-ups that are in Flie, and uses the recorded charge.',
  'maintenance.error.future': 'Choose today or an earlier day.',
  'maintenance.error.kind':
    'An appliance with visits stays a boiler, or stays cooling. Remove the visits first.',
  'maintenance.error.full': 'This list is full. Remove lines you no longer need.',
  'energy.title': 'Evidence for the energy performance declaration',
  'energy.open': 'Energy performance evidence',
  'energy.back': 'Projects & sites',
  'energy.intro':
    'What your trades really used on this project, collected while the work goes on, for the client or their reporter. Flie calculates no energy performance, and this list does not prove that a requirement is met.',
  'energy.off':
    'The company does not collect energy performance evidence in Flie. An administrator can switch it on.',
  'energy.start': 'An energy performance reporter is involved',
  'energy.startHint':
    'Start the list when the client says that a declaration follows. Flie does not decide whether one is needed.',
  'energy.parts': 'What your trades do on this project',
  'energy.part.insulation': 'Insulation',
  'energy.part.glazing': 'Windows and glazing',
  'energy.part.heating': 'Heating',
  'energy.part.hot-water': 'Hot water',
  'energy.part.ventilation': 'Ventilation',
  'energy.part.sun-shading': 'Sun shading',
  'energy.part.solar-water-heater': 'Solar water heater',
  'energy.part.solar-panels': 'Solar panels',
  'energy.part.lighting': 'Lighting',
  'energy.product': 'Product: brand and type',
  'energy.thickness': 'Thickness (mm)',
  'energy.evidence': 'What shows it',
  'energy.evidenceNone': 'Nothing linked yet',
  'energy.linkFor': 'Link a record to {part}',
  'energy.choose': 'Choose…',
  'energy.noRecords':
    'Flie holds no delivery, booked material, work photo or accepted quotation line for this project yet.',
  'energy.unlink': 'Unlink',
  'energy.unlinkOne': 'Unlink {name}',
  'energy.gone': 'A linked record that Flie no longer holds',
  'energy.kind.delivery': 'Deliveries',
  'energy.kind.material': 'Booked material',
  'energy.kind.photo': 'Work photos',
  'energy.kind.quotation': 'Accepted quotation lines',
  'energy.one.delivery': 'Delivered',
  'energy.one.material': 'Booked',
  'energy.one.photo': 'Photo',
  'energy.one.quotation': 'Quoted, not proof of use',
  'energy.askedOn': 'Asked for on (optional)',
  'energy.givenOn': 'Handed over on (optional)',
  'energy.save': 'Save',
  'energy.saved': 'Saved.',
  'energy.unsaved': 'Save your changes before you print.',
  'energy.stale':
    'Somebody changed this list in the meantime. It was read again; make your change once more.',
  'energy.remove': 'Remove the list',
  'energy.confirmRemove':
    'Remove this list? The linked deliveries, material, photos and quotations stay where they are.',
  'energy.removed': 'List removed.',
  'energy.print': 'Print or save as PDF',
  'energy.preview': 'For the reporter',
  'energy.sheetTitle': 'What was used on {project}',
  'energy.sheetMade': 'Made by {company} on {date}',
  'energy.notRecorded': 'not recorded',
  'energy.noProduct': 'Product not recorded',
  'energy.sheetNote':
    'This sheet lists what the company recorded. It calculates no energy performance and does not prove that a requirement is met. The data sheets named here are files in Flie; send them along separately.',
  'energy.photoAlt': 'Photo of {name}, {date}',
  'energy.siteHint':
    'What the office keeps for the whole project about what was really used. Where nothing is linked yet, take a photo of the product and its label on the work order while it is still visible, and tell the office. This list does not prove that a requirement is met.',
  'energy.siteNone': 'The office keeps no such list for this site’s project.',
  'energy.photoTip':
    'Tip: photograph insulation and its label before it is covered. No rule in Flie asks for it, but afterwards nobody can see it.',
  'energy.workerPhoto': 'Does this work cover insulation? Photograph it and its label first.',
  'sickPay.title': 'Sick-pay refund: last day to send the certificate',
  'sickPay.intro':
    'A small construction company (PC 124, fewer than 20 workers for the RSZ) can get 94.81% of the guaranteed monthly wage of a sick manual worker back, if the certificate goes to its compensation office in time.',
  'sickPay.notKept': 'Nothing you type here is sent or kept. It is gone when you leave the page.',
  'sickPay.tooLarge':
    'Your company recorded 20 or more workers as its RSZ size class. The agreement does not apply to it, so there is no certificate to send for this refund.',
  'sickPay.sizeUnknown':
    'The refund exists only for companies with fewer than 20 workers by their RSZ size class. Your class is not recorded: check it with your social secretariat.',
  'sickPay.settings': 'Record your size class and compensation office in Company choices',
  'sickPay.absence': 'The absence',
  'sickPay.first': 'First day of the illness',
  'sickPay.case': 'What do you have?',
  'sickPay.case.certificate': 'A medical certificate',
  'sickPay.case.specialist': 'A certificate from a hospital doctor or a specialist',
  'sickPay.case.one-day': 'One day, without a certificate',
  'sickPay.when': 'When to send it',
  'sickPay.safe': 'Send it by {date}. This day is safe.',
  'sickPay.latest':
    'On the widest reading of the agreement the last day is {date}. Do not count on it.',
  'sickPay.passed': 'Weekend days and public holidays in between: {days}.',
  'sickPay.whyDays':
    'The agreement does not say whether the first day or a Saturday counts as a working day. The safe day counts both; the last day counts neither. Sundays and public holidays never count here. Your company’s own days off do count.',
  'sickPay.whyMonth':
    'With such a certificate the period is one month from the first day. The safe day is the day before the month is over.',
  'sickPay.oneDayNote':
    'Since 1 January 2026 a worker needs no certificate for the first day of an illness twice a calendar year (Act of 3 July 1978, art. 31). A company with fewer than 50 workers on 1 January may depart from this in a collective agreement or its work rules. Someone who falls ill during annual leave always needs a certificate (art. 31/2). If someone falls ill again within eight weeks after the previous illness, the guaranteed wage is not owed again, except for what is left of the 14 days or if a certificate proves another illness or accident (art. 52, § 2). The agreement still speaks of three reports a year, and whether one-day absences are still refunded was to be reviewed in April 2024. Check both with your office.',
  'sickPay.sizeBefore':
    'Your size class is recorded from {date}, after this first day. The class on the first day of the illness counts.',
  'sickPay.safeOver':
    'The safe day is over. Send it today and ask your office whether it is still in time.',
  'sickPay.latestOver':
    'Both days are over. Call your office: only it can say whether it still accepts the certificate.',
  'sickPay.calendar': 'Put the safe day in my calendar (.ics)',
  'sickPay.calendarNote': 'The calendar file names nobody and does not mention illness.',
  'sickPay.calendarSummary': 'Send the document to the compensation office',
  'sickPay.calendarText': 'Reminder made with Flie. Send it today and keep the confirmation.',
  'sickPay.noticeTitle': 'The report for one day without a certificate',
  'sickPay.noticeIntro':
    'The report is made in writing. Copy the text and add the worker’s national number yourself: Flie does not ask for it. Your office may have its own form.',
  'sickPay.name': 'Worker’s name',
  'sickPay.time': 'Which time this calendar year',
  'sickPay.time.first': 'First time',
  'sickPay.time.second': 'Second time',
  'sickPay.text': 'Text to copy',
  'sickPay.noticeText':
    'Report of an absence of one day because of illness, without a medical certificate\n(agreement of 20 April 2023, 179607/CO/124, art. 6, § 4)\n\nEmployer: {company}\nWorker: {name}\nNational number: …\nDay of illness: {date}\nThis calendar year: {time}',
  'sickPay.copy': 'Copy the text',
  'sickPay.copied': 'Copied. Flie keeps no copy.',
  'sickPay.copyFailed': 'Copying did not work. Select the text and copy it yourself.',
  'sickPay.where': 'Where to send it and what to check',
  'sickPay.office': 'Your compensation office: {office}',
  'sickPay.officeUnknown':
    'Your compensation office is not recorded. Employers who chose none can join Constructiv’s own service.',
  'sickPay.officeLink': 'Open the office’s page',
  'sickPay.sender.unknown':
    'Who sends the certificate is not recorded. Usually the company does it itself, not the social secretariat.',
  'sickPay.sender.company': 'Your company sends the certificate itself.',
  'sickPay.sender.secretariat':
    'Your social secretariat sends it: pass the certificate on at once.',
  'sickPay.checks': 'Check yourself',
  'sickPay.check.joined': 'The company joined the office before this illness.',
  'sickPay.check.contributions':
    'Social security and Constructiv contributions are paid, with no social debts, on the day of the refund.',
  'sickPay.check.unaltered':
    'Nothing on the certificate is changed or crossed out. If it is, ask for a duplicate.',
  'sickPay.check.extensions':
    'Every extension or relapse has its own certificate, and that is sent too.',
  'sickPay.check.confirmed': 'You received a confirmation from the office and keep it.',
  'sickPay.june': 'To change office, give notice by 30 June. The change takes effect on 1 January.',
  'sickPay.source':
    'Agreement of 20 April 2023 (179607/CO/124), made generally binding by royal decree of 21 July 2023. Advice only: Flie sends nothing and does not say that a refund is due. Not validated by a specialist.',
  'choices.sickPay.title': 'Sick-pay refund (PC 124)',
  'choices.sickPay.question': 'What is your company’s RSZ size class?',
  'choices.sickPay.size.unknown': 'Not known',
  'choices.sickPay.size.below-20': 'Fewer than 20 workers',
  'choices.sickPay.size.20-or-more': '20 or more workers',
  'choices.sickPay.sizeOn': 'Class known from',
  'choices.sickPay.office': 'Compensation office',
  'choices.sickPay.url': 'The office’s web page',
  'choices.sickPay.urlHint': 'Starts with https://. It becomes a link on the page.',
  'choices.sickPay.sender': 'Who sends the certificates?',
  'choices.sickPay.sender.unknown': 'Not recorded',
  'choices.sickPay.sender.company': 'We send them ourselves',
  'choices.sickPay.sender.social-secretariat': 'Our social secretariat',
  'choices.sickPay.law':
    'The refund exists for PC 124 companies with fewer than 20 workers by the RSZ’s size code, on the first day of the illness, that joined a compensation office beforehand (agreement 179607/CO/124, arts. 1 and 4). These facts are about your company only. Flie stores nothing about a sick worker.',
  'choices.sickPay.who':
    'Your social secretariat for the size class, and your compensation office.',
  'choices.sickPay.link': 'Open the page with the last day to send',
  'choices.partTime.title': 'Part-time workers: notice and deviations',
  'choices.partTime.question': 'Do you want to follow part-time schedules in Flie?',
  'choices.partTime.on': 'Yes: record who works part-time and show notice days and deviations',
  'choices.partTime.off': 'No',
  'choices.partTime.days': 'Working days of notice for a variable schedule',
  'choices.partTime.daysHint':
    'Copy the number from your work rules. The law says seven; a generally binding agreement can go down to three.',
  'choices.partTime.agreement': 'Agreement that shortens the seven days (number)',
  'choices.partTime.short':
    'Fewer than seven days needs a generally binding agreement. Fill in its number, or ask your social secretariat.',
  'choices.partTime.app': 'Do your work rules name Flie as the way workers get their schedule?',
  'choices.partTime.app.unknown': 'Not known',
  'choices.partTime.app.yes': 'Yes',
  'choices.partTime.app.no': 'No: we give a dated paper notice',
  'choices.partTime.what':
    'Per engagement: part-time with a fixed or variable schedule, the weekly hours and the reference period. Only administrators record and see it. It is in the worker’s data export and is deleted with the engagement. If you choose No later, it is hidden, not deleted.',
  'choices.partTime.law':
    'A variable schedule is notified in writing at least seven working days ahead (Act of 8 April 1965, art. 6, § 1, 1°), and departures from a part-time schedule are recorded (Programme Act of 22 December 1989, arts. 160 to 164). Flie only advises and refuses no plan. Not validated by a specialist.',
  'choices.partTime.link': 'Open the part-time page',
  'choices.teamWork.title': 'Team work on site (wage-tax exemption)',
  'choices.teamWork.question': 'Do you want to confirm in Flie who worked as a team on site?',
  'choices.teamWork.on': 'Yes: confirm teams and make the month list',
  'choices.teamWork.off': 'No',
  'choices.teamWork.what':
    'Per site and day: who worked together, on which task, for how many hours, whether someone is a student or learner, who confirmed it and when. No wage and no tax. Only administrators record and see it. It is in the worker’s data export and is deleted with the approved hours of that week. If you choose No later, it is hidden, not deleted.',
  'choices.teamWork.law':
    'An employer whose teams of at least two people work on site may keep back part of the wage tax, and keeps a list per month and worker (Income Tax Code 1992, art. 275/5, § 5; royal decree, annex IIIter, V/3). Being on the site at the same time does not prove team work (Antwerp Court of Appeal, 6 May 2025). Flie makes a draft, decides nothing and works out no amount. Not validated by a specialist.',
  'choices.teamWork.who': 'Your payroll office and your accountant.',
  'choices.teamWork.link': 'Open the page Team work on site',
  'partTime.back': 'Hours',
  'partTime.title': 'Part-time workers',
  'partTime.intro':
    'What the contract says, whether a variable schedule was published in time, and where the recorded hours differ from the plan.',
  'partTime.off': 'Your company does not follow part-time schedules in Flie.',
  'partTime.settings': 'Change this in Company choices',
  'partTime.terms': 'Who works part-time',
  'partTime.termsHint':
    'Copy this from the employment contract. Without it, nothing shows for the worker.',
  'partTime.nobody': 'Nobody is recorded as part-time in this period.',
  'partTime.clear': 'Remove',
  'partTime.clearOne': 'Remove the part-time contract of {name}',
  'partTime.worker': 'Worker',
  'partTime.choose': 'Choose a worker',
  'partTime.schedule': 'Schedule in the contract',
  'partTime.schedule.fixed': 'Fixed schedule',
  'partTime.schedule.variable': 'Variable schedule',
  'partTime.hours': 'Hours per week',
  'partTime.hoursHint': 'For example 24 or 19:20. At most 40.',
  'partTime.months': 'Months over which the hours are averaged (optional)',
  'partTime.monthsHint': 'As your work rules or an agreement say. At most 12.',
  'partTime.save': 'Save',
  'partTime.saved': 'Saved for {name}.',
  'partTime.cleared': 'Removed for {name}.',
  'partTime.badHours': 'Type the hours per week as 24, 24.5 or 24:30, at most 40.',
  'partTime.badPeriod': 'Choose a period of at most 31 days that ends after it starts.',
  'partTime.described': '{schedule}, {hours} hours per week.',
  'partTime.average': 'Averaged over {months} months.',
  'partTime.period': 'Period',
  'partTime.from': 'From',
  'partTime.to': 'To',
  'partTime.show': 'Show the schedule and hours of',
  'partTime.given': 'Was the schedule given in time?',
  'partTime.rule':
    'Notice: {days} full working days before the shift, Monday to Friday. Public holidays and your days off do not count. This is a careful way of counting.',
  'partTime.ruleAgreement':
    'Notice: {days} full working days before the shift, Monday to Friday, under the agreement you recorded ({agreement}). Public holidays and your days off do not count. This is a careful way of counting.',
  'partTime.app.yes':
    'You recorded that your work rules name Flie as the way workers get their schedule.',
  'partTime.app.no':
    'You recorded that your work rules do not name Flie. Publishing the plan is not the notice: give the dated notice below.',
  'partTime.app.unknown':
    'Check whether your work rules name Flie as the way workers get their schedule. If not, give the dated notice below.',
  'partTime.history':
    'Older published plans were deleted. The first dates here may be later than the real ones.',
  'partTime.lastDay': 'Last day for notice: {date}',
  'partTime.step.planned': 'Published on {date}: {hours}.',
  'partTime.step.changed': 'Changed on {date} to {hours}.',
  'partTime.step.cancelled': 'Taken off the plan on {date}.',
  'partTime.late': 'After the last day for notice.',
  'partTime.lateNote':
    'A worker may refuse hours that were not announced in time. If you cancel hours too late, the FPS Employment says they are still paid. Ask your social secretariat.',
  'partTime.noPlan': 'No published plan in this period.',
  'partTime.printNotice': 'Print the dated notice',
  'partTime.deviations': 'Where the hours differ from the plan',
  'partTime.compare': 'Planned: {planned}. Recorded: {recorded}.',
  'partTime.nothing': 'nothing',
  'partTime.noDeviations': 'No differences in this period.',
  'partTime.kind.same': 'Same hours as planned.',
  'partTime.kind.differs': 'Another number of work periods than planned.',
  'partTime.kind.not-planned': 'Worked without published hours.',
  'partTime.kind.not-recorded': 'No hours recorded. Was the worker absent?',
  'partTime.kind.running': 'Still working, or no stop recorded.',
  'partTime.startLater': 'Started {minutes} minutes later.',
  'partTime.startEarlier': 'Started {minutes} minutes earlier.',
  'partTime.endLater': 'Stopped {minutes} minutes later.',
  'partTime.endEarlier': 'Stopped {minutes} minutes earlier.',
  'partTime.origin.later': 'An entry reached Flie later than the moment itself.',
  'partTime.origin.correction': 'An entry was added in a review, not at the moment itself.',
  'partTime.voided': 'Entries taken out in a review: {count}.',
  'partTime.printPeriod': 'Print the file for this period',
  'partTime.form': 'Paper form or time record?',
  'partTime.formIntro':
    'Every difference from the schedule must be written on a control form. A time record may replace the form if all of this is true. Since 1 January 2024 an attendance registration under art. 24 of the Programme Act of 26 December 2022 may also replace it, but only if the data are in the NSSO database. Check it with your adviser.',
  'partTime.condition.times': 'It names the worker and shows each day’s start, end and breaks.',
  'partTime.condition.moment': 'Each entry is made at the moment itself.',
  'partTime.condition.consult': 'The worker and the inspector can see it.',
  'partTime.condition.kept': 'It is kept as long as the law asks: about five years.',
  'partTime.condition.union': 'The union delegation can check it, if you have one.',
  'partTime.keepNone':
    'No keeping period is set for time records in Flie. Set at least six years to stay above what the law asks.',
  'partTime.keepShort':
    'Flie deletes time records after {years} years. Set at least six years to stay above what the law asks.',
  'partTime.keepPlans':
    'Flie deletes old plans after {years} years, and then it can no longer show the deviations from them. Set at least six years for plans too, or print the file in time.',
  'partTime.keepLink': 'Open Settings',
  'partTime.printBlank': 'Print an empty control form',
  'partTime.source':
    'Work Rules Act of 8 April 1965, art. 6; Programme Act of 22 December 1989, arts. 157 to 169. Not checked by a specialist. Flie refuses no plan and does not judge the notice.',
  'partTime.print.noticeTitle': 'Notice of the work schedule',
  'partTime.print.head': '{company}. For {name}. Date of this notice: {date}.',
  'partTime.print.date': 'Date',
  'partTime.print.hours': 'Working hours',
  'partTime.print.sign': 'Signature of the employer: ____________________',
  'partTime.print.periodTitle': 'Part-time schedule and recorded hours',
  'partTime.print.periodHead':
    '{company}. Worker: {name}. Period: {from} to {to}. Printed on {date}.',
  'partTime.print.planned': 'Planned',
  'partTime.print.recorded': 'Recorded',
  'partTime.print.breaks': 'Breaks',
  'partTime.print.difference': 'Difference',
  'partTime.print.periodFoot':
    'Planned: the last plan published before the day began. Made with Flie from the company’s own records.',
  'partTime.print.blankTitle': 'Differences from the part-time schedule',
  'partTime.print.blankHead': 'Employer: {company}. Worker: ____________________',
  'partTime.print.start': 'Start',
  'partTime.print.end': 'End',
  'partTime.print.signature': 'Worker’s signature',
  'partTime.print.blankFoot':
    'Write each difference at the moment itself. The worker signs each line.',
  'planPartTime.title': 'Part-time workers with a variable schedule',
  'planPartTime.before': '{name}, {date}: publish by {last} to give notice in time.',
  'planPartTime.late':
    '{name}, {date}: the last day for notice was {last}. The worker may refuse this change.',
  'planPartTime.note': 'You can still publish. Notice days and deviations:',
  'teamWork.title': 'Team work on site',
  'teamWork.intro':
    'Say who worked together on a site and on which task. Flie then makes the month’s list for your payroll office.',
  'teamWork.draft':
    'Draft, not proof. Being on a site at the same time does not show team work. Your payroll office decides on the exemption, adds the pay and files.',
  'teamWork.off': 'Your company does not confirm team work in Flie.',
  'teamWork.open': 'Did they work as a team?',
  'teamWork.openHint':
    'Only approved weeks show. Change the names and minutes if the day was different.',
  'teamWork.noneOpen': 'Nothing left to answer for this month.',
  'teamWork.alone': 'Alone on a site according to Flie: {count}',
  'teamWork.aloneHint': 'Answer these only if someone without hours in Flie was part of the team.',
  'teamWork.answerTitle': '{date}, {site}',
  'teamWork.minutes': 'Minutes in the team (at most {max})',
  'teamWork.isLearner': 'Student, or learner in alternating training',
  'teamWork.partner': 'Was someone without hours in Flie part of the team?',
  'teamWork.partner.nobody': 'No',
  'teamWork.partner.manager': 'Yes: the manager worked along',
  'teamWork.partner.subcontractor': 'Yes: a subcontractor’s worker',
  'teamWork.whichTask': 'Which task did they do together?',
  'teamWork.outcome.team': 'They worked as a team',
  'teamWork.outcome.separate': 'Separate tasks',
  'teamWork.outcome.unsure': 'Not sure',
  'teamWork.needs':
    'For a team: at least two people, minutes within the approved time, and the task.',
  'teamWork.answers': 'Your answers',
  'teamWork.noAnswers': 'No answers for this month yet.',
  'teamWork.task': 'Team: {task}',
  'teamWork.member': '{name}, {hours} hours',
  'teamWork.learner': 'student or learner',
  'teamWork.employer.agency': 'agency worker',
  'teamWork.employer.other': 'other company',
  'teamWork.confirmed': 'Answered by {name} on {date}',
  'teamWork.removeOne': 'Remove the answer for {date}, {site}',
  'teamWork.removed': 'Answer for {date}, {site} removed.',
  'teamWork.saved.team': 'Team recorded for {date}, {site}.',
  'teamWork.saved.separate': 'Recorded as separate tasks for {date}, {site}.',
  'teamWork.saved.unsure': 'Recorded as not sure for {date}, {site}. These hours do not count.',
  'teamWork.verdict.unclear':
    'Not counted: the only second person works for another company or an agency. Ask your payroll office.',
  'teamWork.verdict.too-small': 'Not counted: a student or learner does not make the two.',
  'teamWork.verdict.changed':
    'Not counted: the approved hours changed or the week was reopened. Remove this answer and give it again after approval.',
  'teamWork.notApproved': 'A worker’s week is no longer approved. Approve it first.',
  'teamWork.moreThanWorked': 'The minutes are more than the approved time at this site.',
  'teamWork.noTime': 'A worker has no approved time at this site on this day.',
  'teamWork.list': 'The month’s list',
  'teamWork.listHint':
    'Only confirmed team hours count. The test: at least one third of the month’s working time in a team on site. The law also counts hours not worked for which you pay wages; Flie does not know them, and they can change the result.',
  'teamWork.hours': 'Team on site: {team} hours of {total} recorded hours',
  'teamWork.third': 'At least one third of the recorded hours.',
  'teamWork.belowThird': 'Below one third of the recorded hours.',
  'teamWork.unconfirmed': 'Together on a site, not confirmed: {hours} hours. Not counted.',
  'teamWork.unclearHours': 'Team with an unclear second person: {hours} hours. Not counted.',
  'teamWork.waiting': 'Waiting for approval: {hours} hours. Left out.',
  'teamWork.noTimeMonth': 'No recorded hours in this month.',
  'teamWork.download': 'Download the draft list (CSV)',
  'teamWork.downloadNote':
    'The columns for paid hours without work, pay, wage tax and hourly wage are empty for your payroll office. Paid hours without work have two columns: those in which the worker would have worked on a site, and the total. The list also asks for each worker’s full identity.',
  'teamWork.sites': 'Proof per site',
  'teamWork.proof.declared': 'Declaration of works: {reference}',
  'teamWork.proof.notRequired': 'Recorded as not required: {reason}',
  'teamWork.proof.none': 'No proof recorded. Add the declaration on the site’s page.',
  'teamWork.statement.title': 'Statement for the temporary agency',
  'teamWork.statement.hint':
    'The agency asks for the exemption for its workers itself. After the work it needs a statement from you, and must have it before it uses the exemption in its return. It holds only team work you confirmed above. Untick what does not belong on it.',
  'teamWork.statement.warning':
    'Sign only what you can prove, such as who worked with whom on which task, and keep that proof. You also need a written agreement with the agency about the exemption. It must say who pays the damage when you stated team work and cannot prove it. Flie does not check whether that agreement exists.',
  'teamWork.statement.line': '{date}, {name}, {site}: {hours} hours, {task}',
  'teamWork.statement.unclear':
    'Not ticked: without the agency’s worker, fewer than two of your own people were in this team. No text says whether that counts. Ask your payroll office or the agency before you tick it.',
  'teamWork.statement.nothing': 'No confirmed team work of this agency’s workers in this month.',
  'teamWork.statement.waiting': 'Hours in weeks that are not approved are not on it: {names}.',
  'teamWork.statement.noProof':
    'No declaration of works, or reason why none is needed, is recorded for: {sites}. The agency needs that proof per site.',
  'teamWork.statement.none': 'no declaration of works stated',
  'teamWork.statement.paper': 'Statement on work in a team in immovable property on location',
  'teamWork.statement.between': 'From {company} to {agency}, for {month}.',
  'teamWork.statement.declares':
    '{company} has established that these temporary agency workers actually carried out the work below at our company, in a team, as work in immovable property on location in the sense of art. 275/5, § 5 of the Income Tax Code 1992. The work has been done.',
  'teamWork.statement.date': 'Date',
  'teamWork.statement.worker': 'Agency worker',
  'teamWork.statement.site': 'Site',
  'teamWork.statement.task': 'Shared task',
  'teamWork.statement.hours': 'Hours',
  'teamWork.statement.total':
    '{name}: {team} hours in a team on site, of {total} hours recorded at our company this month through this agency.',
  'teamWork.statement.totalWaiting':
    'Some hours of this month are not approved yet and are not counted.',
  'teamWork.statement.proof':
    '{company} confirms that it is able to provide the proof that the conditions for working in a team in immovable property on location are met for this work.',
  'teamWork.statement.made': 'Made on {date}.',
  'teamWork.statement.sign': 'Name and signature for {company}:',
  'teamWork.statement.source':
    'Income Tax Code 1992, art. 275/5, § 5; royal decree implementing the Code, art. 95 4/2, for pay from 1 January 2025. The decree sets no form and does not name a signature; Flie adds one. The tax office’s 2021 circular counts the third of the hours per company the worker is sent to, so the total here is only for your company. An AI reading; no lawyer checked it. Flie keeps and sends no statement.',
  'teamWork.agency':
    'For agency workers, the agency asks for the exemption. They are not in this list; the statement the agency needs appears on this page when it has workers here in the month.',
  'teamWork.source':
    'Income Tax Code 1992, art. 275/5, § 5; royal decree implementing the Code, annex IIIter, V/3; Antwerp Court of Appeal, 6 May 2025, 2023/AR/1570. Not checked by a specialist. The minimum hourly wage of €17.64 is for 2026 and must not be used for 2027: that amount is adjusted on 1 January to the September health index and is not published yet.',
  'choices.customerPayments.title': 'Payments by customers',
  'choices.customerPayments.question':
    'Does the company follow in Flie what customers paid and which reminders were sent?',
  'choices.customerPayments.off': 'No: the accounts follow it elsewhere',
  'choices.customerPayments.on': 'Yes: administrators record payments and reminders per invoice',
  'choices.customerPayments.what':
    'Per issued invoice, the day and amount of each payment, the reminders, the kind of customer and whether the customer disputes it. A private customer’s payments are personal data. They are kept as long as payments to subcontractors. Switching it off hides everything and deletes nothing.',
  'choices.customerPayments.law':
    'After a first reminder, which is free, a consumer has at least fourteen calendar days before any costs may be asked (art. XIX.2, Economic Law Code). Flie shows that term and works out interest and costs only when you ask. A specialist has not reviewed this.',
  'choices.customerPayments.link': 'Open paid and late invoices',
  'choices.bankruptcy.title': 'Files for a bankruptcy',
  'choices.bankruptcy.question':
    'Does the company keep a file in Flie when a customer or subcontractor goes bankrupt?',
  'choices.bankruptcy.off': 'No: the office or the lawyer follows it elsewhere',
  'choices.bankruptcy.on': 'Yes: administrators keep the days and what is owed',
  'choices.bankruptcy.what':
    'The name of the bankrupt party, the days in the judgment, the trustee, what is still owed and when the office entered its claim. For a sole trader these are personal data. A closed file is kept as long as payments. Switching it off hides everything and deletes nothing.',
  'choices.bankruptcy.law':
    'A creditor enters its claim by the day the judgment sets (art. XX.155, Economic Law Code). Flie enters no claim and says nothing about priority, set-off or stopping the work. A specialist has not reviewed this.',
  'choices.bankruptcy.link': 'Open the files',
  'officePaper.print': 'Print',
  'officePaper.copy': 'Copy the text',
  'officePaper.copied': 'Copied',
  'officePaper.copyFailed': 'Copying did not work. Select the text yourself.',
  'officeReminder.late': '{count} customer invoices are late',
  'officeReminder.late.one': '1 customer invoice is late',
  'officeReminder.supplier': '{count} supplier invoices are due this week or overdue',
  'officeReminder.supplier.one': '1 supplier invoice is due this week or overdue',
  'officeReminder.inbox':
    'Nobody has looked for a week at the invoices waiting at the Peppol provider',
  'officeReminder.ask': '{count} quotations without an answer to ask about today',
  'officeReminder.ask.one': '1 quotation without an answer to ask about today',
  'officeReminder.claim': 'Bankruptcy: enter your claim by {day}',
  'officeReminder.claimPassed': 'Bankruptcy: the last day for your claim was {day}',
  'customerPayments.title': 'Paid and late invoices',
  'customerPayments.hint':
    'What customers paid on issued invoices, what is late and which reminders you sent.',
  'customerPayments.off':
    'This company does not follow customers’ payments in Flie. An administrator can switch it on under',
  'customerPayments.never':
    'You record what happened yourself, or confirm it from a bank file. Flie reads no bank account and sends no reminder. It works out interest and costs only when you ask.',
  'customerPayments.truncated': 'Only the newest 1,000 invoices are shown.',
  'customerPayments.group.late-more': 'More than 60 days late',
  'customerPayments.group.late-60': '31 to 60 days late',
  'customerPayments.group.late-30': '1 to 30 days late',
  'customerPayments.group.not-due': 'Not due yet',
  'customerPayments.group.no-day': 'Without a due day',
  'customerPayments.group.disputed': 'Disputed by the customer',
  'customerPayments.group.held': 'Only money that is held back',
  'customerPayments.group.overpaid': 'Paid too much',
  'customerPayments.group.settled': 'Paid',
  'customerPayments.noDayHint':
    'A business pays within 30 days of receiving the invoice when you agreed nothing, or of the delivery or work if that came later. You can agree up to 60 days (Act of 2 August 2002, art. 4).',
  'customerPayments.total': '{amount} in all',
  'customerPayments.stillOpen': '{amount} open',
  'customerPayments.held': '{amount} of this is held back until its release.',
  'customerPayments.over': '{amount} too much',
  'customerPayments.settled': 'Paid',
  'customerPayments.issued': 'issued {day}',
  'customerPayments.due': 'due {day}',
  'customerPayments.noDay': 'no due day',
  'customerPayments.gross': '{amount} with VAT',
  'customerPayments.credited': '{amount} credited',
  'customerPayments.reminded': 'Reminders sent: {count}, last on {day}.',
  'customerPayments.termRuns': 'The term of the first reminder runs up to and including {day}.',
  'customerPayments.termOver': 'The term of the first reminder ran up to and including {day}.',
  'customerPayments.open': 'Payment or reminder',
  'customerPayments.openNamed': 'Payment or reminder for {number}',
  'customerPayments.record': 'Record',
  'customerPayments.kind': 'What',
  'customerPayments.kind.payment': 'Payment by the customer',
  'customerPayments.kind.withheld': 'Part the customer paid to RSZ or the tax service',
  'customerPayments.kind.refund': 'Refund to the customer',
  'customerPayments.kind.reminder': 'Reminder sent',
  'customerPayments.withheldHint':
    'This part counts as paid: the customer paid it to the service on your behalf.',
  'customerPayments.day': 'Day',
  'customerPayments.amount': 'Amount in euro',
  'customerPayments.channel': 'Sent',
  'customerPayments.channel.post': 'by post',
  'customerPayments.channel.electronic': 'electronically',
  'customerPayments.save': 'Save',
  'customerPayments.saved': 'Saved.',
  'customerPayments.entries': 'Already recorded',
  'customerPayments.remove': 'Remove',
  'customerPayments.removeNamed': 'Remove: {entry}',
  'customerPayments.confirmRemove': 'Remove this? {entry}',
  'customerPayments.removed': 'Removed.',
  'customerPayments.customer': 'The customer',
  'customerPayments.customerKind': 'Kind of customer',
  'customerPayments.customer.unknown': 'Not chosen yet',
  'customerPayments.customer.consumer': 'Private person',
  'customerPayments.customer.business': 'Business',
  'customerPayments.customer.authority': 'Public authority',
  'customerPayments.disputedSince': 'Disputed since',
  'customerPayments.letter': 'Text of the reminder',
  'customerPayments.letterHint':
    'Check the text and send it yourself. The term assumes a letter posted today. Then record above that the reminder was sent. One you e-mail from Flie is recorded for you.',
  'customerPayments.clause': 'Penalty clause in your terms: amount and interest (optional)',
  'customerPayments.clauseHint':
    'If your terms have a penalty clause, the first reminder to a private person is complete only with the amount you will claim if they do not pay in time. It also names the work and the due day: add what is missing (art. XIX.2, § 3). Art. XIX.4 limits the amount; when in doubt, ask your adviser. Flie does not keep what you type here.',
  'customerPayments.letterUnknown':
    'Choose the kind of customer first. Until then the text follows the rules for a private person.',
  'customerPayments.letterDisputed':
    'The customer disputes this invoice. Settle that first; Flie proposes no reminder.',
  'customerPayments.none': 'No issued invoices yet.',
  'customerPayments.kept':
    'Payments and reminders go {years} years after the invoice and the last entry. The invoice itself stays.',
  'customerPayments.source':
    'Economic Law Code, arts. I.1, 9° and XIX.2 to XIX.4; Act of 2 August 2002, art. 4. Not checked by a specialist.',
  'customerPayments.failed': 'That did not work. Try again.',
  'customerPayments.error.switched-off':
    'Payments by customers are switched off under Company choices.',
  'customerPayments.error.stale-version':
    'Somebody else changed this meanwhile. Check it and try again.',
  'customerPayments.error.too-many-records': 'This invoice has the largest number of entries.',
  'customerPayments.error.not-after-today': 'The day cannot be after today.',
  'customerPayments.error.before-invoice': 'The day is before the invoice.',
  'customerPayments.doc.number': 'Company number {number}',
  'customerPayments.doc.subject': 'Reminder of invoice {number}',
  'customerPayments.doc.open':
    '{amount} is still open on our invoice {number}. It may have escaped your attention.',
  'customerPayments.doc.work': 'Work: {project}',
  'customerPayments.doc.issued': 'Date of the invoice: {day}',
  'customerPayments.doc.due': 'Due day: {day}',
  'customerPayments.doc.gross': 'Amount of the invoice: {amount}',
  'customerPayments.doc.paid': 'Already paid or credited: {amount}',
  'customerPayments.doc.held': 'Held back until its release, not asked now: {amount}',
  'customerPayments.doc.left': 'Still to pay: {amount}',
  'customerPayments.doc.reference': 'Your reference: {reference}',
  'customerPayments.doc.earlier': 'Earlier reminder: {days}.',
  'customerPayments.doc.term': 'You have up to and including {day} to pay.',
  'customerPayments.doc.clause':
    'If you do not pay within that term, we will also claim, under our terms: {clause}. Before that term ends we claim no costs, interest or compensation.',
  'customerPayments.doc.now': 'We ask you to pay this amount now.',
  'customerPayments.doc.account': 'Account: {account}, naming {number}.',
  'customerPayments.doc.noCosts': 'This reminder is free. We ask no interest and no costs in it.',
  'customerPayments.doc.crossed':
    'Did you pay meanwhile, or do you disagree with the invoice? Let us know.',
  'customerPayments.doc.sign': 'Kind regards,\n{company}',
  'followUps.title': 'Quotations without an answer',
  'followUps.hint':
    'Which quotations to ask about today, until when a price holds and why one was lost.',
  'followUps.group.ask': 'To ask about today',
  'followUps.group.expired': 'The price no longer holds',
  'followUps.group.waiting': 'Waiting for an answer',
  'followUps.group.lost': 'Refused',
  'followUps.version': 'version {number}',
  'followUps.sent': 'sent {day}',
  'followUps.refused': 'refused {day}',
  'followUps.holds': 'price holds up to and including {day}',
  'followUps.ask': 'ask again {day}',
  'followUps.open': 'Follow up',
  'followUps.openNamed': 'Follow up: {title}',
  'followUps.validUntil': 'The price holds until',
  'followUps.askAgainOn': 'Ask again on',
  'followUps.askIn': 'In {days} days',
  'followUps.holdsFor': 'Price holds {days} days after sending',
  'followUps.lostHint': 'Amounts include VAT and count each quotation’s newest version.',
  'followUps.reason': 'Why was it lost?',
  'followUps.reason.none': 'No reason given',
  'followUps.reason.price': 'Price',
  'followUps.reason.timing': 'Timing',
  'followUps.reason.other-contractor': 'Another contractor was chosen',
  'followUps.reason.postponed': 'The work was postponed',
  'followUps.reason.cancelled': 'The work was cancelled',
  'followUps.reason.no-answer': 'No answer ever came',
  'followUps.reason.other': 'Something else',
  'followUps.save': 'Save',
  'followUps.saved': 'Saved.',
  'followUps.message': 'Question to the customer',
  'followUps.messageHint': 'Copy the text into an email or message. Flie sends nothing by itself.',
  'followUps.none': 'No quotations waiting for an answer.',
  'followUps.stale': 'Somebody else changed this meanwhile. Open it again.',
  'followUps.failed': 'That did not work. Try again.',
  'followUps.doc.greeting': 'Hello,',
  'followUps.doc.question':
    'On {day} we sent you our quotation “{title}”. Have you been able to look at it?',
  'followUps.doc.holds': 'The price holds up to and including {day}.',
  'followUps.doc.noLonger':
    'The price held up to and including {day}. If you are still interested, we will gladly check it.',
  'followUps.doc.answer':
    'Do you have questions or want to change something? Let us know. A “no” helps us plan too.',
  'toPay.title': 'Supplier invoices to pay',
  'toPay.hint': 'What is still to pay, by due day, with the latest check beside it.',
  'toPay.never':
    'Flie pays nothing and never says that a payment may be made. It can make a file with transfers that you sign at your bank. Record here which invoice you paid.',
  'toPay.group.overdue': 'Overdue',
  'toPay.group.week': 'This week',
  'toPay.group.later': 'Later',
  'toPay.group.no-day': 'Without a due day',
  'toPay.group.credit': 'Credit notes to set off',
  'toPay.group.settled': 'Paid',
  'toPay.noDayHint':
    'No agreement on payment? Between businesses you then pay within 30 days of receiving the invoice, or of the delivery or work if that came later. If you pay later, the supplier can ask for interest and €40, even without a reminder (Act of 2 August 2002, arts. 4 to 6).',
  'toPay.total': '{amount} in all',
  'toPay.stillOpen': '{amount} open',
  'toPay.gross': '{amount} with VAT',
  'toPay.obligation':
    'The last check reported a duty to withhold. Open “Before you pay” for the amounts.',
  'toPay.openCredit':
    'Credit note {number} of this supplier still has {amount} to set off. Choose “Paid” under Supplier invoices to pay and link it before you pay the rest.',
  'toPay.notApproved': 'Not approved against its order yet.',
  'toPay.receipt':
    'Looks like a receipt a worker handed in: {day}, {amount}. Check that it isn’t paid twice.',
  'toPay.receiptRepaid':
    'Looks like a receipt a worker handed in: {day}, {amount}, paid back on {repaid}. Check that it isn’t paid twice.',
  'toPay.paid': 'Paid',
  'toPay.paidNamed': '{number} was paid',
  'toPay.source': 'Paid with',
  'toPay.source.payment': 'Payment of {day}, {amount} not linked yet',
  'toPay.source.credit': 'Credit note {number}, {amount} left',
  'toPay.source.day': 'A payment that is not in Flie',
  'toPay.paidOn': 'Paid on',
  'toPay.amount': 'Amount for this invoice, in euro',
  'toPay.amountHint': 'With VAT, and with what you withheld for RSZ or tax.',
  'toPay.save': 'Link',
  'toPay.saved': 'Linked.',
  'toPay.by.payment': '{amount} by the payment of {day}',
  'toPay.by.day': '{amount} paid on {day}',
  'toPay.by.credit': '{amount} by credit note {number}',
  'toPay.by.cancelled': 'The payment of {day} was cancelled later and does not count',
  'toPay.undo': 'Undo',
  'toPay.undoNamed': 'Undo: {link}',
  'toPay.confirmUndo': 'Undo this? {link}',
  'toPay.undone': 'Undone.',
  'toPay.none': 'No supplier invoices recorded yet.',
  'toPay.failed': 'That did not work. Try again.',
  'toPay.error.over-payment': 'That is more than is left of that payment.',
  'toPay.error.over-credit-note': 'That is more than is left on the credit note.',
  'toPay.error.over-invoice': 'That is more than is open on the invoice.',
  'toPay.error.already-settled': 'Somebody else linked this meanwhile. Reload the page.',
  'toPay.error.other-company': 'That belongs to another company.',
  'toPay.error.future': 'The day cannot be after today.',
  'interest.missing.commercial':
    'Flie does not know the rate for late payment between businesses from {day} yet. Type the official rate; everyone in the company then uses it.',
  'interest.missing.legal':
    'Flie does not know the legal rate of interest from {day} yet. Type the official rate; everyone in the company then uses it.',
  'interest.official': 'Look it up at FPS Finance',
  'interest.rate': 'Rate from {day}, in % a year',
  'interest.save': 'Save the rate',
  'interest.failed': 'That did not work. Try again.',
  'lateClaim.title': 'Interest and costs',
  'lateClaim.open': 'Work out interest and costs',
  'lateClaim.lastDay': 'Last day to pay',
  'lateClaim.lastDayHint':
    'This invoice has no due day. Without an agreement a business or public authority pays within 30 days of receiving the invoice, or of the work if that came later. Flie does not keep this day.',
  'lateClaim.rate': 'Interest in your terms, in % a year (optional)',
  'lateClaim.rateHint.business': 'Leave it empty to use the official rate.',
  'lateClaim.rateHint.consumer':
    'A private person owes only what your terms say, up to the official rate between businesses.',
  'lateClaim.compensation': 'Fixed compensation in your terms, in euro (optional)',
  'lateClaim.compensationHint':
    'Up to €20 for an open amount up to €150; €30 plus 10% of the part from €150 to €500; €65 plus 5% of the part above €500, and never more than €2,000. Flie lowers what is above that.',
  'lateClaim.fromReminder':
    'Our company is an SME and lets interest run from the day after the reminder',
  'lateClaim.wrong': 'Type an amount or a percentage, for example 100 or 8.5.',
  'lateClaim.failed': 'The rates could not be loaded. Reload the page.',
  'lateClaim.line': 'Interest at {rate}% on {amount}, {from} to {until} ({days} days)',
  'lateClaim.line.one': 'Interest at {rate}% on {amount}, {from} (1 day)',
  'lateClaim.costs.business': 'Fixed amount for recovery costs',
  'lateClaim.costs.consumer': 'Fixed compensation in our terms',
  'lateClaim.total': '{extra} on top, {total} in all today',
  'lateClaim.rateLowered':
    'The interest in your terms is above the most allowed for a private person. Flie used the official rate.',
  'lateClaim.costsLowered':
    'The compensation in your terms is above the most allowed for this amount. Flie used the maximum.',
  'lateClaim.check.business':
    'Check first that you did what the contract asks and that the customer has no valid reason for the delay. Compensation in your terms and higher costs, such as a lawyer’s, are not counted here.',
  'lateClaim.check.consumer':
    'You may ask this only if your terms say it, if they give the customer a similar right against you, and if the first reminder was complete. In doubt, ask your adviser.',
  'lateClaim.check.authority':
    'For public works the time to check your statement comes before the time to pay, so the last day to pay can be later than on the invoice.',
  'lateClaim.counted':
    'Simple interest, 365 days a year, from the day after the last day to pay. The day of a payment still counts. Payments lower the invoice first; money held back and credit notes bear no interest. The invoice itself does not change and Flie keeps nothing of this.',
  'lateClaim.source':
    'Act of 2 August 2002, arts. 5 and 6; Economic Law Code, arts. XIX.2 and XIX.4; rates published by FPS Finance. An AI reading of the official texts; no lawyer checked it.',
  'lateClaim.state.unknown-customer':
    'Choose above what kind of customer this is. The rules differ, so Flie works nothing out yet.',
  'lateClaim.state.disputed': 'The customer disputes this invoice. Settle that first.',
  'lateClaim.state.no-day': 'Type the last day to pay.',
  'lateClaim.state.not-late':
    'Nothing was paid late, so there is no interest and there are no costs.',
  'lateClaim.state.no-reminder':
    'Send a first, free reminder after the due day and record it above. Only after its term may you ask a private person for interest or costs.',
  'lateClaim.state.term-runs':
    'The term of the first reminder runs up to and including {day}. Until then you may ask no interest and no costs.',
  'lateClaim.state.no-terms':
    'Type what your terms ask for late payment. If they say nothing about it, ask your adviser what you can claim.',
  'lateClaim.letter': 'Text of the letter',
  'lateClaim.mail': 'Send this letter by e-mail',
  'lateClaim.doc.subject': 'Late payment of invoice {number}',
  'lateClaim.doc.open': 'Invoice {number} was payable by {day}. {amount} is still open.',
  'lateClaim.doc.late': 'Invoice {number} was payable by {day}. It was paid after that day.',
  'lateClaim.doc.reminded': 'We sent you a first reminder on {day}, and its term has ended.',
  'lateClaim.doc.basis.business':
    'We therefore ask for interest and a fixed amount for recovery costs (Act of 2 August 2002, arts. 5 and 6).',
  'lateClaim.doc.basis.consumer':
    'We therefore ask for what our terms provide for late payment, within the limits of art. XIX.4 of the Economic Law Code.',
  'lateClaim.doc.total': 'To pay on {day}: {amount}',
  'lateClaim.doc.runs': 'Interest goes on until the day you pay.',
  'held.interest': '{amount} interest at {rate}%, {from} to {until}',
  'held.doc.interest':
    'The fifteen days are over. Up to and including {day} we are also owed {amount} of interest at the legal rate, and it goes on until the release.',
  'bankFile.title': 'Payments from a bank file',
  'bankFile.hint':
    'Open the statement file of your bank and see which invoice each payment is for.',
  'bankFile.choose': 'Statement file of your bank',
  'bankFile.chooseHint':
    'A CODA file or a camt.053 file (XML). Your online banking can make one, or ask your bank. A CSV file works too, once you check its columns.',
  'bankFile.private':
    'The file stays on this device and is gone when you leave the page. Flie shows no account numbers and keeps none. Only a payment you record is stored, with its day and amount.',
  'bankFile.payments': 'Money that came in',
  'bankFile.found': 'Payments in the file: {count}. Fully recorded: {done}.',
  'bankFile.skipped':
    'Left out, because the bank had not booked them yet or turned a payment back: {count}.',
  'bankFile.none': 'No money came in according to this file.',
  'bankFile.noName': 'no name',
  'bankFile.noText': 'No message',
  'bankFile.invoice': 'For invoice',
  'bankFile.pick': 'Not for an invoice, or choose one',
  'bankFile.option': '{number} · {name} · {amount} open',
  'bankFile.match.number': 'The message names this invoice.',
  'bankFile.match.amount-and-name': 'Same amount and same name. Check it.',
  'bankFile.match.amount': 'Only the amount is the same. Check it.',
  'bankFile.match.name': 'Only the name is the same. Check it.',
  'bankFile.amount': 'Amount for this invoice, in euro',
  'bankFile.rest': '{amount} of this payment is not recorded yet.',
  'bankFile.record': 'Record',
  'bankFile.recordNamed': 'Record the payment {payment}',
  'bankFile.recorded': '{amount} recorded on {number}',
  'bankFile.typed': 'Somebody may have typed this payment already: see {number}.',
  'bankFile.reused': 'Somebody recorded this payment meanwhile. The list is up to date again.',
  'bankFile.problem.not-a-statement':
    'This is not a CODA, camt.053 or CSV file with column names. Ask your bank for one of these.',
  'bankFile.problem.damaged':
    'The file is not complete or its totals are wrong. Download it again from your bank.',
  'bankFile.problem.not-euro': 'The account in this file is not in euro.',
  'bankFile.problem.too-large': 'The file is larger than 10 MB. Download a shorter period.',
  'bankCsv.title': 'Which column is what?',
  'bankCsv.hint':
    'Every bank makes its CSV file in its own way. Flie chose columns by their names. Check them with the payments below.',
  'bankCsv.column.day': 'Day',
  'bankCsv.column.amount': 'Amount that came in',
  'bankCsv.column.payer': 'Name of the payer',
  'bankCsv.column.text': 'Message',
  'bankCsv.column.moreText': 'Second message',
  'bankCsv.column.currency': 'Currency',
  'bankCsv.column.status': 'Status',
  'bankCsv.noColumn': 'Not in the file',
  'bankCsv.nameless': 'Column {number}',
  'bankCsv.preview': 'Payments that came in with these columns: {count}. The first ones:',
  'bankCsv.unsigned':
    'This column has no negative amounts. If it also holds money that went out, do not go on: choose the column with only money that came in, or use a CODA or camt.053 file.',
  'bankCsv.noCurrency': 'Without a currency column, Flie reads every amount as euro.',
  'bankCsv.confirm': 'The columns are right',
  'bankCsv.problem.columns': 'Choose the columns with the day and the amount.',
  'bankCsv.problem.csv-day': 'Flie cannot read “{value}” as a day. Choose another column.',
  'bankCsv.problem.csv-amount':
    'Flie cannot tell which amount “{value}” is. Choose another column, or use a CODA or camt.053 file.',
  'paymentFile.title': 'Payment file for the bank',
  'paymentFile.hint': 'Tick the invoices you want to pay and make one file with all the transfers.',
  'paymentFile.never':
    'Flie pays nothing and sends nothing. You upload the file at your bank, check it there and sign it. Flie does not say that a payment may be made.',
  'paymentFile.from': 'Paid from',
  'paymentFile.payerName': 'Name of your account',
  'paymentFile.payerIban': 'Your account number (IBAN)',
  'paymentFile.payOn': 'Pay on',
  'paymentFile.invoices': 'Invoices',
  'paymentFile.read': 'Read account numbers from the suppliers’ invoice files',
  'paymentFile.readHint':
    'The XML files you received, for example through Peppol. They stay on this device. You can also type the numbers.',
  'paymentFile.readDone': 'Account numbers read from {found} of {count} files.',
  'paymentFile.fraud':
    'Flie keeps no account numbers. Is a number new or different from before? Call the supplier on a number you already know. Fraudsters send invoices with their own account.',
  'paymentFile.iban': 'Account number of the supplier (IBAN)',
  'paymentFile.amount': 'Amount in euro',
  'paymentFile.withhold':
    'The last check reported a duty to withhold. Type only what goes to the supplier; you pay the rest to RSZ or tax yourself.',
  'paymentFile.message': 'Message',
  'paymentFile.messageHint':
    'A structured reference such as +++090/9337/55493+++, or the number of the invoice.',
  'paymentFile.problem.name': 'The supplier has no name the bank can read.',
  'paymentFile.problem.iban': 'This account number is not complete or not right.',
  'paymentFile.problem.amount': 'Type an amount above zero and no more than is open.',
  'paymentFile.problem.message':
    'Type a message. A structured reference has to be exactly as on the invoice.',
  'paymentFile.none': 'No supplier invoices to pay.',
  'paymentFile.total': 'Invoices: {count}, {amount} in all',
  'paymentFile.make': 'Make the file',
  'paymentFile.after':
    'The file goes to your downloads and holds account numbers: delete it once the bank has it. When the bank has paid, record the payment as usual. The invoices stay open until then.',
  'paymentFile.made': 'File made with {count} transfers. Upload it at your bank and sign it there.',
  'paymentFile.failed': 'The file was not made. Check your connection and try again.',
  'paymentFile.filed': 'Already in a payment file for {day}: {amount}',
  'paymentFile.forget': 'That file was not used',
  'paymentFile.confirmForget':
    'Did nobody give this file to the bank? Flie then forgets it for all invoices in it.',
  'paymentFile.forgotten': 'Forgotten. The invoices can go into a new file.',
  'paymentFile.confirmTwice':
    'Already in an earlier file: {numbers}. If the bank has that file, you pay twice. Make a new file anyway?',
  'bankruptcy.title': 'Bankruptcy of a customer or subcontractor',
  'bankruptcy.hint': 'What is still owed and the last day to enter your claim.',
  'bankruptcy.off':
    'This company keeps no files about bankruptcies in Flie. An administrator can switch it on under',
  'bankruptcy.never':
    'Flie enters no claim. You do that yourself in the court’s register. Ask your lawyer about priority, set-off and stopping the work.',
  'bankruptcy.list': 'Files',
  'bankruptcy.none': 'No files.',
  'bankruptcy.kept': 'A file goes {years} years after it was closed. An open file stays.',
  'bankruptcy.add': 'Start a file',
  'bankruptcy.change': 'Change the file',
  'bankruptcy.partyKind': 'Who went bankrupt?',
  'bankruptcy.party.customer': 'Customer',
  'bankruptcy.party.subcontractor': 'Subcontractor',
  'bankruptcy.partyName': 'Name',
  'bankruptcy.companyNumber': 'Company number',
  'bankruptcy.judgmentOn': 'Day of the judgment',
  'bankruptcy.claimBy': 'Claim to enter by',
  'bankruptcy.claimByHint': 'Copy the last day from the judgment. Flie does not work it out.',
  'bankruptcy.enteredOn': 'Claim entered on',
  'bankruptcy.closedOn': 'File closed on',
  'bankruptcy.court': 'Court',
  'bankruptcy.trustee': 'Trustee and address',
  'bankruptcy.reference': 'Number of the claim',
  'bankruptcy.lines': 'What is still owed?',
  'bankruptcy.line': 'Line {number}',
  'bankruptcy.lineKind': 'Kind',
  'bankruptcy.kind.invoice': 'Invoice',
  'bankruptcy.kind.work': 'Work not invoiced',
  'bankruptcy.kind.material': 'Our material on site',
  'bankruptcy.kind.other': 'Something else',
  'bankruptcy.ownGoods':
    'Is this material still yours? Entering a claim does not get it back. A court action to reclaim it must be started before the trustee files the first report verifying the claims, or that right is lost (art. XX.194). That day is in the judgment and can come soon after the claim. Call your lawyer now.',
  'bankruptcy.description': 'Description',
  'bankruptcy.amount': 'Amount in euro',
  'bankruptcy.removeLine': 'Remove line',
  'bankruptcy.removeLineNamed': 'Remove line {number}',
  'bankruptcy.addLine': 'Add a line',
  'bankruptcy.addInvoices': 'Add this customer’s invoices ({count})',
  'bankruptcy.invoicesOpen': 'With what is still open according to Paid and late invoices.',
  'bankruptcy.invoicesFull':
    'With the full amount: Flie does not follow customers’ payments here. Take off what was already paid.',
  'bankruptcy.invoiceLine': 'Invoice {number}',
  'bankruptcy.addRemarks': 'Add open complaints about this subcontractor’s work ({count})',
  'bankruptcy.addRemarksHint':
    'They are added without an amount: fill in what the repair costs you, or leave it out.',
  'bankruptcy.remarkLine': 'complaint of {day}: {text}',
  'bankruptcy.remarks.subcontractor':
    'Open complaints about this subcontractor’s work: {count}. Change the file to add them.',
  'bankruptcy.remarks.customer':
    'Open complaints on this customer’s projects: {count}. They are not in the claim. Mention them to your lawyer.',
  'bankruptcy.save': 'Save',
  'bankruptcy.saved': 'Saved.',
  'bankruptcy.edit': 'Change',
  'bankruptcy.remove': 'Remove',
  'bankruptcy.confirmRemove': 'Remove the file of {name}?',
  'bankruptcy.removed': 'Removed.',
  'bankruptcy.paper': 'List for the claim',
  'bankruptcy.state.closed': 'Closed {day}',
  'bankruptcy.state.entered': 'Claim entered {day}',
  'bankruptcy.state.no-day': 'Last day still to fill in',
  'bankruptcy.state.open': 'Enter the claim by {day}',
  'bankruptcy.state.passed': 'The last day was {day}',
  'bankruptcy.judged': 'judgment of {day}',
  'bankruptcy.total': '{amount} in all',
  'bankruptcy.totalWithout': '{amount} in all, lines without an amount: {count}',
  'bankruptcy.noAmount': 'no amount yet',
  'bankruptcy.late':
    'A late claim shares only in what was not paid out yet, at your own cost. That right ends as soon as the creditors are called to the closing meeting, and as a rule at the latest one year after the judgment, around {day}. Call your lawyer now.',
  'bankruptcy.lateOver':
    'As a rule the right to a late claim ends one year after the judgment. That was around {day}. There are a few exceptions, for example if another court decided on your claim. Call your lawyer.',
  'bankruptcy.source':
    'Economic Law Code, arts. XX.155, § 1, XX.156, XX.165, second to fourth paragraphs, and XX.194. Not checked by a specialist.',
  'bankruptcy.vat':
    'You can sometimes get back the VAT on an invoice your customer will no longer pay. In a bankruptcy that right arises on the day of the judgment (royal decree no. 4, art. 3). Ask your accountant what to do.',
  'bankruptcy.doc.title': 'Claim in the bankruptcy of {name}',
  'bankruptcy.doc.creditor': 'Creditor',
  'bankruptcy.doc.ownNumber': 'Company number of the creditor',
  'bankruptcy.doc.partyNumber': 'Company number of the bankrupt party',
  'bankruptcy.doc.toComplete': '[to complete]',
  'bankruptcy.doc.attach':
    'To attach to the claim: the invoices, the order or quotation, and proof of the work and deliveries.',
  'bankruptcy.doc.state':
    'Also state in the claim your seat or home address, and any priority, mortgage or security. Without them the trustee can reject the claim or treat it as an ordinary one (art. XX.156). If a private person gave a personal guarantee, name them and their address in the claim or within three months of the judgment, or they are released.',
  'bankruptcy.failed': 'That did not work. Check the fields and try again.',
  'bankruptcy.error.switched-off': 'Files for a bankruptcy are switched off under Company choices.',
  'bankruptcy.error.stale-version':
    'Somebody else changed this file meanwhile. It is loaded again.',
  'bankruptcy.error.too-many-records': 'There are 500 files, the largest number.',
  'bankruptcy.error.not-after-today': 'This day cannot be after today.',
  'bankruptcy.error.before-judgment': 'A day is before the judgment.',
  'bankruptcy.error.company-number': 'That company number is not correct.',
  // After handover (BC64, BC65, BC68, BC76).
  'paper.print': 'Print',
  'records.error.off':
    'The company does not keep this in Flie. An administrator can switch it on under Settings, Company choices.',
  'records.error.full': 'The list is full. Remove something old first.',
  'records.error.future': 'This day cannot be in the future.',
  'records.error.order': 'The days are not in the right order.',
  'records.error.required': 'Something is missing. Check the form.',
  'records.unknown': 'Not known',
  'records.remove': 'Remove',
  'records.saved': 'Saved.',
  'records.removed': 'Removed.',
  'certificates.endsOn': 'Last day of the warranty',
  'acceptance.title': 'Acceptance and guarantee dates',
  'acceptance.hint':
    'Record when the work was accepted. Flie works out what follows as advice and decides nothing.',
  'acceptance.dates': 'Dates',
  'acceptance.public':
    'This is a public contract: its acceptances are recorded with the public contract and shown here.',
  'acceptance.takeOver': 'Take over the dates from the Breyne Act checklist',
  'acceptance.contractOn': 'Day the contract was signed',
  'acceptance.contractHint': 'Contracts signed from 1 September 2027 follow the new Civil Code.',
  'acceptance.count': 'Acceptances in the contract',
  'acceptance.count.one': 'One acceptance',
  'acceptance.count.two': 'Provisional and final',
  'acceptance.provisional': 'Provisional acceptance',
  'acceptance.final': 'Final acceptance',
  'acceptance.single': 'Acceptance',
  'acceptance.reserved': 'Were there reservations?',
  'acceptance.reserved.no': 'No, accepted without reservations',
  'acceptance.reserved.yes': 'Yes, accepted with reservations',
  'acceptance.reservations': 'Reservations',
  'acceptance.reservationsHint': 'Describe the work, not people.',
  'acceptance.guarantee': 'End of the contract’s guarantee',
  'acceptance.guaranteeHint': 'Take it from the contract. Flie does not guess it.',
  'acceptance.follows': 'What follows',
  'acceptance.law':
    'Sources: old Civil Code, art. 1792 and 2270; Civil Code, art. 7.4.56 and 7.4.57, for contracts from 1 September 2027; for public contracts the royal decree of 14 January 2013, art. 84; Breyne Act, art. 9. Advice, not checked by a specialist.',
  'acceptance.paper': 'Acceptance record',
  'acceptance.paperHint':
    'Print it, fill it in on site and sign it with the customer. It lists the open snags of the project.',
  'acceptance.paperKind': 'Kind of acceptance',
  'acceptance.until': 'until {date}',
  'acceptance.state.ended': 'Ended',
  'acceptance.state.soon': 'Ends soon',
  'acceptance.tenYears': 'Ten-year liability for the stability of the building',
  'acceptance.breyne': 'Final acceptance under the Breyne Act',
  'acceptance.breyneFrom': 'Not before {date}: a year after the provisional one',
  'acceptance.warranty': 'Warranty: {name}',
  'acceptance.ten.noDay': 'Record an acceptance to see until when.',
  'acceptance.ten.contract': 'Record the day of the contract: it decides which law applies.',
  'acceptance.ten.notYet': 'Runs from the final acceptance, which is not recorded.',
  'acceptance.ten.old':
    'Until {until}, counted from {from} on {start}. The old Civil Code does not say from which acceptance it runs: ask your adviser.',
  'acceptance.ten.new':
    'Defects that appear until {until}, counted from {from} on {start}. A claim can come until {claim}.',
  'acceptance.ten.public':
    'Until {until}, counted from the provisional acceptance on {start}, if the royal decree of 14 January 2013 applies (art. 84, § 2) and your contract documents set nothing else.',
  'acceptance.ten.publicNew':
    'The new Civil Code counts from the final acceptance, the royal decree from the provisional one. Ask your adviser which day counts.',
  'acceptance.ten.from.provisional': 'the provisional acceptance',
  'acceptance.ten.from.final': 'the final acceptance',
  'acceptance.ten.from.single': 'the acceptance',
  'acceptance.confirmRemove': 'Remove the recorded dates of this project?',
  'acceptance.doc.provisional': 'Record of provisional acceptance',
  'acceptance.doc.final': 'Record of final acceptance',
  'acceptance.doc.single': 'Record of acceptance',
  'acceptance.doc.contractor': 'Contractor: {name}',
  'acceptance.doc.client': 'Customer: {name}',
  'acceptance.doc.works': 'Works: {name}',
  'acceptance.doc.contract': 'Contract of: {date}',
  'acceptance.doc.visit': 'The parties visited the works together on {date}.',
  'acceptance.doc.without': 'The customer accepts the works without reservations.',
  'acceptance.doc.with': 'The customer accepts the works with these reservations:',
  'acceptance.doc.refused': 'The customer refuses the acceptance, because: {reason}',
  'acceptance.doc.repairBy': 'The contractor resolves the reservations by: {date}',
  'acceptance.doc.signClient': 'Signature of the customer',
  'acceptance.doc.signContractor': 'Signature of the contractor',
  'acceptanceRecords.title': 'Acceptance records',
  'acceptanceRecords.hint':
    'For the whole works, or per phase or building. A record does not change afterwards; remove a wrong one and make another. Flie gives it no legal effect.',
  'acceptanceRecords.none': 'No record yet.',
  'acceptanceRecords.whole': 'The whole works',
  'acceptanceRecords.record': 'Acceptance record as kept',
  'acceptanceRecords.open': 'Show the record',
  'acceptanceRecords.use': 'Use this day above',
  'acceptanceRecords.outcome': 'Result',
  'acceptanceRecords.outcome.without': 'Accepted',
  'acceptanceRecords.outcome.with': 'Accepted with reservations',
  'acceptanceRecords.outcome.refused': 'Refused',
  'acceptanceRecords.says.without': 'The customer accepts the works without reservations.',
  'acceptanceRecords.says.with': 'The customer accepts the works with these reservations:',
  'acceptanceRecords.says.refused': 'The customer refuses the acceptance, because:',
  'acceptanceRecords.paper': 'signed on paper, as the office recorded it',
  'acceptanceRecords.screen': 'signed on the screen',
  'acceptanceRecords.signedAt': 'Signed on {time}.',
  'acceptanceRecords.digest': 'Check code: {digest}',
  'acceptanceRecords.day': 'Day of the joint visit: {date}',
  'acceptanceRecords.visit': 'Day of the joint visit',
  'acceptanceRecords.new': 'Make a record',
  'acceptanceRecords.part': 'Phase or building',
  'acceptanceRecords.partHint': 'Leave it empty for the whole works.',
  'acceptanceRecords.reason': 'Reason of the refusal',
  'acceptanceRecords.snags': 'Open snags to name in the record',
  'acceptanceRecords.toSign': 'Sign on this screen',
  'acceptanceRecords.fromPaper': 'Save: signed on paper',
  'acceptanceRecords.noKey':
    'Signing on the screen needs the key that encrypts personal data. An administrator of the installation sets it.',
  'acceptanceRecords.check': 'Read this together, then sign',
  'acceptanceRecords.name': 'Name',
  'acceptanceRecords.privacy':
    'The company keeps both names and signatures encrypted with this project, as proof of the acceptance. An administrator can delete them.',
  'acceptanceRecords.missing': 'Both names and both signatures are needed.',
  'acceptanceRecords.back': 'Back to the form',
  'acceptanceRecords.confirmRemove':
    'Remove this record, with its signatures? This cannot be undone.',
  'afterSales.title': 'Complaints and repairs',
  'afterSales.hint': 'What customers report after handover, what happens next and by when.',
  'afterSales.off': 'The company does not keep complaints and repairs in Flie.',
  'afterSales.list': 'Reports',
  'afterSales.show': 'Show',
  'afterSales.show.open': 'Open',
  'afterSales.show.closed': 'Closed',
  'afterSales.show.all': 'All',
  'afterSales.late': 'Late',
  'afterSales.none': 'Nothing to show.',
  'afterSales.kept':
    'A closed report is deleted after {years} years, with its photos. An open one stays.',
  'afterSales.add': 'Record a report',
  'afterSales.reported': 'reported on {date}',
  'afterSales.repeat': 'Reported again',
  'afterSales.site': 'Site',
  'afterSales.site.none': 'Not in Flie: type the address',
  'afterSales.site.archived': '{name} (archived)',
  'afterSales.place': 'Address of the work',
  'afterSales.reportedOn': 'Reported on',
  'afterSales.reportedBy': 'Reported by',
  'afterSales.description': 'What is wrong',
  'afterSales.descriptionHint': 'Describe the work, not people.',
  'afterSales.basis': 'Who pays',
  'afterSales.basisHint': 'Your own decision: Flie does not say whether a guarantee applies.',
  'afterSales.basis.undecided': 'Not decided yet',
  'afterSales.basis.guarantee': 'Under guarantee',
  'afterSales.basis.paid': 'The customer pays',
  'afterSales.state': 'State',
  'afterSales.state.new': 'New',
  'afterSales.state.planned': 'Planned',
  'afterSales.state.waiting': 'Waiting for somebody',
  'afterSales.state.done': 'Solved',
  'afterSales.state.refused': 'Refused',
  'afterSales.closedOn': 'Closed on',
  'afterSales.nextStep': 'Next step',
  'afterSales.nextBy': 'Next step by',
  'afterSales.refusal': 'Why it was refused',
  'afterSales.repeatOf': 'The same defect as',
  'afterSales.repeat.none': 'A first report',
  'afterSales.employer': 'Subcontractor concerned',
  'afterSales.employer.none': 'None',
  'afterSales.supplier': 'Supplier concerned',
  'afterSales.supplierReference': 'The supplier’s case number',
  'afterSales.gone': 'This report no longer exists.',
  'afterSales.guarantee': 'Guarantee',
  'afterSales.guaranteeHint':
    'These are the days recorded for the project. Whether a guarantee applies depends on the defect and the contract: ask your adviser when in doubt.',
  'afterSales.fact.contract-within':
    'Reported before the end of the contract’s guarantee ({date}).',
  'afterSales.fact.contract-after': 'Reported after the end of the contract’s guarantee ({date}).',
  'afterSales.fact.ten-within':
    'Reported within ten years of the last recorded acceptance ({date}). That counts for defects that threaten the stability.',
  'afterSales.fact.ten-after':
    'Reported more than ten years after the last recorded acceptance ({date}).',
  'afterSales.fact.nothing': 'No acceptance or guarantee date is recorded for this work.',
  'afterSales.repeats': 'Reports of the same defect',
  'afterSales.facts': 'Facts',
  'afterSales.photos': 'Photos',
  'afterSales.photosHint': 'At most {count}. Show the defect, not people.',
  'afterSales.photoAlt': 'Photo {number}',
  'afterSales.confirmPhoto': 'Remove this photo?',
  'afterSales.repair': 'Repair',
  'afterSales.repairNoSite': 'Choose a site above to plan the repair in Flie.',
  'afterSales.archived': 'This site is archived. Restore it to plan work there.',
  'afterSales.restore': 'Restore the site',
  'afterSales.confirmRestore': 'Restore this site? Workers can be planned there again.',
  'afterSales.error.archived': 'The site or project is archived. Restore it first.',
  'afterSales.make': 'Make from this report',
  'afterSales.make.visit': 'A visit to the customer',
  'afterSales.make.order': 'A work order',
  'afterSales.make.snag': 'A snag',
  'afterSales.makeOn': 'Day',
  'afterSales.makeIt': 'Make it',
  'afterSales.made.visit': 'A visit is planned. See the site’s page.',
  'afterSales.made.order': 'A work order exists. See the site’s page.',
  'afterSales.made.snag': 'A snag is recorded. See the site’s page.',
  'afterSales.workTitle': 'Repair: {text}',
  'afterSales.snagPlace': 'Reported after handover',
  'afterSales.papers': 'Papers',
  'afterSales.paper': 'Paper',
  'afterSales.paper.receipt': 'Confirmation for the customer',
  'afterSales.paper.report': 'Visit report to sign',
  'afterSales.paper.letter': 'Letter to the subcontractor or supplier',
  'afterSales.removeTitle': 'Remove this report',
  'afterSales.removeHint': 'Its photos go too. A visit, work order or snag made from it stays.',
  'afterSales.confirmRemove': 'Remove this report and its photos?',
  'afterSales.doc.to': 'To: {name}',
  'afterSales.doc.customer': 'Customer: {name}',
  'afterSales.doc.place': 'Place: {place}',
  'afterSales.doc.reported': 'Reported on: {date}',
  'afterSales.doc.reference': 'Your reference: {reference}',
  'afterSales.doc.received':
    'We received your report. This confirmation does not say who is responsible or who pays.',
  'afterSales.doc.next': 'Next step: {step}, by {date}.',
  'afterSales.doc.found': 'Found on site: {text}',
  'afterSales.doc.done': 'Work done: {text}',
  'afterSales.doc.left': 'Still to do: {text}',
  'afterSales.doc.signCustomer': 'Signature of the customer',
  'afterSales.doc.signCompany': 'Signature of the company',
  'afterSales.doc.passOn':
    'The customer reported this defect to us. It concerns your work or product. Please look at it and tell us by {date} what you will do. We reserve all our rights.',
  'held.title': 'Money held back and guarantees',
  'held.hint':
    'What others hold of your company, what you hold of subcontractors, and when to ask for it back.',
  'held.list': 'Amounts',
  'held.project': 'Project',
  'held.project.all': 'All projects',
  'held.project.choose': 'Choose a project',
  'held.side': 'Whose money',
  'held.side.ours': 'Held of our company',
  'held.side.theirs': 'Held of a subcontractor',
  'held.sum': 'Still held: {amount}',
  'held.none': 'Nothing recorded.',
  'held.publicHint':
    'The guarantee of a public works contract stays with the public contract, on the project’s own card.',
  'held.add': 'Record an amount',
  'held.party': 'Other party',
  'held.partyHint': 'Who holds the money, or whose money you hold.',
  'held.form': 'Form',
  'held.form.money': 'Money held back',
  'held.form.bank-guarantee': 'Bank guarantee',
  'held.form.insurance': 'Guarantee insurance',
  'held.form.deposit': 'Money on deposit',
  'held.amount': 'Amount in euro',
  'held.amountWrong': 'Type an amount such as 1250,50.',
  'held.invoice': 'Held back from invoice',
  'held.invoiceHint':
    'The issued invoice that was not paid in full. Flie then leaves this amount out of a reminder.',
  'held.invoice.none': 'No invoice',
  'held.fromInvoice': 'Held back from invoice {number}',
  'held.rule': 'When it is released',
  'held.rule.contract': 'As the contract says',
  'held.rule.breyne': 'Breyne Act: half at each acceptance',
  'held.ruleHint':
    'For a contractor who meets the recognition requirements for these works and sells or builds a home for a private buyer (Breyne Act, art. 12). Otherwise a completion guarantee applies.',
  'held.condition': 'Condition in the contract',
  'held.conditionHint': 'For example: half at the provisional acceptance.',
  'held.conditionIs': 'Condition: {text}',
  'held.reference': 'Reference',
  'held.heldOn': 'Held since',
  'held.endsOn': 'Guarantee ends on',
  'held.endsOnHint': 'Only when the paper names a last day.',
  'held.ends': 'Ends on {date}',
  'held.left': 'Still held: {left} of {total}',
  'held.canAsk': 'You can ask for {amount} ({part}, recorded on {date}).',
  'held.breyneHint':
    'Royal decree of 21 October 1971, art. 3: the buyer releases each half within fifteen days of the request. After that, interest is due; the legal rate counts, and Flie shows it below each late request. Not checked by a specialist.',
  'held.releases': 'Requests to release',
  'held.releases.none': 'No request recorded.',
  'held.part': 'For',
  'held.part.provisional': 'provisional acceptance',
  'held.part.final': 'final acceptance',
  'held.part.other': 'another reason',
  'held.askedOn': 'Asked on',
  'held.asked': 'asked on {date}',
  'held.released': 'released on {date}',
  'held.releaseBy': 'due by {date}',
  'held.late': 'The fifteen days ended on {date} without a release.',
  'held.addRelease': 'Record the request',
  'held.releasedToday': 'Released today',
  'held.confirmRelease': 'Remove this request?',
  'held.letter': 'Request to release the guarantee',
  'held.letterHint': 'Print it, check it and send it yourself. Record the day you sent it above.',
  'held.change': 'Change the facts',
  'held.remove': 'Remove this amount',
  'held.confirmRemove': 'Remove this amount and its requests?',
  'held.error.above': 'The requests together are more than the amount held.',
  'held.error.below': 'The amount cannot be less than what was already asked.',
  'held.doc.to': 'To: {name}',
  'held.doc.works': 'Works: {name}',
  'held.doc.reference': 'Reference: {reference}',
  'held.doc.invoice': 'Invoice: {number}',
  'held.doc.ask': 'We ask you to release {amount} of the guarantee.',
  'held.doc.ask.provisional':
    'The provisional acceptance took place on {date}. We ask you to release {amount} of the guarantee.',
  'held.doc.ask.final':
    'The final acceptance took place on {date}. We ask you to release {amount} of the guarantee.',
  'held.doc.breyne':
    'Under article 3 of the royal decree of 21 October 1971 you give this release to the Deposit and Consignment Office within fifteen days of this request.',
  'held.doc.contract': 'The contract says: {text}',
  'contracts.title': 'Maintenance contracts',
  'contracts.hint':
    'Which contract renews by itself, and by when to remind the customer. Flie sends and renews nothing.',
  'contracts.list': 'Contracts',
  'contracts.none': 'No contract recorded.',
  'contracts.add': 'Record a contract',
  'contracts.site': 'Site',
  'contracts.site.choose': 'Choose a site',
  'contracts.label': 'What it covers',
  'contracts.labelHint': 'For example: yearly boiler service.',
  'contracts.reference': 'Contract number',
  'contracts.customer': 'Customer',
  'contracts.kind': 'Kind of customer',
  'contracts.kindHint':
    'The reminder and notice rules of art. VI.91 (Economic Law Code) protect consumers. Between businesses, a clause that renews by itself without a reasonable notice period is presumed unlawful (art. VI.91/5, 2°). For an association of co-owners, ask your adviser which rules apply.',
  'contracts.kind.consumer': 'Consumer',
  'contracts.kind.business': 'Business',
  'contracts.startsOn': 'Starts on',
  'contracts.endsOn': 'Ends on',
  'contracts.endsOnHint': 'Empty for a contract without an end.',
  'contracts.renewal': 'Renews by itself for this many months',
  'contracts.renewalHint': 'Empty when it does not renew by itself.',
  'contracts.objectBy': 'Last day the customer can object to the renewal',
  'contracts.objectByHint': 'Take it from the contract. Flie does not guess it.',
  'contracts.remindedOn': 'Customer reminded on',
  'contracts.notice': 'Notice after a renewal, in months',
  'contracts.endedOn': 'Stopped on',
  'contracts.endedOnHint': 'Only when the contract stopped for good.',
  'contracts.billingMonths': 'Invoiced every … months',
  'contracts.billingHint':
    'Counted from the start of the contract. Leave it empty when you make no invoices from here.',
  'contracts.price': 'Price per period, without VAT',
  'contracts.invoices': 'Invoices per period',
  'contracts.invoices.noPrice':
    'Fill in below how often you invoice and the price of one period. Then you can make the invoices here.',
  'contracts.invoices.hint':
    'The last twelve periods and the next one. Flie makes a draft; you check it and issue it.',
  'contracts.invoices.noProject':
    'An invoice belongs to a project. Put this site under a project first.',
  'contracts.invoices.noCustomer': 'Fill in the customer first.',
  'contracts.invoices.short': 'The contract stops before this period is over: check the price.',
  'contracts.invoices.period': '{from} to {to}',
  'contracts.invoices.draft': 'Draft',
  'contracts.invoices.open': 'No invoice',
  'contracts.invoices.make': 'Make a draft',
  'contracts.invoices.makeFor': 'Make a draft for {period}',
  'contracts.invoices.prepare': 'Make an invoice',
  'contracts.invoices.taxHint': 'One period costs {price} without VAT.',
  'draftInvoice.tax': 'VAT rate',
  'draftInvoice.chooseTax': 'Choose a VAT rate',
  'draftInvoice.customer': 'Customer on the invoice',
  'contracts.next.none': 'No end recorded',
  'contracts.next.remind': 'Remind the customer by {date}',
  'contracts.next.object': 'The customer can object until {date}',
  'contracts.next.ends': 'Ends on {date}',
  'contracts.next.renewed': 'Ended on {date}: record the renewal or the stop',
  'contracts.next.stopped': 'Stopped on {date}',
  'contracts.advice.unknown':
    'Record the kind of customer and the last day to object to see whether a reminder is needed.',
  'contracts.advice.duty':
    'Remind this consumer by {date} at the latest, on paper or by e-mail: fifteen days before the last day to object (Economic Law Code, art. VI.91, § 1/1).',
  'contracts.advice.unclear':
    'The duty to remind a consumer starts on 1 May 2027. The act does not say whether it already covers this renewal. Reminding by {date} is the careful choice; ask your adviser.',
  'contracts.advice.not-yet':
    'A reminder is not required yet: that duty starts on 1 May 2027. Reminding by {date} is still a good habit.',
  'contracts.advice.dayOff': 'That day is a weekend day or public holiday, so send it earlier.',
  'contracts.advice.sent': 'Reminded on {date}.',
  'contracts.advice.sentLate': 'Reminded on {date}, after that day.',
  'contracts.advice.notice':
    'After a renewal a consumer’s notice is two months at most (art. VI.91, § 2). This contract asks more.',
  'contracts.advice.clause':
    'A consumer’s contract needs the renewal clause in bold, in a box apart from the text, on the front of the first page (art. VI.91, § 1). Not checked by a specialist.',
  'contracts.remindedToday': 'Customer reminded today',
  'contracts.renewed': 'It renewed: new end {date}',
  'contracts.appliances': 'Appliances at this site',
  'contracts.appliances.none': 'No appliance recorded here.',
  'contracts.papers': 'Papers about the renewal',
  'contracts.papersHint':
    'Drafts from the recorded facts. Check and complete them, and send them yourself.',
  'contracts.paper': 'Paper',
  'contracts.paper.letter': 'Reminder to the customer',
  'contracts.paper.clause': 'Clause for the first page',
  'contracts.doc.title': 'Your contract will be renewed',
  'contracts.doc.about': 'Contract: {label}, number {reference}',
  'contracts.doc.renews':
    'This contract ends on {end}. It is then renewed by itself for {months} months, unless you object in time.',
  'contracts.doc.object': 'You can object until {object} at the latest, in this way: {how}',
  'contracts.doc.after':
    'After the renewal you can end the contract at any moment, without compensation, with the notice in the contract: {notice} months, and never more than two.',
  'contracts.change': 'Change the facts',
  'contracts.remove': 'Remove this contract',
  'contracts.confirmRemove': 'Remove this contract from Flie?',
  'handoverReminder.title': 'After handover',
  'handoverReminder.afterSales': 'Open complaints and repairs: {count}',
  'handoverReminder.afterSalesLate': 'Open complaints and repairs: {count}, of which late: {late}',
  'handoverReminder.guarantee': '{project}: the contract’s guarantee ends on {date}',
  'handoverReminder.warranty': '{project}: warranty {name} ends on {date}',
  'handoverReminder.held': 'Amounts held back that need attention: {count}',
  'choices.afterSales.title': 'Complaints and repairs after handover',
  'choices.afterSales.question': 'Does the company keep customers’ complaints and repairs in Flie?',
  'choices.afterSales.off': 'No: the office follows them elsewhere',
  'choices.afterSales.on': 'Yes: administrators record them in Flie',
  'choices.afterSales.what':
    'What is wrong and where, who reported it, photos, the next step, and the subcontractor or supplier concerned. Only administrators see it.',
  'choices.afterSales.law':
    'No text read asks a company to keep such a file. It holds personal data, so the company decides.',
  'choices.afterSales.link': 'Open complaints and repairs',
  'choices.afterSales.years': 'Years to keep a closed report',
  'choices.afterSales.yearsHint':
    'From 1 to 11. Older closed reports are deleted at night with their photos, also while this is off.',
  'office.empty': 'Not filled in',
  'office.number': 'This is not a number Flie can read.',
  'office.change': 'Change',
  'office.changeOne': 'Change {name}',
  'office.remove': 'Remove',
  'office.removeOne': 'Remove {name}',
  'office.confirmRemove': 'Remove {name}? This cannot be undone.',
  'office.saved': 'Saved.',
  'office.removed': 'Removed.',
  'office.print': 'Print',
  'office.dayOff': 'A weekend day or public holiday: check how your contract counts it.',
  'office.error.switched-off':
    'Your company does not record this in Flie. Turn it on under Company choices.',
  'office.error.stale-version':
    'Someone else changed this in the meantime. The form now shows the current version.',
  'office.error.too-many-records': 'The list is full. Remove lines you no longer need.',
  'office.error.too-many-photos': 'A file holds at most 20 photos.',
  'office.error.already-recorded': 'This is already recorded.',
  'office.error.unknown': 'Something you chose no longer exists. Load the page again.',
  'office.error.order': 'The days are in the wrong order.',
  'office.error.not-after-today': 'A day that already happened cannot be after today.',
  'office.error.not-allowed': 'Hire facts belong only to something hired or leased.',
  'office.error.one-of': 'Choose one place: a site or a vehicle.',
  'office.error.date': 'This day does not exist.',
  'office.error.storage-budget': 'The storage space for photos is full.',
  'office.error.demo-disabled': 'The demo stores no photos.',
  'office.reminder': 'The office has dates to look at:',
  'office.due.papers': 'Company papers that end or need notice: {count}',
  'office.due.tasks': 'Yearly tasks not ticked: {count}',
  'office.due.tools': 'Tools with a hire end or inspection day: {count}',
  'office.due.damage': 'Damage files the insurer waits for: {count}',
  'paperFiles.add': 'Add the paper itself',
  'paperFiles.choose': 'File for {name}',
  'paperFiles.open': 'Download {file} of {name}',
  'paperFiles.removeOne': 'Remove {file} of {name}',
  'paperFiles.confirmRemove': 'Remove this file of “{name}”? {file}. It is deleted for good.',
  'paperFiles.added': 'File added.',
  'companyPapers.title': 'Company papers',
  'companyPapers.hint':
    'Insurance, leases, recognition and contracts, with the day they end and the last day to give notice. Type the days from the paper: Flie works out no term.',
  'companyPapers.add': 'Add a paper',
  'companyPapers.changing': 'Change the paper',
  'companyPapers.renewing': 'Add the new paper',
  'companyPapers.renews':
    'Takes over from: {name}. The old paper stays in the list of past papers.',
  'companyPapers.kind': 'Kind of paper',
  'companyPapers.kind.insurance': 'Insurance',
  'companyPapers.kind.lease': 'Rent or lease',
  'companyPapers.kind.recognition': 'Recognition or registration',
  'companyPapers.kind.contract': 'Contract',
  'companyPapers.kind.permit': 'Permit',
  'companyPapers.kind.other': 'Other',
  'companyPapers.name': 'Name',
  'companyPapers.otherParty': 'Insurer, lessor or authority',
  'companyPapers.otherPartyHint': 'The company or service, not a person’s name.',
  'companyPapers.reference': 'Policy or contract number',
  'companyPapers.startsOn': 'Starts on',
  'companyPapers.endsOn': 'Ends on',
  'companyPapers.endsOnHint': 'Leave empty when it has no end.',
  'companyPapers.noticeBy': 'Last day to give notice',
  'companyPapers.noticeByHint': 'As the paper says.',
  'companyPapers.keptAt': 'Where the paper is kept',
  'companyPapers.sentTo': 'Copy sent to',
  'companyPapers.sentOn': 'Copy sent on',
  'companyPapers.closedOn': 'Closed on',
  'companyPapers.closedOnHint':
    'Once it is stopped or no longer needed. Flie then stops reminding.',
  'companyPapers.list': 'Papers',
  'companyPapers.none': 'No papers here.',
  'companyPapers.past': 'Closed or renewed papers: {count}',
  'companyPapers.renew': 'Renew',
  'companyPapers.mark.closed': 'Closed',
  'companyPapers.mark.renewed': 'Renewed',
  'companyPapers.mark.ended': 'Ended',
  'companyPapers.mark.noticePassed': 'Notice day passed',
  'companyPapers.mark.noticeSoon': 'Notice day soon',
  'companyPapers.mark.endsSoon': 'Ends soon',
  'companyPapers.noEnd': 'no end',
  'companyPapers.endsShown': 'ends on {date}',
  'companyPapers.noticeShown': 'notice by {date}',
  'companyPapers.keptShown': 'kept: {place}',
  'companyPapers.sentShown': 'Copy sent to {to} on {date}',
  'companyPapers.sentToHint': 'The company or office is enough; no private address.',
  'companyPapers.sentNoDay': 'Copy sent to {to}',
  'companyPapers.hadOld': 'Had the paper before this one: {to}. No copy of this one noted yet.',
  'companyPapers.sentToday': 'Sent today',
  'companyPapers.sentTodayTo': 'Copy sent today to {to}',
  'companyPapers.addCopy': 'Note a copy',
  'companyPapers.removeCopy': 'Remove the copy sent to {to}',
  'companyPapers.copies': 'Who asks for a copy of your insurance',
  'companyPapers.copies.tenYear':
    'Homes with ten-year liability: the certificate goes to the client and the architect before the work starts.',
  'companyPapers.copies.public':
    'Public works: proof of insurance within 30 days after the contract is concluded, and within 15 days when the client asks for it.',
  'companyPapers.copies.source':
    'Act of 31 May 2017, art. 12; Royal Decree of 14 January 2013, art. 24. Not checked by a specialist.',
  'officeYear.title': 'The office year',
  'officeYear.hint':
    'What comes back every year. Tick a line when it is done, with the day and where the proof is.',
  'officeYear.early': '{count} lines for {year} are due soon.',
  'officeYear.early.one': '1 line for {year} is due soon.',
  'officeYear.list': 'Lines for {year}',
  'officeYear.before': 'Back to {year}',
  'officeYear.after': 'On to {year}',
  'officeYear.line.replacement-days': 'Replacement days for public holidays',
  'officeYear.note.replacement-days':
    'For the public holidays of next year that fall on a Sunday or a day off. Your agreement or payroll office says how.',
  'officeYear.line.training-plan': 'Training plan',
  'officeYear.note.training-plan':
    'Not every company needs one. Ask your payroll office whether yours does and by when.',
  'officeYear.line.action-plan': 'Prevention action plan for next year',
  'officeYear.note.action-plan':
    'What the company will do about safety next year. Some small employers do not have to: ask your prevention adviser.',
  'officeYear.line.prevention-report': 'Yearly report on prevention',
  'officeYear.note.prevention-report':
    'About the year before, kept ready for an inspector. Some small employers do not have to: ask your prevention adviser.',
  'officeYear.source':
    'Code on well-being at work, art. I.2-9 and I.2-22. Flie does not know which lines your company owes. Not checked by a specialist.',
  'officeYear.where': 'Open the calendar',
  'officeYear.done': 'Done',
  'officeYear.not-needed': 'Not needed',
  'officeYear.open': 'To do',
  'officeYear.tick': 'Tick',
  'officeYear.tickOne': 'Tick {name}',
  'officeYear.untick': 'Undo',
  'officeYear.untickOne': 'Undo the tick of {name}',
  'officeYear.outcome': 'Outcome',
  'officeYear.doneOn': 'On',
  'officeYear.proof': 'Where the proof is',
  'officeYear.proofHint': 'A folder or place, not the proof itself.',
  'officeYear.add': 'Add your own yearly line',
  'officeYear.changing': 'Change your line',
  'officeYear.name': 'What to do',
  'officeYear.dueDay': 'Day of the month',
  'officeYear.dueMonth': 'Month',
  'officeYear.dueHint': 'Fill in both the day and the month, or neither.',
  'officeYear.day': 'Reminder day',
  'officeYear.dayOf': 'Reminder day of {name}',
  'officeYear.removeDay': 'Remove the day',
  'officeYear.removeDayOf': 'Remove the day of {name}',
  'officeYear.dayHint':
    'Your choice. Flie knows no day: ask your payroll office or prevention adviser. The Overview counts the line from 30 days before.',
  'officeYear.dayShown': 'Your day: {date}.',
  'officeYear.firstYear': 'First year',
  'officeYear.lastYear': 'Last year',
  'officeYear.noDay': 'No day given',
  'officeYear.dueShown': 'By {date}',
  'tools.title': 'Tools and hired machines',
  'tools.hint':
    'What the company owns or hires, where it is, and when it goes back or is inspected.',
  'tools.add': 'Add a tool or machine',
  'tools.changing': 'Change or move it',
  'tools.ownHint':
    'For something the company owns, the hire fields are not saved. Do not type the name of a person.',
  'tools.kind': 'Kind',
  'tools.kind.machine': 'Machine',
  'tools.kind.tool': 'Tool',
  'tools.kind.scaffold': 'Scaffold',
  'tools.kind.container': 'Container or site hut',
  'tools.kind.other': 'Other',
  'tools.name': 'Name',
  'tools.identifier': 'Serial or fleet number',
  'tools.site': 'At site',
  'tools.placeHint': 'A site or a vehicle, not both.',
  'tools.vehicle': 'In vehicle',
  'tools.placedOn': 'There since',
  'tools.place': 'Where',
  'tools.noPlace': 'no site or vehicle',
  'tools.ownership': 'Owned or hired',
  'tools.ownership.own': 'Our own',
  'tools.ownership.hired': 'Hired',
  'tools.ownership.leased': 'Leased',
  'tools.owner': 'Hired from',
  'tools.hiredOn': 'Hire starts on',
  'tools.hireEndsOn': 'Hire ends on',
  'tools.dayCost': 'Cost per day, without VAT',
  'tools.goneOn': 'Gone on',
  'tools.goneHint': 'The day it went back, was sold or was scrapped.',
  'tools.nextInspectionOn': 'Next inspection by',
  'tools.inspectionHint': 'The day the last report names. Flie works out none.',
  'tools.conformity': 'Declaration of conformity',
  'tools.conformity.yes': 'Declaration in the office',
  'tools.conformity.no': 'No declaration',
  'tools.conformity.unknown': 'Declaration not looked up',
  'tools.conformityPlace': 'Where the declaration is',
  'tools.onHire': 'Still on hire',
  'tools.nothingHired': 'Nothing is on hire.',
  'tools.sheet': '{company}: still on hire on {date}',
  'tools.soFar': 'So far',
  'tools.days': '{count} days',
  'tools.costHint':
    'Calendar days from the first hire day until today, times the cost per day. The hire company may count weekends, idle days and transport differently.',
  'tools.list': 'Tools and machines',
  'tools.none': 'Nothing here yet.',
  'tools.gone': 'Returned, sold or scrapped: {count}',
  'tools.goneShown': 'Gone on {date}',
  'tools.hirePassed': 'Hire end passed',
  'tools.hireSoon': 'Hire ends soon',
  'tools.inspectionPassed': 'Inspection day passed',
  'tools.inspectionSoon': 'Inspection soon',
  'tools.siteClosed': 'Still at a closed site',
  'tools.places': 'Where it was',
  'tools.places.one': 'Where {name} was',
  'tools.places.since': '{place}, since {date}',
  'tools.places.recorded': '{place}, entered on {date}',
  'tools.places.hint':
    'Newest first, at most 50 places. It shows sites and vehicles as the office entered them, never who moved it.',
  'tools.check.title': 'Check what is there',
  'tools.check.hint':
    'A list per site or vehicle to print and tick on the spot. Correct the register afterwards; nothing ticked on paper changes Flie.',
  'tools.check.choose': 'Choose a place',
  'tools.check.sheet': '{company}: {place}, {date}',
  'tools.check.there': 'There',
  'tools.check.remark': 'Remark',
  'tools.labels.title': 'Labels with a scan code',
  'tools.labels.hint':
    'Print, cut out and stick one on each tool. Scanning it with a phone opens that tool here, for an administrator who is signed in. Anyone else sees nothing about it. The label shows only the name and number.',
  'tools.labels.code': 'Scan code of {name}',
  'tools.labels.scanned': 'Scanned tool',
  'tools.labels.change': 'Change this tool',
  'tools.labels.unknown':
    'This tool is no longer in the register, or the label is from another installation.',
  'tools.hireShown': 'hire ends on {date}',
  'tools.inspectionShown': 'inspection by {date}',
  'workerItems.title': 'Things handed to workers',
  'workerItems.hint':
    'Protective equipment, keys, phones and tools a worker received, and what came back.',
  'workerItems.off': 'Your company does not record this in Flie.',
  'workerItems.add': 'Hand something over',
  'workerItems.changing': 'Change the line',
  'workerItems.worker': 'Worker',
  'workerItems.kind': 'Kind',
  'workerItems.kind.protective': 'Protective equipment',
  'workerItems.kind.clothing': 'Work clothes',
  'workerItems.kind.key': 'Key',
  'workerItems.kind.phone': 'Phone or tablet',
  'workerItems.kind.tool': 'Tool',
  'workerItems.kind.badge': 'Badge or card',
  'workerItems.kind.other': 'Other',
  'workerItems.name': 'What',
  'workerItems.nameHint': 'No sizes and nothing about health.',
  'workerItems.identifier': 'Serial or key number',
  'workerItems.quantity': 'How many',
  'workerItems.givenOn': 'Handed over on',
  'workerItems.returnedOn': 'Returned on',
  'workerItems.list': 'Who has what',
  'workerItems.none': 'Nobody has anything from the company.',
  'workerItems.left': 'Left on {date}, not everything is back',
  'workerItems.back': 'Returned today',
  'workerItems.backOne': 'Returned today: {name}',
  'workerItems.returned': 'Lines already returned: {count}',
  'workerItems.givenShown': 'handed over on {date}',
  'workerItems.returnedShown': 'returned on {date}',
  'workerItems.receipt': 'Receipt to sign',
  'workerItems.received': '{name} received from the company:',
  'workerItems.sign': 'Date and signature: ……………………………',
  'workerItems.source':
    'The employer provides protective equipment free of charge, and maintains and replaces it (Code on well-being at work, art. IX.2-3 and IX.2-20). Flie works out no deduction from a wage. Not checked by a specialist.',
  'mySigns.title': 'Check of the road signs',
  'mySigns.hint':
    'Look at the signs, lamps and barriers around the work, then tap what you saw. If something is dangerous, call your supervisor at once. Your name is kept with the check; your location is not.',
  'mySigns.waiting': 'Kept on this phone. It is sent once there is a signal.',
  'mySigns.at': '{answer}: {site}',
  'myTravel.title': 'Your travel kilometres',
  'myTravel.month': '{month}: {km} km',
  'myTravel.year': 'Counts towards a mobility day in {year}: {km} of {limit} km.',
  'myTravel.reached':
    'By these kilometres you have a right to a mobility day. Agree the day with your employer, by 31 March {next}.',
  'myTravel.hint':
    'What the office recorded for this month and last month, there and back. Is something wrong or missing? Tell the office.',
  'mySupplements.title': 'Your hours with a supplement',
  'mySupplements.hint':
    'What the office recorded for this month and last month. Two lines on one day can be about the same time, and then only one may count. Is something wrong or missing? Tell the office.',
  'myItems.title': 'What you received from the company',
  'myItems.number': 'number {number}',
  'myItems.hint':
    'This is what the office wrote down. Is something wrong, or did you hand it in? Tell the office.',
  'damage.title': 'Damage and theft',
  'damage.hint':
    'One file per event, with what the insurer asks: the facts, the amounts and photos.',
  'damage.never':
    'Do not name a suspect, and write nothing about anybody’s injury or health. An accident at work does not belong here.',
  'damage.add': 'Open a file',
  'damage.changing': 'Change the file',
  'damage.kind': 'What happened',
  'damage.kind.damage': 'Damage',
  'damage.kind.theft': 'Theft',
  'damage.kind.vandalism': 'Vandalism',
  'damage.kind.weather': 'Storm, water or other weather',
  'damage.kind.other': 'Other',
  'damage.happenedOn': 'Day it happened or was found',
  'damage.happenedAt': 'Time',
  'damage.place': 'Place',
  'damage.description': 'What was damaged or stolen, and how',
  'damage.descriptionHint': 'Facts only, no names.',
  'damage.site': 'Site',
  'damage.vehicle': 'Vehicle',
  'damage.tool': 'Tool or machine',
  'damage.policy': 'Policy',
  'damage.policyHint': 'From your company papers. Leave empty if there is none.',
  'damage.police': 'Number of the police report',
  'damage.claim': 'Claim number of the insurer',
  'damage.reportBy': 'Tell the insurer by',
  'damage.reportByHint': 'From the term in your policy.',
  'damage.reportedOn': 'Insurer told on',
  'damage.answerBy': 'Answer the insurer by',
  'damage.answerByHint': 'Empty it once you have answered.',
  'damage.estimated': 'Estimated damage',
  'damage.ownShare': 'Your own share (excess)',
  'damage.paid': 'Paid by the insurer',
  'damage.closedOn': 'Closed on',
  'damage.term': 'Count the term in your policy',
  'damage.termDays': 'Length of the term in the policy',
  'damage.termFrom': 'The day it starts',
  'damage.termEnds': 'Last day: {date}',
  'damage.termUse': 'Put it in the form',
  'damage.termUnit': 'Counted in',
  'damage.termUnit.days': 'Days',
  'damage.termUnit.hours': 'Hours',
  'damage.termAt': 'The time it starts',
  'damage.termEndsAt': 'Ends at {time} on {date}',
  'damage.termHint':
    'A term in days counts calendar days, the first one not counted. A term in hours counts every hour, also at night and on days off. The form keeps only the day, so remember the time yourself. Your policy decides how to count and when the term starts.',
  'damage.list': 'Files',
  'damage.none': 'No files.',
  'damage.noPolicy': 'no policy',
  'damage.closed': 'Closed',
  'damage.reportedShown': 'insurer told on {date}',
  'damage.next.report': 'Tell the insurer by {date}',
  'damage.next.answer': 'Answer the insurer by {date}',
  'damage.open': 'Photos and summary',
  'damage.photos': 'Photos',
  'damage.photoAdd': 'Add a photo',
  'damage.photoAlt': 'Photo {number} of the damage',
  'damage.photoRemove': 'Remove photo {number}',
  'damage.photoConfirm': 'Remove this photo? This cannot be undone.',
  'damage.photoSaved': 'Photo saved.',
  'damage.photoHint': 'At most 20, without recognisable people. They stay as long as the file.',
  'damage.summary': 'Summary for the insurer',
  'damage.summaryHint':
    'Made from what the office typed. Check it before you send it: Flie sends nothing.',
  'damage.letter.report': 'Letter: report to the insurer',
  'damage.letter.ask': 'Letter: ask about the claim',
  'damage.letterHint':
    'A draft from what you typed in this file. Fill in what is dotted and check it with your policy. Flie sends nothing.',
  'damage.doc.to': 'To: {name}',
  'damage.doc.policy': 'Policy number: {number}',
  'damage.doc.claim': 'Claim number: {number}',
  'damage.doc.report': 'We report the following to you. {what}: {happened}.',
  'damage.doc.items': 'Concerned: {names}.',
  'damage.doc.police': 'Number of the police report: {number}.',
  'damage.doc.estimated': 'We estimate the damage at {amount}. This is a first estimate.',
  'damage.doc.photos': 'Photos enclosed: {count}.',
  'damage.doc.confirm':
    'Please confirm that you received this report, and tell us the claim number and what else you need from us.',
  'damage.doc.told': 'On {date} we reported the following to you. {what}: {happened}.',
  'damage.doc.askNumber': 'We have no claim number yet. Please send it to us.',
  'damage.doc.askDecision':
    'Please tell us how far the claim is, what you still need from us, and when we can expect your decision.',
  'damage.doc.askRest':
    'You have paid {amount}. Please tell us how you worked out this amount, and whether another payment follows.',
  'damage.doc.sign': 'For the company:',
  'loads.title': 'Dangerous products in the van',
  'loads.hint': 'What is on board of each vehicle, with a list to print and keep in it.',
  'loads.never':
    'This is not a transport document. Flie does not compare the amounts with the limits of the road transport rules (ADR) and never says that a load is exempt. Ask your safety adviser or supplier.',
  'loads.noVehicle': 'Add a vehicle first.',
  'loads.noProduct': 'Add the product under Hazardous products first.',
  'loads.vehicle': 'Vehicle',
  'loads.add': 'Put a product on board',
  'loads.changing': 'Change the line',
  'loads.product': 'Product',
  'loads.packages': 'Packages',
  'loads.each': 'In each package',
  'loads.eachHint': 'As printed on the package, for example 0.75.',
  'loads.unit': 'Unit',
  'loads.unit.l': 'Litres',
  'loads.unit.kg': 'Kilograms',
  'loads.countedOn': 'Counted on',
  'loads.countedShown': 'counted on {date}',
  'loads.list': 'On board',
  'loads.none': 'Nothing is recorded for this vehicle.',
  'loads.amount': 'Amount',
  'loads.noTransport': 'Transport line not copied from the sheet',
  'loads.noSheet': 'No safety data sheet in Flie',
  'loads.sheet': 'Dangerous products on board',
  'loads.total': 'In all: {amounts}',
  'loads.sheetNote':
    'Typed by the office from the safety data sheets. Not a transport document, not compared with any limit.',
  'products.transport': 'Transport line (section 14)',
  'products.transportHint':
    'Copy what section 14 of the sheet says, such as the UN number and class, or that it is not classified. Flie checks nothing.',
  'leaving.items': 'Not returned yet: {items}.',
  'choices.workerItems.title': 'Things handed to workers',
  'choices.workerItems.question':
    'Does the office record in Flie what each worker received and returned?',
  'choices.workerItems.off': 'No: the office keeps it elsewhere',
  'choices.workerItems.on': 'Yes: the office records it per worker',
  'choices.workerItems.what':
    'Per thing: the worker, the kind, a name and number, how many, and the days it was handed over and returned. Administrators see it; workers see their own lines only if you also switch that on under what a worker’s phone shows. It is part of a worker’s data export and erasure. If you choose No later, the lines are hidden, not deleted.',
  'choices.workerItems.law':
    'The employer provides protective equipment free of charge, and maintains and replaces it (Code on well-being at work, art. IX.2-3 and IX.2-20). We found no text that asks for this list. Not checked by a specialist.',
  'choices.workerItems.link': 'Open the list',
  'choices.officeMail.title': 'Weekly office e-mail',
  'choices.officeMail.question':
    'Does Flie e-mail the company once a week when office dates need a look?',
  'choices.officeMail.off': 'No: the Overview shows them',
  'choices.officeMail.on': 'Yes: at most one e-mail a week',
  'choices.officeMail.what':
    'How many company papers, yearly tasks, tools and damage files need a look, and how many dossier documents, equipment inspections and recognitions end soon or have passed. Also waste removals without a receipt, open snags past their day, privacy requests and incidents to answer, whether settings changed since the draft privacy papers, passed terms given to a subcontractor or supplier, hazardous products and diisocyanate trainings to look at, dates of public tenders, dates in contracts with private customers, letters about vehicle fines and inspection visits. And late customer invoices, supplier invoices to pay, quotations to ask about, claims in a bankruptcy and receipts to pay back. Also creditors’ claims with a declaration still to send, maintenance for customers, wage category dates of starting workers, sites that soon need more toilets, guarantees that end, overdue repairs, amounts held back, maintenance contracts, installed devices to notify and written requests from workers to answer, and prevention plans or an external prevention service that end soon or ended. Collective agreements your company added that end soon or just ended too. Never how many certificates of sick workers wait: the Overview shows that. Numbers only, no names. It goes to the company’s own mailbox, and only when this installation can send e-mail.',
  'choices.officeMail.law': 'No law asks for this e-mail. The days are the ones the office typed.',
  'choices.officeMail.link': 'Open company papers',
  'officeRecords.save': 'Save',
  'officeRecords.cancel': 'Cancel',
  'officeRecords.change': 'Change',
  'officeRecords.changeOne': 'Change {what}',
  'officeRecords.remove': 'Remove',
  'officeRecords.removeOne': 'Remove {what}',
  'officeRecords.sure': 'Yes, remove',
  'officeRecords.removeSure': 'Yes, remove {what} for good',
  'officeRecords.saved': 'Saved.',
  'officeRecords.removed': 'Removed.',
  'officeRecords.off':
    'Your company does not keep this in Flie now. An administrator can switch it on.',
  'officeRecords.error.choice-off': 'An administrator has switched this off in the meantime.',
  'officeRecords.error.already-there':
    'This worker already has a line for that day or year. Change that line.',
  'officeRecords.error.stale-version':
    'Somebody changed this in the meantime. The new version is below; open it again.',
  'officeRecords.error.not-after-today': 'A date cannot be after today.',
  'officeRecords.error.before-first-day': 'A date is before the first sick day.',
  'officeRecords.error.before-sent': 'A date is before the day it was sent.',
  'officeRecords.error.before-asked': 'The answer is before the day it was asked.',
  'officeRecords.error.before-start': 'The last day is before the first.',
  'officeRecords.error.outside-training': 'A day of attendance is outside the training.',
  'officeRecords.error.required': 'A date or a name is missing. Fill in the earlier step first.',
  'officeRecords.error.past-period': 'This day is older than your company keeps this list.',
  'officeRecords.error.self': 'Somebody cannot be their own mentor.',
  'officeRecords.error.too-late': 'That eighteenth birthday is too far away. Check the year.',
  'sickList.title': 'Sick notes and refunds per worker',
  'sickList.intro':
    'Which certificate still has to go to the compensation office, and what has been refunded. Only administrators see this list, and each time somebody opens it is recorded.',
  'sickList.open': 'Open the list',
  'sickList.only':
    'This is health data. Flie asks for no illness, length, doctor or amount. Do not write those anywhere else in Flie either.',
  'sickList.add': 'Add a sick note',
  'sickList.change': 'Change a line',
  'sickList.firstHint':
    'An extension is a new line, with the first day of the new certificate. If someone falls ill again within eight weeks after the previous illness, the guaranteed wage is not owed again, except for what is left of the 14 days or if a certificate proves another illness or accident.',
  'sickList.kind': 'Kind of certificate',
  'sickList.sentOn': 'Sent on',
  'sickList.confirmedOn': 'Receipt confirmed on',
  'sickList.outcome': 'How did it end?',
  'sickList.outcomeOn': 'On',
  'sickList.outcome.open': 'Still open',
  'sickList.outcome.refunded': 'Refunded',
  'sickList.outcome.refused': 'Refused',
  'sickList.outcome.not-asked': 'No refund asked',
  'sickList.list': 'The list',
  'sickList.empty': 'Nothing is on the list yet.',
  'sickList.what': 'From {date}. {kind}',
  'sickList.done': '{outcome} on {date}.',
  'sickList.next.send': 'To send: safe until {safe}, at the latest {latest}.',
  'sickList.next.safeOver':
    'The safe day ({safe}) has passed. Send it now, at the latest {latest}.',
  'sickList.next.latestOver':
    'The last day ({latest}) has passed. Ask your compensation office whether it is still possible.',
  'sickList.next.confirm': 'Sent on {date}. Waiting for the confirmation of receipt.',
  'sickList.next.refund': 'Receipt confirmed on {date}. Waiting for the refund.',
  'sickList.oneDay':
    'One day without a certificate: {count} of {most} in {year}. Flie counts only what is recorded here as such.',
  'sickList.oneDayMore':
    'One day without a certificate: {count} already in {year}. The law allows {most} a year. A company with fewer than 50 workers on 1 January may depart from this in a collective agreement or its work rules. Ask your compensation office what this means.',
  'sickList.reminder': 'Sick notes still to send: {count}. The first is safe until {date}.',
  'sickList.source':
    'PC 124 agreement of 20 April 2023 (179607/CO/124), art. 6; Act of 3 July 1978, art. 31. The agreement does not define a working day, hence the two days. Not checked by a specialist.',
  'leaveDays.title': 'Leave: taken and left',
  'leaveDays.intro':
    'You type each worker’s holiday days for the year. Flie takes off the approved holiday and the building holiday.',
  'leaveDays.yearEnd':
    'Holiday of {year} is taken by 31 December. If illness or another case in the law makes that impossible, part of it can move: ask your payroll office.',
  'leaveDays.add': 'Holiday days of {year}',
  'leaveDays.days': 'Number of days in this year',
  'leaveDays.daysHint':
    'Take the number from your payroll office or holiday fund. Half a day is 0.5. Flie does not work this out.',
  'leaveDays.correction': 'Correction in days',
  'leaveDays.correctionHint':
    'Days taken outside Flie, such as 2. If Flie counts too many, for example for part-time work, use a minus sign.',
  'leaveDays.list': 'Overview of {year}',
  'leaveDays.empty': 'Nobody was engaged by your company in this year.',
  'leaveDays.left': 'Days left: {days}',
  'leaveDays.over': 'Days taken too many: {days}',
  'leaveDays.none': 'No number typed yet',
  'leaveDays.taken': 'Approved holiday {approved}, building holiday {closure}.',
  'leaveDays.sum':
    'Typed: {days}, less approved holiday {approved}, building holiday {closure} and correction {correction}.',
  'leaveDays.leaves': 'Leaves on {date}. Your payroll office settles the holiday.',
  'leaveDays.how':
    'Approved holiday counts even if it is still to come. Weekends, public holidays and rest days do not count, part of a day counts as half a day, and a day counts only once. Absences you put in the plan yourself do not count.',
  'leaveDays.source':
    'Royal decree of 30 March 1967, arts. 64 and 66. Flie knows no status, working pattern or earned days. Not checked by a specialist.',
  'trainings.title': 'Trainings and refunds',
  'trainings.intro':
    'Which training, who was there, and how far the request to Constructiv is. Flie sends nothing.',
  'trainings.extension':
    'The amounts and conditions were read on {date}. The agreement behind them runs until 31 December 2026 and an extension is not confirmed. Check them on Constructiv’s site.',
  'trainings.add': 'Add a training',
  'trainings.change': 'Change a training',
  'trainings.name': 'Training',
  'trainings.provider': 'Who gives the training?',
  'trainings.kind': 'Kind according to Constructiv',
  'trainings.kindHint':
    'Decides which refund Flie shows. Choose “No refund” for any other training.',
  'trainings.kind.in-company': 'In the company',
  'trainings.kind.weekday': 'At a centre, on a weekday',
  'trainings.kind.winter': 'Winter training',
  'trainings.kind.saturday': 'On Saturday',
  'trainings.kind.evening': 'In the evening',
  'trainings.kind.other': 'No refund',
  'trainings.formal': 'Formal or informal',
  'trainings.formalHint':
    'Formal: by a trainer, away from the workplace. Informal: learned on the job.',
  'trainings.formal.yes': 'Formal',
  'trainings.formal.no': 'Informal',
  'trainings.startsOn': 'First day',
  'trainings.endsOn': 'Last day',
  'trainings.planned': 'Expected number of people',
  'trainings.plannedHint': 'For the yearly plan: a number, no names.',
  'trainings.refund': 'Refund by Constructiv',
  'trainings.planSentOn': 'Training plan sent on',
  'trainings.planApprovedOn': 'Training plan approved on',
  'trainings.proof': 'Where is the proof of attendance?',
  'trainings.proofHint': 'Only the place or the reference, for example “folder trainings 2026”.',
  'trainings.askedOn': 'Refund asked on',
  'trainings.outcome': 'Constructiv’s answer',
  'trainings.outcome.open': 'No answer yet',
  'trainings.outcome.received': 'Refunded',
  'trainings.outcome.refused': 'Refused',
  'trainings.outcomeOn': 'Date of the answer',
  'trainings.attendance': 'Who was there?',
  'trainings.nobody': 'Nobody added yet.',
  'trainings.day': 'Day',
  'trainings.hours': 'Hours',
  'trainings.attend': 'Add this person',
  'trainings.attendNeeds':
    'Choose a worker and a day, and type a quarter of an hour up to 12 hours.',
  'trainings.list': 'Trainings',
  'trainings.empty': 'There are no trainings yet.',
  'trainings.when': 'When',
  'trainings.state.none': 'Without a refund.',
  'trainings.state.toAsk': 'Refund not asked yet.',
  'trainings.state.asked': 'Refund asked on {date}.',
  'trainings.state.received': 'Refunded on {date}.',
  'trainings.state.refused': 'Refused on {date}.',
  'trainings.remark.plan-not-sent':
    'No training plan was sent. Without a plan Constructiv pays no refund.',
  'trainings.remark.plan-not-approved': 'The training plan is not approved yet.',
  'trainings.remark.after-agreement':
    'This training runs past 31 December 2026. Ask Constructiv whether the refund still exists then.',
  'trainings.remark.winter-dates': 'A winter training falls between 1 December and 31 March.',
  'trainings.remark.no-proof': 'It does not say where the proof of attendance is.',
  'trainings.remark.too-short':
    'Under 4 hours: {names}. There is then usually no refund. Exceptions: digital training from 2 hours, and training of at least 8 hours in parts of at least 2 hours (agreement, arts. 20, 28 and 34).',
  'trainings.remark.over-most':
    'More than 140 hours on weekdays and in the company, between 1 September and 31 August: {names}.',
  'trainings.remark.over-winter':
    'More than 160 hours of winter training this winter; Constructiv pays for at most 160: {names}.',
  'trainings.remark.over-evening':
    'More than 40 hours of evening training between 1 September and 31 August; Constructiv pays for at most 40: {names}.',
  'trainings.printClaim': 'Print the claim list',
  'trainings.printClaimOne': 'Print the claim list of {title}',
  'trainings.claimTitle': 'Training: list for the refund',
  'trainings.claimPlan': 'Training plan approved on {date}.',
  'trainings.claimNoPlan': 'Training plan: not approved yet.',
  'trainings.claimHours': 'Total: {hours} hours.',
  'trainings.claimAmount': 'Total: {hours} hours. At {rate} an hour that is {amount}.',
  'trainings.claimProof': 'Proof of attendance: {proof}',
  'trainings.claimNote':
    'Made with Flie from what the company typed. Rate per hour read on {date}, extension not confirmed. Constructiv decides.',
  'trainings.year': 'Per worker in {year}',
  'trainings.yearHours':
    'Training days: {days}. Hours: {hours}, of which formal {formal} and informal {informal}.',
  'trainings.yearEmpty': 'No training hours in this year.',
  'trainings.days':
    'Flie counts 8 hours as a day. If your company has at least 20 workers, a full-time PC 124 manual worker has a right to 3 training days in 2026, 3.5 in 2027, 4 in 2028, 4.5 in 2029 and 5 from 2030 (agreement of 26 June 2023, art. 17). Part-time work, or work for part of the year, gives fewer. With 10 to 19 workers it is 1 day. Ask your payroll office what applies to you and to your office staff.',
  'trainings.plan': 'Draft of the yearly plan',
  'trainings.planIntro':
    'From 20 workers a company makes a training plan each year by 31 March, with advice from the works council or trade union delegation, or otherwise the workers. The draft gives numbers, not names.',
  'trainings.printPlan': 'Print the draft for {year}',
  'trainings.planTitle': 'Training plan {year} (draft)',
  'trainings.planGroups': 'Attention to groups at risk, such as workers aged 50 and over:',
  'trainings.planAdvice': 'Advice asked from, and on:',
  'trainings.planNote': 'Draft made with Flie. Fill in the blanks and have it checked.',
  'trainings.source':
    'PC 124 agreement of 26 June 2023, arts. 17, 20, 21, 28, 34, 36, 38, 41 and 43; the sites of Constructiv and FPS Employment, read on 24 December 2026. Constructiv does not pay while your company owes it money. The €25 rate applies only if the hours stay under the minimum for paid educational leave (art. 38). For evening or Saturday training the worker must also qualify for the premium: complete the whole course successfully and, in the evening, at least 4 hours each time (agreement 181720, arts. 5 and 7). Put the training plan to the union delegation first; without one, each manual worker gets the draft and 10 working days for remarks (agreement 181722). Until when a refund can be asked was not found. Not checked by a specialist.',
  'apprentices.title': 'Apprentices and young workers',
  'apprentices.intro':
    'Record who the mentor is, when there is school and how long the agreement runs. The plan then says when something does not fit.',
  'apprentices.add': 'Add somebody',
  'apprentices.change': 'Change the details',
  'apprentices.kind': 'Kind',
  'apprentices.kind.alternating': 'Apprentice (school and work)',
  'apprentices.kind.student': 'Student',
  'apprentices.kind.young-worker': 'Young worker',
  'apprentices.mentor': 'Mentor at work',
  'apprentices.mentorNone': 'No mentor recorded',
  'apprentices.mentorIs': 'Mentor: {name}',
  'apprentices.startsOn': 'First day of the agreement',
  'apprentices.endsOn': 'Last day of the agreement',
  'apprentices.schoolDays': 'School days',
  'apprentices.schoolOn': 'School on {days}',
  'apprentices.adultOn': 'Eighteenth birthday, only if it is still ahead',
  'apprentices.adultHint':
    'With it the plan shows the rules for minors. Flie clears the date once it has passed.',
  'apprentices.list': 'Who is recorded',
  'apprentices.empty': 'Nobody is recorded yet.',
  'apprentices.from': '{kind}, from {from}',
  'apprentices.period': '{kind}, from {from} to {to}',
  'apprentices.minorUntil': 'A minor until {date}',
  'apprentices.endsSoon': 'The agreement ends on {date}. Agree on what comes next.',
  'apprentices.know': 'Good to know',
  'apprentices.know.minor':
    'Under 18: at most 8 hours a day and 40 hours a week, no work on Sunday, on a public holiday or between 20:00 and 6:00, 12 hours of rest between two days, and Saturday or Monday free besides Sunday. There is a break after 4.5 hours of work. Exceptions exist. In alternating training the hours at school or the training centre count too; Flie does not add them.',
  'apprentices.know.danger':
    'Dangerous work is as a rule forbidden for young people, with exceptions under conditions. Ask your prevention adviser which work is allowed.',
  'apprentices.know.mentor':
    'In Flanders recognition asks for a mentor of at least 25 (23 with proof of ability) with five years’ experience, a clean criminal-record extract and mentor training. Flie keeps none of that.',
  'apprentices.know.regions':
    'French-language alternating training (Wallonia and Brussels): under an official guide of 2017 the company must really practise the trade, be registered in the Crossroads Bank for Enterprises, be in order with its social and tax duties, have had no recognition withdrawn or refused in the past year, and name a mentor. With risky equipment, or outside the company, a mentor supervises at most two apprentices at a time. This may have changed: ask IFAPME or efp.',
  'apprentices.planNote': 'This is a help. You can still publish the plan.',
  'apprentices.note.outside': '{name}: planned outside the agreement on {dates}.',
  'apprentices.note.school-day': '{name}: planned on a school day: {dates}.',
  'apprentices.note.no-mentor': '{name}: no mentor recorded, planned on {dates}.',
  'apprentices.note.mentor-absent':
    '{name}: the mentor is not planned on the same site on {dates}.',
  'apprentices.note.day-hours': '{name}, a minor: more than 8 hours of work on {dates}.',
  'apprentices.note.week-hours': '{name}, a minor: more than 40 hours this week, from {dates}.',
  'apprentices.note.sunday': '{name}, a minor: planned on Sunday {dates}.',
  'apprentices.note.holiday': '{name}, a minor: planned on a public holiday: {dates}.',
  'apprentices.note.saturday':
    '{name}, a minor: planned on Saturday {dates}. The Monday after must then be free.',
  'apprentices.note.night': '{name}, a minor: planned before 6:00 or after 20:00 on {dates}.',
  'apprentices.note.rest': '{name}, a minor: less than 12 hours of rest before {dates}.',
  'apprentices.source':
    'Labour Act of 16 March 1971, arts. 31 to 34ter; Code of well-being at work, book X, title 3; information sheets of the Flemish government, 2025 and 2026. Not checked by a specialist.',
  'choices.people.off': 'No',
  'choices.sickPayList.title': 'Sick notes per worker',
  'choices.sickPayList.question':
    'Do you want to track per worker which sick note was sent and what was refunded?',
  'choices.sickPayList.on': 'Yes, with health data',
  'choices.sickPayList.years': 'How many years to keep?',
  'choices.sickPayList.yearsHint':
    '1 to 10 years after the year of the first sick day. Then Flie deletes the line, also while the list is off.',
  'choices.sickPayList.what':
    'The first sick day, the kind of certificate, when it was sent and confirmed, and how it ended. No illness, length, doctor or amount. Only administrators see it and each reading is recorded.',
  'choices.sickPayList.law':
    'That somebody was ill is health data (GDPR, art. 9). First settle the legal ground, the access and the keeping period with your adviser. We found no law that sets a period for your company. Claims on the sector fund lapse after three years (Act of 7 January 1958, art. 21): ask whether that covers this refund.',
  'choices.sickPayList.link': 'Open the sick notes',
  'choices.leaveBalance.title': 'Holiday days per worker',
  'choices.leaveBalance.question': 'Do you want to see in Flie who has holiday days left?',
  'choices.leaveBalance.on': 'Yes, we type the days per year',
  'choices.leaveBalance.what':
    'The number of days of a year and a correction, per worker. The balance itself is not kept.',
  'choices.leaveBalance.law':
    'Holiday is taken within the year (royal decree of 30 March 1967, art. 64). Your payroll office or the holiday fund knows how many days somebody has.',
  'choices.leaveBalance.link': 'Open the leave overview',
  'choices.workerCatchUp.title': 'Catch-up rest on the worker’s Today',
  'choices.workerCatchUp.question': 'May workers see their own catch-up rest on Today?',
  'choices.workerCatchUp.on': 'Yes, their own only',
  'choices.workerCatchUp.what':
    'Nothing. Flie works it out from the recorded time and the planned rest days.',
  'choices.workerCatchUp.law':
    'A day’s rest within six days after Sunday work, and within six weeks after work on a public holiday; half a day for four hours or less (Labour Act, art. 16; Public Holidays Act, art. 11). An AI reading; no lawyer checked it.',
  'choices.workerCatchUp.link': 'Open the catch-up rest list',
  'choices.weatherReturn.title': 'Control card on the worker’s Today',
  'choices.weatherReturn.question':
    'After a day not worked because of the weather, may workers read once on Today to fill in their control card?',
  'choices.weatherReturn.on': 'Yes, once after each such period',
  'choices.weatherReturn.what':
    'Nothing. The note uses the days not worked that the company records on the site’s weather page; without that choice nothing shows. That a worker read it stays on their device.',
  'choices.weatherReturn.law':
    'Construction workers keep a control card every month, also without temporary unemployment, and only electronically since 1 January 2025 (royal decree of 25 November 1991, arts. 71 and 71ter). The RVA says to mark each working day before the work starts. An AI reading; no lawyer checked it.',
  'choices.weatherReturn.link': 'Open the weather list',
  'weatherReturn.title': 'Your control card',
  'weatherReturn.text':
    'You last did not work because of the weather on {date}. When you work again, mark “Work” for that day on your electronic control card (eC3.2) before you start. Checking in with Flie does not do this.',
  'weatherReturn.link': 'The RVA’s page on the control card (in Dutch)',
  'weatherReturn.read': 'Got it',
  'myCatchUp.planned': 'Rest day planned on {date}.',
  'myCatchUp.hint': 'Worked out from your recorded hours. Is something wrong? Ask the office.',
  'choices.trainingRecords.title': 'Trainings',
  'choices.trainingRecords.question':
    'Do you want to keep trainings and Constructiv’s refunds in Flie?',
  'choices.trainingRecords.on': 'Yes, with the hours per worker',
  'choices.trainingRecords.what':
    'The training, who was there on which day for how many hours, the plan, where the proof is, and when the refund was asked and answered.',
  'choices.trainingRecords.law':
    'Constructiv refunds part of trainings to PC 124 companies with an approved training plan (agreement of 26 June 2023). That agreement runs until 31 December 2026.',
  'choices.trainingRecords.link': 'Open the trainings',
  'choices.apprentices.title': 'Apprentices and young workers',
  'choices.apprentices.question':
    'Do you want to record mentors and school days and see notes beside the plan?',
  'choices.apprentices.on': 'Yes, also for minors',
  'choices.apprentices.what':
    'The mentor, the school days, the length of the agreement and, if you want, the eighteenth birthday while it is ahead. No school, results, parents or allowance.',
  'choices.apprentices.law':
    'The Labour Act protects workers under 18 with shorter days and more rest (arts. 31 to 34ter). Flie only warns and blocks nothing.',
  'choices.apprentices.link': 'Open the apprentices and young workers',
  'officeRecords.error.other-employer':
    'This engagement is with another company. Only your own company’s engagements can be used.',
  'officeRecords.error.unknown': 'This worker or engagement no longer exists. Choose again.',
  'officeRecords.error.hours': 'Type whole hours per quarter, from 1 to 650.',
  'officeRecords.error.before-request': 'The answer is before the day of the request.',
  'officeRecords.error.personal-data-key-missing':
    'This installation has no key to encrypt this yet. Ask whoever installed Flie to set it up. Nothing was saved.',
  'officeRecords.error.personal-data-unreadable':
    'Flie cannot decrypt this list: the installation’s key is not the one it was saved with. Ask whoever installed Flie.',
  'workerContracts.engagement': 'Worker and period',
  'workerContracts.ownOnly':
    'Only people who work for your own company. Record the engagement with the worker first.',
  'workerContracts.choose': 'Choose a worker and period',
  'workerContracts.since': '{name}, from {from}',
  'workerContracts.period': '{name}, {from} to {to}',
  'workerContracts.quarter': 'Quarter {number} of {year}',
  'flexiJobs.title': 'Flexi-job workers',
  'flexiJobs.intro':
    'Record which papers are ready. The ready-to-start check then says what is missing and who has no start yet.',
  'flexiJobs.add': 'Add a flexi-job',
  'flexiJobs.change': 'Change the details',
  'flexiJobs.signedOn': 'Framework agreement signed on',
  'flexiJobs.quarters': 'Conditions checked with the payroll office for',
  'flexiJobs.pensioner': 'Is this person a pensioner?',
  'flexiJobs.pensioner.yes': 'Yes',
  'flexiJobs.pensioner.no': 'No',
  'flexiJobs.pensioner.unknown': 'Not known',
  'flexiJobs.pensionerIs': 'Pensioner: {answer}',
  'flexiJobs.list': 'Who is on the list',
  'flexiJobs.empty': 'Nobody is on the list yet.',
  'flexiJobs.signed': 'Framework agreement of {date}',
  'flexiJobs.notSigned': 'No framework agreement recorded',
  'flexiJobs.checked': 'Conditions checked: {quarters}',
  'flexiJobs.note.agreement-missing':
    'No framework agreement recorded. It has to exist before the first work.',
  'flexiJobs.note.agreement-late':
    'The framework agreement is dated after the first shift. Ask your payroll office what this means.',
  'flexiJobs.note.quarter-unchecked':
    'The conditions are not ticked as checked for this quarter. Ask your payroll office.',
  'flexiJobs.note.sector-site':
    'Planned on a site. The sector agreement keeps site work for pensioners with basic safety training. Ask your adviser.',
  'flexiJobs.note.sector-ended':
    'Planned on a site. The sector agreement on flexi-jobs that Flie knows ended on 30 June 2027. Ask your adviser what applies now.',
  'flexiJobs.note.no-start': 'Planned flexi-job worker, no start recorded.',
  'flexiJobs.dayFailed': 'The notes about flexi-job workers could not be read.',
  'flexiJobs.open': 'Open the flexi-job workers',
  'flexiJobs.times': 'Start and stop times for the payroll office',
  'flexiJobs.timesIntro':
    'Only weeks whose hours are approved. Print the sheet and hand it over yourself.',
  'flexiJobs.from': 'From',
  'flexiJobs.to': 'To',
  'flexiJobs.toHint': 'At most 92 days.',
  'flexiJobs.tooLong': 'Choose a period of 1 to 92 days.',
  'flexiJobs.show': 'Show the times',
  'flexiJobs.notApproved': 'Left out because the week is not approved: {count}.',
  'flexiJobs.sheet': 'Start and stop times, flexi-job',
  'flexiJobs.period': '{from} to {to}',
  'flexiJobs.day': 'Day',
  'flexiJobs.start': 'Start',
  'flexiJobs.stop': 'Stop',
  'flexiJobs.break': 'Break',
  'flexiJobs.minutes': '{count} min',
  'flexiJobs.noTimes': 'No approved times in this period.',
  'flexiJobs.corrected': '* Added or corrected afterwards by the office.',
  'flexiJobs.sheetNote':
    'Taken from the hours recorded in Flie. This is no proof that the time system meets the flexi-job Act.',
  'flexiJobs.know': 'Good to know',
  'flexiJobs.sector':
    'The construction sector agreed that building work on a site is not for flexi-jobs, except for pensioners with basic safety training. It runs until 30 June 2027. It binds the members of the organisations that signed it. Since about 1 December 2026 it also binds, in principle, the other companies of PC 124, unless a written individual contract says otherwise. Flie found no decree that makes it binding on every company: ask your adviser if you want to deviate from it.',
  'flexiJobs.ended':
    'The sector agreement on flexi-jobs that Flie knows ended on 30 June 2027. Ask your adviser what applies now.',
  'flexiJobs.know.record':
    'The Act asks for an electronic system that records the exact start and end of each flexi-job worker; a paper list is not enough. If a worker is found at work without it, full-time work is presumed for that quarter, unless you prove otherwise. Ask your payroll office whether Flie’s time record is enough.',
  'flexiJobs.know.sector':
    'The sector agreement also asks you to inform the union delegation if there is one, and gives flexi-job workers no meal vouchers and no sector stamps (arts. 5 to 7).',
  'flexiJobs.know.person':
    'You still make the contract, file Dimona, set the wage and check the other job yourself.',
  'flexiJobs.source':
    'Act of 16 November 2015, arts. 6, 12, 24 and 25; Act of 28 June 2026, arts. 5 and 9; Act of 5 December 1968, arts. 19 and 26; PC 124 agreement of 15 October 2026 (202768/CO/124). Not checked by a specialist.',
  'studentWork.title': 'Student contracts',
  'studentWork.intro':
    'See whether the contract was on time, how many declared hours are used, and what a Saturday asks for.',
  'studentWork.year': 'Year',
  'studentWork.add': 'Add a student',
  'studentWork.change': 'Change the details',
  'studentWork.signedOn': 'Contract signed on',
  'studentWork.declared': 'Hours declared in Dimona for {year}',
  'studentWork.quarterHours': 'Quarter {number}',
  'studentWork.letterOn': 'Letter sent to the chair of the joint committee on',
  'studentWork.riskOn': 'Risk talk signed by the student on',
  'studentWork.saturdayOnly': 'Only needed when the student works on a Saturday.',
  'studentWork.list': 'Students',
  'studentWork.empty': 'There are no students on the list yet.',
  'studentWork.signed': 'Contract signed on {date}',
  'studentWork.notSigned': 'No contract recorded',
  'studentWork.note.contract-missing':
    'No contract recorded. It has to be signed before the student starts.',
  'studentWork.note.contract-late':
    'The contract was signed after the first day. Ask your payroll office what this means.',
  'studentWork.noHours': 'No declared hours for {year}.',
  'studentWork.lineDeclared': 'Quarter {number}: declared {declared}',
  'studentWork.line':
    'Quarter {number}: declared {declared}, approved {approved}, planned {planned}',
  'studentWork.lineOver':
    'Quarter {number}: declared {declared}, approved {approved}, planned {planned}: {over} over',
  'studentWork.counted':
    'In hours. Approved is without breaks. Planned is every shift whose week is not approved yet, breaks included, so the real figure is often a little lower.',
  'studentWork.know': 'Good to know',
  'studentWork.know.year':
    'This counts your company’s hours only. The student’s own certificate shows how many of the 650 hours a year are left.',
  'studentWork.know.saturday':
    'On Saturdays the sector asks for a letter to the chair of the joint committee, with a copy to the union delegation if there is one, and a signed risk talk before the student’s very first work. The student follows the basic safety training within 5 working days; the royal decree of 7 April 2023 on that training applies as well. No Saturday work when there is economic unemployment in that week or the next.',
  'studentWork.know.person':
    'You still make the contract, file Dimona, send the letter and check the certificate yourself. Do not type a birth date or a school anywhere.',
  'studentWork.source':
    'Act of 3 July 1978, art. 123; royal decree of 28 November 1969, art. 17bis; PC 124 agreement of 11 September 2014, arts. 4, 6 and 7, and of 26 June 2023, arts. 6 and 7. Not checked by a specialist.',
  'studentWork.planNote': 'This is a help. You can still publish the plan.',
  'studentWork.plan.contract-missing': '{name}: no student contract recorded, planned on {dates}.',
  'studentWork.plan.contract-late':
    '{name}: the student contract was signed after the first day; planned on {dates}.',
  'studentWork.plan.saturday-letter':
    '{name}, Saturday {dates}: no letter to the chair of the joint committee recorded.',
  'studentWork.plan.saturday-risk-talk':
    '{name}, Saturday {dates}: no signed risk talk recorded from before the first work.',
  'studentWork.plan.saturday-safety':
    '{name}, Saturday {dates}: no valid basic safety training seen.',
  'studentWork.plan.saturday-unemployment':
    '{name}, Saturday {dates}: economic unemployment is recorded in that week or the next. The sector allows no student on that Saturday.',
  'workerRequests.title': 'Written requests of workers',
  'workerRequests.intro':
    'A letter about time credit, more predictable work or the reasons of a dismissal needs an answer by a certain day. This list shows which day.',
  'workerRequests.add': 'Add a request',
  'workerRequests.change': 'Change the request',
  'workerRequests.kind': 'What is asked',
  'workerRequests.kind.time-credit': 'Time credit',
  'workerRequests.kind.predictable-work': 'More predictable work',
  'workerRequests.kind.dismissal-reasons': 'Reasons of a dismissal',
  'workerRequests.receivedOn': 'Received on',
  'workerRequests.postedOn': 'Registered letter posted on',
  'workerRequests.size': 'How many workers does your company have?',
  'workerRequests.sizeHint':
    'The day depends on it. For time credit, count the workers on 30 June of the year before the letter. If you do not know, both days show.',
  'workerRequests.size.unknown': 'Not known',
  'workerRequests.size.up-to-10': '10 or fewer',
  'workerRequests.size.11-to-19': '11 to 19',
  'workerRequests.size.20-plus': '20 or more',
  'workerRequests.adviser': 'Our adviser confirmed that this rule applies to this worker',
  'workerRequests.given': 'We already gave the reasons in writing',
  'workerRequests.answeredOn': 'Answered on',
  'workerRequests.list': 'Requests',
  'workerRequests.empty': 'There are no requests on the list.',
  'workerRequests.whatReceived': '{kind}, received on {date}',
  'workerRequests.whatPosted': '{kind}, posted on {date}',
  'workerRequests.answered': 'Answered on {date}',
  'workerRequests.givenLine': 'Closed: reasons already given in writing',
  'workerRequests.answerBy': 'Answer by {date}.',
  'workerRequests.postponeBy': 'Postpone in writing by {date}.',
  'workerRequests.past': 'This day has passed. Ask your adviser what to do.',
  'workerRequests.rule.credit-answer':
    'With 10 workers or fewer you have to agree or refuse: the last day of the month after the request.',
  'workerRequests.rule.credit-answer-small':
    'If you have 10 workers or fewer: the last day of the month after the request.',
  'workerRequests.rule.credit-postpone':
    'Only if you want to postpone the time credit: within a month after the request.',
  'workerRequests.rule.predictable':
    'With reasons, counted from the day you received it: one month, or two with fewer than 20 workers.',
  'workerRequests.rule.predictable-large':
    'If you have 20 workers or more: one month after you received it.',
  'workerRequests.rule.predictable-small':
    'If you have fewer than 20 workers: two months after you received it.',
  'workerRequests.rule.dismissal':
    'By registered letter: two months from the third working day after posting. Flie counts Monday to Saturday without public holidays. Do not wait for the last day: the count can differ by a day.',
  'workerRequests.askAdviser':
    'This day counts if agreement no. 109 applies to this worker. Ask your adviser now, and tick it here once confirmed.',
  'workerRequests.know': 'Good to know',
  'workerRequests.know.motive':
    'Do not type why somebody asks or why somebody was dismissed. Flie has no place for it, nor for a scan.',
  'workerRequests.know.credit':
    'Flie shows no number of months of time credit: the sector agreement on it ends on 31 December 2026 and no later one was found.',
  'workerRequests.know.share':
    'More than 5% of the workers on time credit at the same time, or another limit set by the sector or the company? Then an order of preference applies, and at the end of the month you tell the workers from which day they can start (agreement no. 103, arts. 16 and 20). For some workers of 55 or older in a key post, the start can be postponed by up to 12 months, with reasons (art. 15).',
  'workerRequests.know.dismissal':
    'No answer in time about a dismissal can cost two weeks’ wages. Agreement no. 109 does not cover everyone: not the first six months of work, for example, nor agency work or student contracts (art. 2).',
  'workerRequests.know.agency':
    'An agency worker can ask your company for more predictable work too: after six months, and once in twelve months (Act of 7 October 2022, art. 23).',
  'workerRequests.know.other':
    'Parental, palliative and other care leave have rules of their own that Flie does not know. Ask your payroll office.',
  'workerRequests.source':
    'National agreement no. 103, arts. 11, 14 to 16 and 20 (an older coordinated text); Act of 7 October 2022, art. 23; national agreement no. 109, arts. 2 and 5 to 7. Not checked by a specialist.',
  'workerRequests.reminder':
    'Written requests of workers still to answer: {count}. The first day is {date}.',
  'workerRequests.open': 'Open the requests',
  'choices.flexiJobs.title': 'Flexi-job workers',
  'choices.flexiJobs.question':
    'Do you want to keep the papers of flexi-job workers in Flie and see who has no start yet?',
  'choices.flexiJobs.on': 'Yes, per flexi-job',
  'choices.flexiJobs.what':
    'The day of the framework agreement, the quarters checked and whether somebody is a pensioner. Stored encrypted. Only administrators see it.',
  'choices.flexiJobs.law':
    'A framework agreement comes before the first work, and each start and end is recorded (Act of 16 November 2015, arts. 6 and 24). Flie only warns and blocks nothing.',
  'choices.flexiJobs.link': 'Open the flexi-job workers',
  'choices.studentContracts.title': 'Student contracts',
  'choices.studentContracts.question':
    'Do you want to compare the declared hours of students with the hours worked and planned?',
  'choices.studentContracts.on': 'Yes, per student',
  'choices.studentContracts.what':
    'The day of the contract, the declared hours per quarter, and the days of the letter and the risk talk. Stored encrypted. No birth date, school or certificate.',
  'choices.studentContracts.law':
    'The contract is signed before the student starts (Act of 3 July 1978, art. 123). The sector has its own rules for Saturdays. Flie only warns and blocks nothing.',
  'choices.studentContracts.link': 'Open the student contracts',
  'choices.workerRequests.title': 'Written requests of workers',
  'choices.workerRequests.question':
    'Do you want Flie to show by which day a worker’s letter needs an answer?',
  'choices.workerRequests.on': 'Yes, one line per letter',
  'choices.workerRequests.what':
    'Who asked, which of three kinds, the day, and when you answered. Stored encrypted. No motive, reason or scan. Only administrators see it and each reading is recorded.',
  'choices.workerRequests.law':
    'Time credit, more predictable work and the reasons of a dismissal each have their own answer day (national agreements nos. 103 and 109; Act of 7 October 2022).',
  'choices.workerRequests.link': 'Open the written requests',
  'ready.code.dimona-missing':
    'no Dimona reference recorded. This does not mean the declaration is missing: check it and record the reference in the dossier. It must be made at the latest when the work starts (royal decree of 5 November 2002, art. 8).',
  'ready.code.work-permit-ended':
    'the work permit in the dossier ended on {date} and no later paper is recorded. Ask whether there is a new one, and record it in the dossier.',
  'ready.permit.asked': 'The renewal was asked for on {date}.',
  'ready.code.fitness-look':
    'the health assessment recorded for this worker asks for a look. Read it in the dossier and check that this work fits it.',
  'officeRecords.error.phone':
    'This phone number is not right. Use digits and spaces, with a plus in front for another country.',
  'officeRecords.error.email': 'This e-mail address is not right.',
  'officeRecords.error.length': 'A text is too long.',
  'peoplePapers.none': 'Nothing recorded yet.',
  'peoplePapers.partners': 'Working partners and helpers',
  'peoplePapers.partners.add': 'Add a partner or helper',
  'peoplePapers.contacts': 'Contact persons',
  'peoplePapers.contacts.add': 'Add a contact person',
  'peoplePapers.renewal': 'Renewal of the work permit',
  'peoplePapers.renewal.add': 'Record the renewal',
  'peoplePapers.renewal.asked': 'Asked for on {date}',
  'peoplePapers.renewal.noPaper': 'no temporary paper recorded',
  'peoplePapers.renewal.until': 'temporary paper up to and including {date}',
  'peoplePapers.renewal.ended':
    'The temporary paper has ended. Ask for the decision and record the new permit.',
  'peoplePapers.dimona': 'Dimona declaration',
  'peoplePapers.dimona.add': 'Record the Dimona reference',
  'peoplePapers.dimona.noDay': 'no day of the declaration recorded',
  'peoplePapers.dimona.on': 'declared on {date}',
  'peoplePapers.dimona.late':
    'The declaration is from after the start of this engagement ({date}). Ask your payroll office whether this is right.',
  'peoplePapers.fitness': 'Health assessment',
  'peoplePapers.fitness.add': 'Record the decision',
  'peoplePapers.fitness.on': 'decided on {date}',
  'peoplePapers.fitness.next': 'next date on the form {date}',
  'peoplePapers.fitness.left': 'This worker has left. Remove this record if you no longer need it.',
  'peoplePapers.fitness.passed':
    'The date on the form has passed. Ask your external prevention service for the next assessment.',
  'peoplePapers.fitness.adapted':
    'Read on the form which measures or which other work the physician asks for.',
  'peoplePapers.fitness.not-fit':
    'Read on the form which work is ruled out and until when. The worker may be able to appeal: ask your external prevention service.',
  'peoplePapers.outcome.choose': 'Choose what the form says',
  'peoplePapers.outcome.fit': 'Fit for the work',
  'peoplePapers.outcome.adapted': 'Measures or other work asked',
  'peoplePapers.outcome.not-fit': 'Not this work, for now or for good',
  'peoplePapers.role.partner': 'Working partner',
  'peoplePapers.role.helper': 'Self-employed helper',
  'peoplePapers.partner.startsOn': 'started on {date}',
  'peoplePapers.partner.registeredOn': 'registered on {date}',
  'peoplePapers.partner.endsOn': 'ended on {date}',
  'peoplePapers.partner.not-registered':
    'No day of registration in the KBO recorded. Whoever works along on construction work is registered before starting (royal decree no. 38, arts. 23bis/1 and 23bis/2). An assisting spouse is not covered.',
  'peoplePapers.partner.registered-late':
    'Registered after the start. The registration comes before the activity starts.',
  'peoplePapers.partner.report-end':
    'Report the end in the KBO, by {date} at the latest (within fifteen days).',
  'peoplePapers.contact.forPosting': 'liaison person for posted workers',
  'peoplePapers.liaison':
    'This company posts somebody to Belgium, and no liaison person is recorded. An employer who posts workers names one before the work starts (Act of 5 March 2002, art. 7/2). Ask who it is.',
  'peoplePapers.field.reference': 'Dimona reference',
  'peoplePapers.field.declaredOn': 'Day of the declaration',
  'peoplePapers.field.askedOn': 'Day the renewal was asked for',
  'peoplePapers.field.temporaryUntil': 'Last day of the temporary paper',
  'peoplePapers.field.outcome': 'Decision of the occupational physician',
  'peoplePapers.field.decidedOn': 'Day of the decision',
  'peoplePapers.field.nextOn': 'Next date on the form',
  'peoplePapers.field.name': 'Name',
  'peoplePapers.field.role': 'Role',
  'peoplePapers.field.startsOn': 'Start of the activity',
  'peoplePapers.field.registeredOn': 'Day of registration in the KBO',
  'peoplePapers.field.endsOn': 'End of the activity',
  'peoplePapers.field.task': 'Role',
  'peoplePapers.field.phone': 'Phone',
  'peoplePapers.field.email': 'E-mail',
  'peoplePapers.field.forPosting': 'Is the liaison person for posted workers',
  'peoplePapers.hint.temporaryUntil':
    'Only if the authority gave a paper for the time until its decision.',
  'peoplePapers.hint.outcome':
    'Only the decision. Do not record a reason or an illness anywhere in Flie.',
  'peoplePapers.hint.nextOn':
    'The next assessment, or the last day the decision holds. Leave empty if the form gives none.',
  'peoplePapers.hint.registeredOn': 'As the company shows it. Do not record a national number.',
  'choices.dimonaReferences.title': 'Reference of the Dimona declaration',
  'choices.dimonaReferences.question':
    'Do you want to record the reference of the Dimona declaration per engagement, and see for whom it is missing?',
  'choices.dimonaReferences.on': 'Yes, per engagement',
  'choices.dimonaReferences.what':
    'The reference and the day of the declaration. Stored encrypted and always removable. Only administrators see it. Flie makes no declaration itself.',
  'choices.dimonaReferences.law':
    'The declaration is made at the latest when the work starts (royal decree of 5 November 2002, art. 8). Flie only warns and blocks nothing.',
  'choices.dimonaReferences.link': 'Open the dossier',
  'choices.permitRenewals.title': 'Renewal of work permits',
  'choices.permitRenewals.question':
    'Do you want to record when the renewal of a work permit was asked for, and be warned when a permit has ended?',
  'choices.permitRenewals.on': 'Yes, per permit',
  'choices.permitRenewals.what':
    'The day of the request and the last day of a temporary paper. Stored encrypted and always removable. No nationality, reason or copy. The permit itself and its last day stay with the documents in the dossier.',
  'choices.permitRenewals.law':
    'In Flanders and Wallonia the renewal is asked for at the latest two months before the end. Flie found no term for Brussels. Flie only warns and blocks nothing.',
  'choices.permitRenewals.link': 'Open the dossier',
  'choices.ninePointsAnswers.title': 'Answers about a self-employed person in your crew',
  'choices.ninePointsAnswers.question':
    'Do you want to keep the answers of the sheet with the nine points?',
  'choices.ninePointsAnswers.on': 'Yes, per person',
  'choices.ninePointsAnswers.what':
    'The answers to the four questions and the nine points, the day they were given, the start and what the person rents from you. Stored encrypted and always removable; only administrators see them, and each reading is recorded. Without this, Flie prints the sheet and keeps nothing. Switching it off hides the answers and deletes nothing.',
  'choices.ninePointsAnswers.law':
    'No text Flie read obliges you to keep this sheet, or says for how long. An inspector may ask for what you keep, and it can count against you. Ask your adviser before you switch it on.',
  'choices.ninePointsAnswers.link': 'Open the workers',
  'choices.fitnessDecisions.title': 'Decision after a health assessment',
  'choices.fitnessDecisions.question':
    'Do you want to record whether your own worker is fit for the work, according to the occupational physician?',
  'choices.fitnessDecisions.on': 'Yes, with health data',
  'choices.fitnessDecisions.what':
    'The decision, its day and the next date on the form. Stored encrypted and always removable. No reason, illness or copy. Only administrators see it and each reading is recorded. The ready-to-start check only says that the dossier asks for a look.',
  'choices.fitnessDecisions.law':
    'This is health data (GDPR, art. 9). First settle the legal ground, the access and the keeping period with your adviser. Keep the forms themselves outside Flie: the employer must keep them (Code on Well-being at Work, art. I.4-52). Flie blocks nobody.',
  'choices.fitnessDecisions.link': 'Open the dossier',
  'choices.premiumCertificates.title': 'Worker’s certificate number on the premium sheet',
  'choices.premiumCertificates.question':
    'Do you want to pick a worker’s recorded certificate number for a customer’s premium sheet?',
  'choices.premiumCertificates.on': 'Yes, let me pick the number',
  'choices.premiumCertificates.what':
    'The office picks from the certificates of the kind “Other” that have a number. Only the number goes on the sheet, not the name. It stays readable there: clear the field to remove it. A sheet kept as issued does not change. While this is off, you can still type a number.',
  'choices.premiumCertificates.law':
    'Some premium forms ask for the certificate number of whoever placed or checked the work. The number points to a person, so tell your workers that customers can receive it.',
  'choices.premiumCertificates.link': 'Open the invoices',
  'choices.workingPartners.title': 'Working partners and helpers',
  'choices.workingPartners.question':
    'Do you want to record per company which partners and helpers work along, and whether they are registered in the KBO?',
  'choices.workingPartners.on': 'Yes, per company',
  'choices.workingPartners.what':
    'Name, role, start, end and the day of registration. Stored encrypted and always removable. No national number and no shares. Only administrators see it.',
  'choices.workingPartners.law':
    'Since 1 July 2024 they are registered before they start, and the end is reported within fifteen days (royal decree no. 38, arts. 23bis/1 and 23bis/2). Flie registers nobody and blocks nothing.',
  'choices.workingPartners.link': 'Open the dossier',
  'choices.companyContacts.title': 'Contact persons at other companies',
  'choices.companyContacts.question': 'Do you want to record per subcontractor whom you can reach?',
  'choices.companyContacts.on': 'Yes, per company',
  'choices.companyContacts.what':
    'Name, role, phone, e-mail and whether this is the liaison person for posted workers. Stored encrypted and always removable. Only administrators see it.',
  'choices.companyContacts.law':
    'An employer who posts workers to Belgium names a liaison person before the work starts (Act of 5 March 2002, art. 7/2). Flie only warns and blocks nothing.',
  'choices.companyContacts.link': 'Open the dossier',
  'contract.fact.urgentRepair': 'Urgent repair or maintenance the customer called you for',
  'contract.hint.urgentRepair':
    'For such work there is no right of withdrawal (Economic Law Code, art. VI.73, 8°). The right stays for other work from the same visit, and for goods other than the parts needed. Flie does not judge what is urgent.',
  'contract.fact.withdrawalInfoOn': 'Withdrawal information handed over on',
  'contract.fact.earlyStartAskedOn': 'Customer asked in writing to start early on',
  'contract.fact.withdrawnOn': 'Customer told you of the withdrawal on',
  'contract.fact.donePercent': 'Share of the work done that day (%)',
  'contract.hint.donePercent':
    'Your own estimate, compared with the whole contract. Keep what shows it, such as photos and hours. Did work start before the customer’s request? Ask your adviser whether that part counts.',
  'contract.note.withdrawal-urgent':
    'Recorded as urgent repair or maintenance the customer called you for: no right of withdrawal for that work. Other work from the same visit, and goods other than the parts needed, keep it.',
  'contract.note.withdrawal-urgent-ask':
    'Ask your adviser whether this counts as urgent repair or maintenance. Until then, treat it as work the customer can withdraw from.',
  'contract.note.info-missing':
    'No day is recorded for the withdrawal information. If the customer did not get it, they can withdraw until {until}, or 14 days after you hand it over.',
  'contract.note.early-ask':
    'To start before the end of {date}, have the customer ask for it in writing first. Without that request, a customer who withdraws pays nothing for the work done.',
  'contract.note.early-asked':
    'The customer asked on {asked} to start before the period ends. Keep the signed page with the contract.',
  'contract.note.early-asked-uninformed':
    'The customer asked on {asked} to start before the period ends, but no day is recorded for the withdrawal information. Without that information, a customer who withdraws pays nothing for the work done in the period.',
  'contract.note.withdrawn':
    'The customer withdrew on {date}. Pay back what you received by {due}. The sheet below works out the share for the work done.',
  'contract.note.withdrawn-done':
    'The customer withdrew on {date}, when the work was fully done after their own request to start early. The right to withdraw may have ended by then (art. VI.73, 1°). Ask your adviser before you refuse or pay back.',
  'contract.note.withdrawn-late':
    'You heard of the withdrawal on {date}, after the last day. A customer who sent it before the period ended is in time (art. VI.69, § 2). Ask your adviser before you refuse or pay back.',
  'early.title': 'Starting while the customer can withdraw',
  'early.hint':
    'Print this page and have the customer sign it with the contract, before the work starts. Then record the day under the checks above.',
  'early.request': 'Request to start early',
  'early.open': 'Open the quotation',
  'early.planLine':
    '{site}, {days}: the customer can withdraw until {until} and no written request to start is recorded.',
  'early.planLine.information':
    '{site}, {days}: the customer can withdraw until {until} or later, and no day is recorded for the withdrawal information. Without it, a customer who withdraws pays nothing for this work, even after asking to start early.',
  'early.planLine.never-informed':
    '{site}, {days}: no day is recorded for the withdrawal information, so the customer can withdraw until {until}. If they do, they pay nothing for this work. Give them the information now: they then have fourteen days left from that day.',
  'early.planNote':
    'You can plan and work these days. If the customer withdraws without having asked for the early start in writing, they pay nothing for that work. The page to sign is on the quotation.',
  'ready.code.early-start':
    'The customer can withdraw until {until} and has not asked in writing to start. Print the request (Economic Law Code, art. VI.65, § 2). Not checked by a specialist.',
  'ready.code.early-start-uninformed':
    'The customer can withdraw until {until} or later, and no day is recorded for the withdrawal information. Without it, a customer who withdraws pays nothing for this work (Economic Law Code, art. VI.71, § 4). Not checked by a specialist.',
  'ready.code.early-start-never-informed':
    'No day is recorded for the withdrawal information, so the customer can withdraw until {until} and then pays nothing for this work. Give the information now: fourteen days are left from that day (Economic Law Code, arts. VI.68 and VI.71, § 4). Not checked by a specialist.',
  'early.source':
    'Economic Law Code, arts. VI.65, § 2, and VI.68 to VI.73. There is no official model for this request, and no specialist has checked the wording.',
  'early.paper.title': 'Request to start during the withdrawal period',
  'early.paper.contract': 'Contract: {subject}, signed on {date}.',
  'early.paper.ask':
    'I expressly ask the company to start the work before my withdrawal period of 14 days has ended.',
  'early.paper.done':
    'I acknowledge that I no longer have a right of withdrawal once the company has fully performed the contract.',
  'early.paper.share':
    'If I withdraw before that, I pay a share of the total price for the work done up to the day I tell the company.',
  'early.paper.right': 'I can still withdraw up to and including {until}, without giving a reason.',
  'early.paper.sign': 'Date, name and signature of the customer:',
  'early.sheet.title': 'After the withdrawal',
  'early.sheet.withdrawn': 'The customer told the company of the withdrawal on {date}.',
  'early.sheet.refund': 'Pay back what the customer paid by {due}, the same way they paid.',
  'early.sheet.doubt.late':
    'The company heard of it after the last day. Ask your adviser first whether the withdrawal still counts. If it does, pay back what the customer paid by {due}, the same way they paid.',
  'early.sheet.doubt.done':
    'The work was fully done after the customer’s request to start early. Ask your adviser first whether the customer can still withdraw (art. VI.73, 1°). If so, pay back what the customer paid by {due}, the same way they paid.',
  'early.sheet.price': 'Total price in the quotation, tax included: {price}.',
  'early.sheet.amount': 'Share of the work done: {percent}%. The proportionate amount is {amount}.',
  'early.sheet.without.request':
    'No written request to start early is recorded before the withdrawal, so Flie shows no amount for the work done. Ask your adviser.',
  'early.sheet.without.information':
    'No day is recorded for the withdrawal information, so Flie shows no amount for the work done: a customer who did not get it bears no cost. Ask your adviser.',
  'early.sheet.without.share': 'Record the share of the work done to see the proportionate amount.',
  'early.sheet.note':
    'If the total price is excessive, the share is worked out on the market value instead. Flie pays nothing back and does not judge the withdrawal.',
  'shortcoming.title': 'Work or goods not delivered',
  'shortcoming.hint':
    'A subcontractor who does not come or leaves defects, or a supplier who does not deliver: what was agreed, what is missing, and the formal notice.',
  'shortcoming.list': 'Files',
  'shortcoming.none': 'No file yet.',
  'shortcoming.add': 'Start a file',
  'shortcoming.site': 'Site',
  'shortcoming.choose': 'Choose',
  'shortcoming.party': 'Subcontractor or order',
  'shortcoming.partyHint': 'Subcontractors come from Employers, orders from Purchases.',
  'shortcoming.order': 'Order: {name}',
  'shortcoming.agreed': 'What was agreed',
  'shortcoming.missing': 'What is missing',
  'shortcoming.missingHint': 'Describe the work or the goods. Do not name workers.',
  'shortcoming.since': 'Missing since',
  'shortcoming.sinceMeta': 'since {date}',
  'shortcoming.proof': 'What Flie holds that shows it',
  'shortcoming.proofNone':
    'Nothing to pick: no planned days, open snags or undelivered goods for this party at this site.',
  'shortcoming.proofDay': '{date}, people planned: {people}',
  'shortcoming.proofSnag': '{text} (photos: {photos})',
  'shortcoming.proofLine': '{item}: {quantity} {unit} not delivered',
  'shortcoming.termOn': 'Term: last day to deliver',
  'shortcoming.termHint': 'You choose it. The law gives no number of days.',
  'shortcoming.sentOn': 'Notice sent on',
  'shortcoming.sentHow': 'Sent how',
  'shortcoming.sentHowHint':
    'An e-mail that was not read may only count if the other party accepted that address beforehand.',
  'shortcoming.sent.registered': 'Registered letter',
  'shortcoming.sent.email': 'E-mail',
  'shortcoming.sent.hand': 'Handed over',
  'shortcoming.sent.other': 'Another way',
  'shortcoming.answer': 'Their answer',
  'shortcoming.costs': 'What solving it cost',
  'shortcoming.cost': 'Cost {number}: what for',
  'shortcoming.costAmount': 'Amount in euro',
  'shortcoming.costHours': 'Own hours, such as 12 or 7:30',
  'shortcoming.costAdd': 'Add a cost',
  'shortcoming.costRemove': 'Remove cost {number}',
  'shortcoming.owed': 'Still owed to them, in euro',
  'shortcoming.owedHint': 'As you work it out from the contract and the invoices.',
  'shortcoming.closedOn': 'File closed on',
  'shortcoming.wrongNumber': 'Check the amounts and hours: each cost needs one of the two.',
  'shortcoming.state.draft': 'Notice not sent',
  'shortcoming.state.sent': 'Sent, no term recorded',
  'shortcoming.state.running': 'Term until {date}',
  'shortcoming.state.passed': 'Term passed on {date}',
  'shortcoming.state.closed': 'Closed on {date}',
  'shortcoming.sentLocked': 'The notice was sent. Ask the office to change this file.',
  'shortcoming.confirmRemove': 'Remove the file about {name}?',
  'shortcoming.facts':
    'Costs recorded: {amount} and {hours} own hours. Still owed to them: {owed}. Flie does not say whether you may set one off against the other.',
  'shortcoming.letters': 'Draft letters',
  'shortcoming.letter.notice': 'Formal notice',
  'shortcoming.letter.suspend': 'Suspend payment',
  'shortcoming.letter.replace': 'Replace this party',
  'shortcoming.condition.notice':
    'As a rule the law asks for a formal notice before you claim damages, end the contract or lower the price (Civil Code, art. 5.83). It must say clearly that you demand performance (art. 5.231). Your contract may say otherwise.',
  'shortcoming.condition.suspend':
    'You may hold back your own performance only in good faith, until the other party performs. Where notice is needed it is in writing and gives the reason and the circumstances (Civil Code, art. 5.239). At your own risk: ask your adviser first.',
  'shortcoming.condition.replace':
    'Without a judge or a clause in the contract, replacing is possible only in urgency or other exceptional circumstances, after you took useful steps to record the failure, and by a written notice that names the failures and those circumstances (Civil Code, art. 5.85). At your own risk: ask your adviser first.',
  'shortcoming.reason': 'Reason and circumstances for this letter',
  'shortcoming.reasonHint': 'On the paper only. Flie does not keep it.',
  'shortcoming.doc.to': 'To: {name}',
  'shortcoming.doc.notice': 'FORMAL NOTICE. Site: {site}',
  'shortcoming.doc.suspend': 'NOTICE THAT PAYMENT IS SUSPENDED. Site: {site}',
  'shortcoming.doc.replace': 'NOTICE OF REPLACEMENT. Site: {site}',
  'shortcoming.doc.agreed': 'We agreed: {text}',
  'shortcoming.doc.missing': 'Missing since {date}: {text}',
  'shortcoming.doc.days': 'You were planned at the site on:',
  'shortcoming.doc.snags': 'These defects are open:',
  'shortcoming.doc.goods': 'These goods did not arrive:',
  'shortcoming.doc.demand':
    'With this letter we give you formal notice and demand that you perform what was agreed, by {term} at the latest.',
  'shortcoming.doc.rights': 'If you do not, we keep all our rights under the contract and the law.',
  'shortcoming.doc.noticed': 'We gave you formal notice on {sent}, with a term until {term}.',
  'shortcoming.doc.suspendText':
    'We suspend payment of what we still owe you until you perform or offer to perform. Reason and circumstances: {reason}',
  'shortcoming.doc.replaceText':
    'We replace you by another party for what is missing. Circumstances that justify this: {reason}',
  'shortcoming.doc.sign': 'For the company:',
  'shortcoming.source':
    'Rules read in the Civil Code, book 5 (in force since 1 January 2023); older contracts can follow the old Code. Not checked by a specialist. Flie sends nothing and does not say who is at fault.',
  'stop.title': 'Job stopped',
  'costList.title': 'Cost of all projects',
  'costList.hint':
    'Active projects only. Amounts are without VAT, but approved receipts are with VAT. Flie holds no wage cost, so this is not a profit figure.',
  'costList.quoted': 'Accepted quotations',
  'costList.invoiced': 'Invoiced to the customer, less credit notes',
  'costList.hired': 'Hired machines so far, not added above',
  'costList.hiredWithoutCost': 'Hired machines without a cost per day: {count}.',
  'costList.unlinked': 'Supplier invoices linked to no project, so missing here: {count}.',
  'costList.openInvoices': 'Open supplier invoices',
  'costList.download': 'Download as a spreadsheet file (CSV)',
  'costList.none': 'There is no active project.',
  'costs.title': 'Estimate and cost',
  'costs.back': 'Back to the sites',
  'costs.noEstimate':
    'No quotation of this project is accepted, so there is no estimate to compare with.',
  'costs.bought': 'Goods and work bought',
  'costs.planned.material': 'Estimated: material',
  'costs.planned.machine': 'Estimated: machines',
  'costs.planned.other': 'Estimated: other',
  'costs.plannedTotal': 'Estimated without labour',
  'costs.invoices': 'Suppliers’ invoices, without VAT ({count})',
  'costs.receipts': 'Approved receipts, with VAT ({count})',
  'costs.recordedTotal': 'Recorded so far',
  'costs.over': '{amount} more than estimated',
  'costs.left': '{amount} of the estimate is left',
  'costs.withoutCost': 'Quotation lines without a cost, left out of the estimate: {count}',
  'costs.orders':
    'Orders at the project’s sites without a matched invoice, not in these figures: {count}',
  'costs.boughtHint':
    'The estimate is the cost per unit on the accepted quotations. Only invoices linked to this project count, a subcontractor’s too, also when the quotation has that work as labour.',
  'costs.hired': 'Hired machines',
  'costs.hiredStill': 'Still on hire here',
  'costs.hiredTotal': 'Hire so far: {amount}',
  'costs.hiredDays': 'Days: {count}',
  'costs.hiredNoCost': 'no cost per day recorded',
  'costs.hiredApart':
    'Not added to the cost above: the hire company’s invoice may already be among the suppliers’ invoices.',
  'costs.hiredHint':
    'Calendar days at the project’s sites according to the register of tools, times the cost per day typed there. The day of a move counts for the new place. The hire company may count weekends, idle days and transport differently.',
  'costs.hours': 'Hours',
  'costs.plannedHours': 'Estimated labour in hours',
  'costs.approvedHours': 'Approved hours at the project’s sites',
  'costs.hoursPart': 'The job is long: only hours from {date} count here.',
  'costs.hoursHint':
    'Labour lines counted in days or as a lump sum are not in the estimated hours. Flie holds no wage cost, so hours are not turned into euros.',
  'stop.hint':
    'When a customer stops the job: what was done and bought, what is still planned, and one sheet for the settlement.',
  'stop.stopped': 'The job was stopped on {date}.',
  'stop.work': 'What Flie holds',
  'stop.hours': 'Approved hours at the sites: {hours}',
  'stop.hoursPart':
    'Approved hours at the sites since {date}: {hours}. Older hours are not counted.',
  'stop.hoursUnknown': 'Approved hours: not known',
  'stop.goods': 'Material and deliveries',
  'stop.goodsNone': 'No material or delivery recorded.',
  'stop.booked': 'Used: {item}, {quantity} {unit}',
  'stop.delivered': 'Delivered: {item}, {quantity} {unit}',
  'stop.shifts': 'Shifts still planned',
  'stop.shiftsNone': 'No later shift is planned at these sites.',
  'stop.shift': '{date}, {site}: {people} planned',
  'stop.toPlan': 'Change the plan',
  'stop.orders': 'Orders you may still be able to cancel',
  'stop.ordersNone': 'No open order.',
  'stop.toPurchases': 'Go to purchases',
  'stop.facts': 'How it stopped',
  'stop.choose': 'Choose',
  'stop.reason': 'Why the job stopped',
  'stop.reasonHint': 'Flie prepares a sheet for the customer only for the first.',
  'stop.reason.customer': 'The customer no longer wants the work',
  'stop.reason.withdrawal': 'The customer withdrew within 14 days',
  'stop.reason.default': 'A serious failure, of the company or the customer',
  'stop.reason.other': 'Something else, or agreed together',
  'stop.stoppedOn': 'Stopped on',
  'stop.told': 'How the customer told you',
  'stop.told.registered': 'Registered letter',
  'stop.told.email': 'E-mail',
  'stop.told.spoken': 'Spoken',
  'stop.told.other': 'Another way',
  'stop.contractOn': 'Day of the contract',
  'stop.contractHint': 'Contracts from 1 September 2027 follow a new article of the Civil Code.',
  'stop.fixedPrice': 'Work at a fixed price',
  'stop.yes': 'Yes',
  'stop.no': 'No',
  'stop.done': 'Share carried out, in percent',
  'stop.doneHint':
    'Per line of the accepted quotation, without VAT. An empty line counts as nothing done.',
  'stop.linesNone':
    'This project has no accepted quotation in Flie, so there is no price to share out.',
  'stop.materials': 'Bought for the job and not used',
  'stop.materialsHint':
    'Leave out what is already in the work done, so that nothing counts twice. Amounts without VAT.',
  'stop.material': 'Item {number}',
  'stop.materialAmount': 'Cost in euro, without VAT',
  'stop.returnable': 'Can it be returned?',
  'stop.materialRemove': 'Remove item {number}',
  'stop.materialAdd': 'Add an item',
  'stop.takeDeliveries': 'Start from the deliveries',
  'stop.received': 'Already received from the customer, in euro without VAT',
  'stop.receivedHint': 'Advances and paid invoices; it is deducted. Invoiced so far: {amount}.',
  'stop.wrongNumber':
    'Check the numbers: whole percentages from 0 to 100, and an amount for each item.',
  'stop.confirmRemove': 'Remove what was recorded about stopping this job?',
  'stop.sheet': 'Sheet for the settlement',
  'stop.law.old':
    'Contract before 1 September 2027: old Civil Code, art. 1794. A customer may stop work at a fixed price, against the contractor’s costs, its work and what it could have earned on the job.',
  'stop.law.new':
    'Contract from 1 September 2027: Civil Code, art. 7.4.32. A customer who ends the contract pays the expenses, the losses, the work done and, unless custom says otherwise, the lost profit.',
  'stop.law.unknown': 'Record the day of the contract: it decides which article applies.',
  'stop.noClaim.reason':
    'Flie prepares no sheet here. After a withdrawal, a serious failure or an agreement other rules apply: see the quotation’s contract checks, or ask your adviser.',
  'stop.noClaim.public':
    'Flie prepares no sheet for a public contract: other rules apply there. If the authority takes work away or stops it for a time, see arts. 80, § 5, and 38/12 of the royal decree of 14 January 2013: you may be entitled to compensation.',
  'stop.noClaim.contract-day': 'Record the day of the contract to see the sheet.',
  'stop.noClaim.price':
    'The old article is about work at a fixed price. Record that the price is fixed to see the sheet, or ask your adviser.',
  'stop.version.own': 'For the company',
  'stop.version.customer': 'For the customer',
  'stop.doc.title': 'Settlement after stopping the work: {project}',
  'stop.doc.stopped': 'The customer stopped the work on {date}. All amounts are without VAT.',
  'stop.doc.line': 'Work',
  'stop.doc.price': 'Agreed price',
  'stop.doc.done': 'Done',
  'stop.doc.doneAmount': 'Amount done',
  'stop.doc.margin': 'Planned margin not earned',
  'stop.doc.marginUnknown': 'margin not known',
  'stop.doc.workDone': 'Work done: {amount}',
  'stop.doc.kept': 'Bought for the job, cannot be returned: {amount}',
  'stop.doc.keptLine': '{item}: {amount}',
  'stop.doc.marginTotal': 'Lost profit on the work not carried out ({left}): {amount}',
  'stop.doc.marginPart': 'Some lines have no known margin and are not counted.',
  'stop.doc.received': 'Already received, deducted: {amount}',
  'stop.doc.total': 'Total: {amount}',
  'stop.doc.invoiced': 'Invoiced so far: {amount}. What was invoiced and not paid is not deducted.',
  'stop.doc.undecided': 'Items without an answer about returning them, not counted: {count}',
  'stop.source':
    'Not checked by a specialist. A clause in the contract may set another sum, and for a consumer such a clause can be unfair. What the crew earns elsewhere in that time may have to be deducted. Ask your adviser before you send this.',
  'stop.invoice': 'Invoice from this sheet',
  'stop.invoice.hint':
    'Flie makes a draft with the work done, the goods you keep and the lost profit, and takes off what you invoiced before. It does not take off money you received without an invoice. Check the draft before you issue it.',
  'stop.invoice.prepare': 'Prepare the invoice',
  'stop.invoice.make': 'Make the draft',
  'stop.invoice.draft': 'A draft was made from this sheet',
  'stop.invoice.made': 'Invoice {number} was made from this sheet',
  'stop.invoice.tax': 'VAT rate for the goods and the lost profit',
  'stop.invoice.taxHint': 'The work done keeps the rate of the quotation.',
  'stop.invoice.vat':
    'The European Court of Justice counts what a customer owes after ending works that had started, and that the contractor was ready to finish, as the price of a service, so with VAT (C-622/23, 28 November 2024). Flie found no page of the Belgian tax authority about it. Ask your accountant which rate applies.',
  'stop.invoice.total': 'Total without VAT: {amount}',
  'stop.invoice.nothing':
    'Nothing is left to invoice. If you invoiced too much, make a credit note on that invoice.',
  'stop.invoice.tooMany': 'An invoice holds at most {max} lines. Make this one by hand.',
  'stop.invoice.done': '{line} ({percent}% carried out)',
  'stop.invoice.margin': 'Lost profit on the part not carried out',
  'stop.invoice.before': 'Already invoiced',
  'choices.renovationLoans.title': 'Renovation loans of customers',
  'choices.renovationLoans.question':
    'Does the office mark on a quotation that a private customer applies for a renovation loan?',
  'choices.renovationLoans.off': 'No: the office follows it elsewhere',
  'choices.renovationLoans.on': 'Yes: administrators record the lender and up to four days',
  'choices.renovationLoans.what':
    'The lender, the days of application, approval and signing, and the day of a deposit received without an invoice: this says something about a customer’s finances. Never an income or an amount. It is stored encrypted and deleted after three whole calendar years without a change, when the customer is erased, or when you remove it. Switching it off hides everything and deletes nothing.',
  'choices.renovationLoans.law':
    'Some lenders refuse work that was signed, paid, invoiced or started too early. Flie shows their rule and the days, blocks nothing and never says that a loan is safe. A specialist has not reviewed this.',
  'choices.renovationLoans.link': 'Open the quotations',
  'loan.title': 'Customer applies for a renovation loan',
  'loan.intro':
    'Only for a private customer who tells you so. Do not record an income or an amount.',
  'loan.lender': 'Lender',
  'loan.lender.none': 'No renovation loan recorded',
  'loan.lender.swcs': 'Wallonia: SWCS (Rénopack, Rénoprêt)',
  'loan.lender.flw': 'Wallonia: Housing Fund (Fonds du Logement)',
  'loan.lender.flanders': 'Flanders: Mijn VerbouwLening',
  'loan.lender.other': 'Another lender',
  'loan.appliedOn': 'Applied for the loan on',
  'loan.approvedOn': 'Project approved by the lender on',
  'loan.signedOn': 'Loan signed on',
  'loan.depositOn': 'Deposit received without an invoice on',
  'loan.depositHint':
    'Only the day, never the amount. An advance needs an invoice by the 15th of the next month (royal decree no. 1, art. 4).',
  'loan.rule.swcs':
    'SWCS says on its site: before the loan is signed, the work may not begin and no deposit may be paid (30 September 2026; guidance, not law). Its credit rules also ask that no contract was made, without saying until which day: ask SWCS when the works contract may be signed. All work is done within two years after the loan is signed. Documents given with the application are less than six months old. Source: SWCS credit rules, decree of 8 October 2026: general rules, arts. III-5, III-9 and IV-5; specific rules, art. III-7.',
  'loan.rule.flw':
    'The customer applies before the contract, and the work does not start until the Fund has approved the technical project. All work is done within two years after the loan is signed; the Fund can add one year. Source: Walloon Housing Fund, specific credit rules of 8 October 2026, arts. 3 and 22.',
  'loan.rule.flanders':
    'The loan rests on quotations of at most 6 months old at the application, or 12 months for an association of co-owners. It is paid on invoices dated from the application, and the last payment comes at most 36 months after the loan is signed. Source: Flemish Energy Decree of 19 November 2010, arts. 7.9.2/0/15 and 7.9.2/0/16. A change of 12 December 2025 has not been read.',
  'loan.rule.other':
    'Flie does not know this lender’s rules. Ask the lender what may be signed, paid or started before the loan is granted.',
  'loan.event.accepted': 'quotation accepted on {day}',
  'loan.event.signed': 'contract signed on {day}',
  'loan.event.paid': 'deposit received without an invoice on {day}',
  'loan.event.invoiced': 'first invoice of the project dated {day}',
  'loan.event.planned': 'first shift on the project’s sites on {day}',
  'loan.note.before-application':
    'Signed, paid, invoiced or planned before the loan application: {events}. Ask the lender what this means for the loan before going on.',
  'loan.note.before-approval':
    'Planned before the lender approved the project: {events}. Ask the lender when work may start.',
  'loan.note.before-signature':
    'Paid, invoiced or planned before the loan was signed, or no signature is recorded: {events}. SWCS wants no deposit and no work before that day. Ask SWCS before going on.',
  'loan.note.apply-first':
    'No day of application is recorded yet. Ask the customer whether the application is in before you let them sign, take a deposit, send an invoice or plan the work.',
  'loan.note.old-6':
    'The quotation sent on {day} was more than 6 months old at the application. That is only accepted for an association of co-owners. Ask the lender whether a new quotation is needed.',
  'loan.note.old-12':
    'The quotation sent on {day} was more than 12 months old at the application. Ask the lender whether a new quotation is needed.',
  'loan.note.done-by': 'All work is done by {day}, two years after the loan was signed.',
  'loan.kept':
    'Stored encrypted. Deleted after three whole calendar years without a change, or when the customer is erased.',
  'loan.off':
    'A renovation loan was recorded here. The company has switched this off, so it is hidden. You can remove it.',
  'loan.remove': 'Remove the renovation loan',
  'loan.confirmRemove': 'Remove what is recorded about this customer’s renovation loan?',
  'loan.saved': 'Saved.',
  'loan.removed': 'Removed.',
  'loan.personal-data-key-missing':
    'This installation has no key to encrypt personal data, so nothing about a renovation loan can be recorded or read. The person who manages the installation can set the key.',
  'loan.personal-data-unreadable':
    'What is recorded here cannot be opened with this installation’s key. You can remove it and record it again.',
  'publicAdvance.title': 'Advance',
  'publicAdvance.open': 'Advance: facts, amount and request',
  'publicAdvance.hint':
    'Since 2024 many public authorities must pay a small or medium-sized contractor an advance. Fill in what the contract documents say. Flie shows what the Act says about it and prints the request; you check, send and book.',
  'publicAdvance.answer': 'Is an advance due?',
  'publicAdvance.none': 'Nothing filled in yet.',
  'publicAdvance.answer.due': 'An advance is due by the Act.',
  'publicAdvance.answer.documents': 'Only if the contract documents say so.',
  'publicAdvance.answer.missing': 'Not known yet: a fact is missing.',
  'publicAdvance.answer.higher': 'The authority gave you a higher advance.',
  'publicAdvance.notDue.authority':
    'The duty is for the State, the regions, communities and local authorities, and bodies they mainly fund and supervise (art. 12/1).',
  'publicAdvance.notDue.kind':
    'The duty does not cover financing, leasing, rent, insurance or subscriptions (art. 12/1).',
  'publicAdvance.notDue.procedure':
    'Without prior publication the duty only exists on the grounds that art. 12/1 names.',
  'publicAdvance.notDue.short': 'The contract lasts less than two months (art. 12/1).',
  'publicAdvance.notDue.small-value':
    'The estimated value is below €30,000, so these articles do not apply (art. 92).',
  'publicAdvance.notDue.size':
    'Your company is large; the duty is for small and medium-sized companies (art. 12/1).',
  'publicAdvance.missing.authority': 'Missing: the kind of authority.',
  'publicAdvance.missing.procedure': 'Missing: the award procedure.',
  'publicAdvance.missing.duration': 'Missing: the length of the contract in months.',
  'publicAdvance.missing.size': 'Missing: the size of your company.',
  'publicAdvance.missing.estimate':
    'Missing: the authority’s estimated value, on the public contract.',
  'publicAdvance.missing.value': 'Missing: the contract value, under the project’s scope.',
  'publicAdvance.amount':
    '{percentage} of the reference value of {reference}: {amount} (arts. 12/2, 12/3 and 12/5).',
  'publicAdvance.amountWithoutVat': 'Without VAT: {percentage} of {reference} is {amount}.',
  'publicAdvance.amountWithVat': 'With {rate} VAT: {percentage} of {reference} is {amount}.',
  'publicAdvance.reverse':
    'The Act counts all taxes. How that works when the authority charges the VAT itself is not known; ask the authority.',
  'publicAdvance.capped':
    'Stops at €225,000 (art. 12/1), unless the authority gives a higher advance for large investments.',
  'publicAdvance.noAmount':
    '{percentage} applies. Fill in the contract value and the length to see the amount.',
  'publicAdvance.documentsNone': 'No percentage from the documents is filled in.',
  'publicAdvance.checkEstimate':
    'The authority’s estimate is not filled in. Check that it is €30,000 or more.',
  'publicAdvance.chooseSize': 'Choose the size of your company under Company choices',
  'publicAdvance.law':
    'Public Procurement Act of 17 June 2016, arts. 12/1 to 12/8. Optional parts and extensions do not count, and the documents may make the advance depend on a permit (arts. 12/5 and 12/6). No payment period was found, so Flie shows no due day. Advice only; no specialist has checked it.',
  'publicAdvance.facts': 'From the contract documents',
  'publicAdvance.value':
    'Contract value without VAT: {amount}. Change it under the project’s scope.',
  'publicAdvance.valueNone': 'No contract value yet. Fill it in under the project’s scope.',
  'publicAdvance.authority': 'Kind of authority',
  'publicAdvance.authority.public':
    'State, region, community, local authority, or a body they mainly fund and supervise',
  'publicAdvance.authority.other': 'Another contracting authority',
  'publicAdvance.procedure': 'Award procedure',
  'publicAdvance.procedureHint':
    'The grounds of art. 12/1: a value below the decree’s amount, or no suitable offer in an earlier procedure (art. 42, § 1, 1°, a) and c)), and products for research (4°, a)). The award letter names the ground; ask the authority if you are not sure.',
  'publicAdvance.procedure.published': 'With a published notice',
  'publicAdvance.procedure.unpublished':
    'Negotiated without prior publication, on a ground art. 12/1 names',
  'publicAdvance.procedure.unpublishedOther':
    'Negotiated without prior publication, on another ground',
  'publicAdvance.duration': 'Length in months',
  'publicAdvance.durationHint':
    'One decimal is allowed, such as 1.5. Leave out optional parts and extensions.',
  'publicAdvance.documents': 'Percentage in the documents (optional)',
  'publicAdvance.documentsHint':
    'At most 20%. Leave empty when the documents name none; a higher advance goes below.',
  'publicAdvance.vat': 'VAT on the contract',
  'publicAdvance.vat.21': '21%',
  'publicAdvance.vat.12': '12%',
  'publicAdvance.vat.6': '6%',
  'publicAdvance.vat.0': 'No VAT',
  'publicAdvance.vat.reverse': 'Charged by the authority (reverse charge)',
  'publicAdvance.excluded': 'Financing, leasing, rent, insurance or a subscription?',
  'publicAdvance.ownSetOff': 'Do the documents say themselves when the advance is taken back?',
  'publicAdvance.higher': 'Did the authority give a higher advance for large investments?',
  'publicAdvance.higherHint':
    'Only for very large investments you must make beforehand and use only for this contract (art. 12/4, § 2). The authority may give it but does not have to. Look in the contract documents, or ask before you submit your price.',
  'publicAdvance.higherRate': 'Percentage of the higher advance (optional)',
  'publicAdvance.higherRateHint': 'Of the original contract amount, at most 50%.',
  'publicAdvance.higher.law':
    'It is for very large investments made beforehand and only for this contract. The size of your company and the length of the contract play no part (art. 12/4, § 2, 4°).',
  'publicAdvance.higher.granted':
    '{percentage} of the original contract amount, without VAT: {amount}.',
  'publicAdvance.higher.limit':
    'At most half of that amount: {amount}. The limit of €225,000 does not apply. We read the Act as counting without VAT; ask the authority to confirm.',
  'publicAdvance.higher.noValue':
    'At most half of the original contract amount. Fill in the contract value to see it.',
  'publicAdvance.no': 'No',
  'publicAdvance.yes': 'Yes',
  'publicAdvance.askedOn': 'Asked on',
  'publicAdvance.askedHint': 'The day of your written request.',
  'publicAdvance.receivedOn': 'Received on',
  'publicAdvance.received': 'Amount received (€)',
  'publicAdvance.badValue':
    'Check the length (at most one decimal), the percentages (at most 20, or 50 for a higher advance) and the amount.',
  'publicAdvance.confirmRemove': 'Remove what is filled in about this advance?',
  'publicAdvance.setOff': 'When it is taken back',
  'publicAdvance.setOff.hint':
    'A claim paid lower because of this is not an unpaid claim. Flie takes your claims as the work done (art. 12/8).',
  'publicAdvance.setOff.ahead':
    'From {at} of work done ({percent} of the contract), {half} is taken back.',
  'publicAdvance.setOff.reached':
    'Your claims passed {at} ({percent} of the contract): {half} is taken back, so a payment can be lower.',
  'publicAdvance.setOff.half': 'half of the advance',
  'publicAdvance.claimSetOff':
    'For claim {label}, expect about {left} instead of {amount}, VAT included: {taken} of the advance is taken back.',
  'publicAdvance.claimSetOff.noVat':
    'For claim {label}, expect about {left} instead of {amount}, without VAT: {taken} of the advance is taken back.',
  'publicAdvance.setOff.own':
    'The contract documents set their own rhythm. Look there before you chase a lower payment.',
  'publicAdvance.setOff.higher':
    'The usual steps at 30% and 60% are not written for a higher advance. The authority’s conditions say when it is taken back; if they do not, ask in writing before you plan your cash.',
  'publicAdvance.setOff.noValue':
    'Fill in the contract value under the project’s scope to see the amounts.',
  'publicAdvance.letter': 'The request',
  'publicAdvance.letterHint':
    'The authority pays after a written, dated request (royal decree of 14 January 2013, art. 67, § 2). Check it, complete it and send it yourself; nothing here is stored.',
  'publicAdvance.language': 'Language of the letter',
  'choices.outside.off': 'No',
  'choices.outside.years': 'Years to keep a closed one',
  'choices.outside.yearsHint':
    '1 to 10 years after it was closed. Then Flie deletes it, also while this is off. Every one also has a Remove button.',
  'choices.quotationValidDays.title': 'How long a price in a quotation holds',
  'choices.quotationValidDays.question': 'Days the price holds after you send a quotation',
  'choices.quotationValidDays.hint':
    'Flie fills in the last day when you send it, and the customer’s copy shows it. You can still change it per quotation. 0 (the default) fills in nothing.',
  'choices.companySize.title': 'Size of your company',
  'choices.companySize.question': 'How large is your company for public contracts?',
  'choices.companySize.none': 'Not chosen',
  'choices.companySize.micro': 'Under 10 people and at most €2 million turnover or balance sheet',
  'choices.companySize.small': 'Under 50 people and at most €10 million turnover or balance sheet',
  'choices.companySize.medium':
    'Under 250 people and at most €50 million turnover or €43 million balance sheet',
  'choices.companySize.large': 'Larger',
  'choices.companySize.law':
    'It decides the advance on a public contract (Public Procurement Act of 17 June 2016, art. 12/3). Whether linked companies count is not known here; ask your accountant.',
  'choices.paymentHolds.title': 'Letters that a creditor claims what you owe',
  'choices.paymentHolds.question':
    'Do you want to keep these letters and be warned before you pay?',
  'choices.paymentHolds.on': 'Yes, encrypted',
  'choices.paymentHolds.what':
    'The company the claim is against, who claims, the reference, the amount and the days. Stored encrypted; only administrators see it and each reading is logged. No claims on wages.',
  'choices.paymentHolds.law':
    'After such a letter you may not pay what you owe, and must declare it within fifteen days (Judicial Code, arts. 1451 and 1452). How long to keep it is your choice; ask your adviser.',
  'choices.paymentHolds.link': 'Open the letters',
  'choices.inspectionVisits.title': 'Visits by an inspector',
  'choices.inspectionVisits.question':
    'Do you want to keep what an inspector asked, the letters and a stop order?',
  'choices.inspectionVisits.on': 'Yes, encrypted',
  'choices.inspectionVisits.what':
    'The visit, what to send or repair, letters to the company and their days, a stop order. Text and photos are stored encrypted. No names of workers and no offence in words. A supervisor sees only what to repair at the own site.',
  'choices.inspectionVisits.law':
    'Data about offences need extra care (GDPR, art. 10; Act of 30 July 2018, art. 10). Agree the ground, the access and the years with your adviser first.',
  'choices.inspectionVisits.link': 'Open the visits',
  'holds.title': 'Creditors’ claims on what you owe',
  'holds.hint':
    'A bailiff or the tax office can claim the money you owe to a supplier or subcontractor. Keep each letter here.',
  'holds.never':
    'Flie blocks no payment and sends no declaration. Check the letter itself and ask a lawyer whom to pay, and in which order.',
  'holds.off': 'Your company does not keep these letters.',
  'holds.offLeft': 'What is still here can only be read or removed.',
  'holds.list': 'Letters',
  'holds.none': 'No letters yet.',
  'holds.kept': 'Flie deletes a letter {years} years after it was closed. An open one stays.',
  'holds.add': 'Add a letter',
  'holds.change': 'Change the letter',
  'holds.edit': 'Change',
  'holds.sheet': 'Facts for the declaration',
  'holds.partyName': 'Company you owe money to',
  'holds.partyHint': 'Companies only. Do not record a claim on a worker’s wage here.',
  'holds.companyNumber': 'Its company number',
  'holds.claimantKind': 'Who sent the letter',
  'holds.claimantKind.bailiff': 'A bailiff',
  'holds.claimantKind.tax': 'The tax office',
  'holds.claimantKind.other': 'Someone else',
  'holds.claimant': 'Name of the sender',
  'holds.reference': 'Reference on the letter',
  'holds.receivedOn': 'Day you received it',
  'holds.kind': 'What the letter asks',
  'holds.kind.hold': 'Hold the money',
  'holds.kind.pay-over': 'Pay the money to the sender',
  'holds.kind.other': 'Something else, such as collective debt settlement',
  'holds.amount': 'Amount claimed in euro',
  'holds.declaredOn': 'Declaration sent on',
  'holds.closedOn': 'Closed on',
  'holds.closedHint':
    'Fill this in once the claim is lifted or settled. The warning before a payment then stops.',
  'holds.state.open': 'Declare by {day} (estimate)',
  'holds.state.passed': 'Declaration was due {day} (estimate)',
  'holds.state.no-day': 'Own rules: ask a lawyer',
  'holds.state.declared': 'Declared on {day}',
  'holds.state.closed': 'Closed on {day}',
  'holds.received': 'received {day}',
  'holds.counted':
    'The last day is counted from the day you received the letter: fifteen days, moved to the next working day (Judicial Code, arts. 52, 53 and 1452). Another first day may count for a registered letter, so declare early.',
  'holds.law':
    'A company that still pays, or declares late or wrongly, can be held liable (Judicial Code, arts. 1451, 1456, 1540 and 1542). After an enforcement seizure, you pay the money over only when the sender shows that the debtor was notified, at the earliest two days after the fifteen days that follow that notice. If the debtor objects, wait and ask your adviser (art. 1543). The RSZ, RSVZ and tax withholdings on works stay due. Not checked by a lawyer.',
  'holds.badValue': 'Check the company number and the amount.',
  'holds.confirmRemove': 'Remove this letter about {name}? This cannot be undone.',
  'holds.doc.title': 'Facts for the declaration about {name}',
  'holds.doc.to':
    'Send the declaration to the sender and to {name}, by registered letter or against a receipt.',
  'holds.doc.by': 'Our company',
  'holds.doc.asOf': 'Facts in Flie on {day}',
  'holds.doc.owed': 'What we owe, according to our records',
  'holds.doc.invoice': 'Invoice {number} of {issued}: {amount} open, due {due}',
  'holds.doc.credit': 'Credit note {number} of {issued}: {amount} in our favour',
  'holds.doc.noDue': 'day not known',
  'holds.doc.notApproved': 'not approved yet or disputed',
  'holds.doc.total': 'Total open: {amount}',
  'holds.doc.nothing':
    'No open invoice of this company is recorded in Flie. The declaration is still due, also when you owe nothing.',
  'holds.doc.paid': 'Payments recorded since the letter',
  'holds.doc.paidLine': '{day}: {amount}',
  'holds.doc.paidNone': 'None.',
  'holds.doc.earlier': 'Earlier open claims on this company',
  'holds.doc.earlierLine': '{claimant}, received {day}, reference {reference}',
  'holds.doc.noReference': 'none',
  'holds.doc.check':
    'Add what Flie does not know: work not invoiced yet, held amounts, conditions and disputes. Give the reason of each debt. Attach copies of the supporting documents for the sender (Judicial Code, art. 1453).',
  'holds.doc.cut': 'The list is not complete: there are too many invoices or payments to show.',
  'holds.sheetFailed': 'The invoices or payments could not be read. Try again.',
  'holds.warning': 'A claim is open: do not pay out before you have checked.',
  'holds.warningMany': '{count} claims are open: do not pay out before you have checked.',
  'holds.warningFailed': 'Flie could not check whether a creditor claims this money.',
  'holds.open': 'Open the letters',
  'records.error.noKey': 'Your administrator must first set the key that encrypts personal data.',
  'records.error.unreadable': 'This cannot be read with the present encryption key.',
  'visitsBy.title': 'Inspections and stop orders',
  'visitsBy.hint': 'After a visit by an inspectorate: what was asked, by when, and what was done.',
  'visitsBy.never':
    'Flie sends nothing to an inspectorate and never says that work may resume. The days are estimates: check the letter and ask your adviser.',
  'visitsBy.off': 'Your company does not keep inspections.',
  'visitsBy.offLeft': 'What is still here can only be read or removed.',
  'visitsBy.list': 'Visits',
  'visitsBy.none': 'No visits yet.',
  'visitsBy.kept':
    'Flie deletes a visit with its photos {years} years after it was closed, or after its site was archived.',
  'visitsBy.add': 'Add a visit',
  'visitsBy.change': 'Change the visit',
  'visitsBy.edit': 'Change',
  'visitsBy.site': 'Site',
  'visitsBy.chooseSite': 'Choose a site',
  'visitsBy.visitedOn': 'Day of the visit',
  'visitsBy.authority': 'Who came',
  'visitsBy.authority.labour': 'Labour or social inspectorate (federal)',
  'visitsBy.authority.flanders': 'Flemish inspectorate',
  'visitsBy.authority.wallonia': 'Walloon inspectorate',
  'visitsBy.authority.brussels': 'Brussels inspectorate',
  'visitsBy.authority.other': 'Someone else, such as the municipality',
  'visitsBy.authorityName': 'Name of the service',
  'visitsBy.authorityHint': 'The service, not the inspector.',
  'visitsBy.reference': 'Reference',
  'visitsBy.lines': 'What was asked',
  'visitsBy.linesHint': 'Do not name workers and do not describe an offence.',
  'visitsBy.line': 'Point {number}',
  'visitsBy.addLine': 'Add a point',
  'visitsBy.dropLine': 'Remove point {number}',
  'visitsBy.lineKind': 'Kind',
  'visitsBy.lineKind.papers': 'Papers to send',
  'visitsBy.lineKind.repair': 'Something to repair; the site’s supervisor sees it',
  'visitsBy.lineKind.other': 'Something else',
  'visitsBy.text': 'What',
  'visitsBy.ordered': 'Asked or ordered',
  'visitsBy.ordered.no': 'Asked',
  'visitsBy.ordered.yes': 'Ordered',
  'visitsBy.when': 'By when',
  'visitsBy.when.none': 'No day given',
  'visitsBy.when.once': 'At once',
  'visitsBy.when.day': 'A set day',
  'visitsBy.dueOn': 'Last day',
  'visitsBy.doneOn': 'Done on',
  'visitsBy.place': 'Where the proof is in Flie',
  'visitsBy.item.snags': 'Which snag',
  'visitsBy.item.equipment': 'Which inspection',
  'visitsBy.item.none': 'Not one in particular',
  'visitsBy.place.none': 'Nowhere',
  'visitsBy.place.dossier': 'The site’s inspection dossier',
  'visitsBy.place.equipment': 'Equipment inspections',
  'visitsBy.place.snags': 'The site’s snags',
  'visitsBy.letters': 'Letters about a fine',
  'visitsBy.letter': 'Letter {number}',
  'visitsBy.lettersHint': 'Only letters to the company, not to a person.',
  'visitsBy.addLetter': 'Add a letter',
  'visitsBy.dropLetter': 'Remove letter {number}',
  'visitsBy.letterKind': 'Kind of letter',
  'visitsBy.letterKind.proposal': 'A fine is being considered',
  'visitsBy.letterKind.decision': 'A decision with a fine',
  'visitsBy.letterKind.other': 'Another letter',
  'visitsBy.presentedOn': 'Day it was presented',
  'visitsBy.presentedHint':
    'The first time the postal worker offered it, also when nobody was there.',
  'visitsBy.remindedOn': 'Second letter on',
  'visitsBy.letterDueOn': 'Last day in the letter',
  'visitsBy.letterDueHint': 'For the regions Flie knows no period: type the day from the letter.',
  'visitsBy.answeredOn': 'Defence or appeal sent on',
  'visitsBy.paidOn': 'Paid on',
  'visitsBy.stop': 'Order to stop the work',
  'visitsBy.stop.no': 'No',
  'visitsBy.stop.oral': 'Yes, spoken',
  'visitsBy.stop.written': 'Yes, on paper',
  'visitsBy.stopOn': 'Day of the order',
  'visitsBy.part': 'Which part of the site',
  'visitsBy.writtenOn': 'Paper received on',
  'visitsBy.liftedOn': 'Lifted on',
  'visitsBy.liftedHint': 'Only what the inspectorate told you. Flie never works this out.',
  'visitsBy.closedOn': 'Closed on',
  'visitsBy.closedHint': 'An order to stop the work must first be lifted.',
  'visitsBy.status.closed': 'Closed on {day}',
  'visitsBy.status.stopped': 'Work stopped',
  'visitsBy.status.overdue': 'Overdue',
  'visitsBy.status.open': 'Open',
  'visitsBy.status.done': 'All done',
  'visitsBy.due.done': 'done on {day}',
  'visitsBy.due.once': 'at once',
  'visitsBy.due.day': 'by {day}',
  'visitsBy.due.overdue': 'overdue, was due {day}',
  'visitsBy.due.none': 'no day given',
  'visitsBy.day.presented': '{kind}: presented on {day}',
  'visitsBy.day.defence': 'Defence at the latest {day} (estimate)',
  'visitsBy.day.second': 'A second letter gives no new period.',
  'visitsBy.day.pay': 'Pay at the latest {day} (estimate)',
  'visitsBy.day.appeal': 'Appeal at the latest {day} (estimate)',
  'visitsBy.day.typed': 'Last day in the letter: {day}',
  'visitsBy.day.unknown': 'Flie knows no last day for this letter: read it in the letter.',
  'visitsBy.day.suspended':
    'If you sent an appeal to the labour court, it suspends the payment (Act of 2 June 2010, art. 3). If it was another answer, pay within the three months.',
  'visitsBy.day.answered': 'Defence or appeal sent on {day}',
  'visitsBy.day.paid': 'Paid on {day}',
  'visitsBy.stopLine.oral': 'Work stopped by a spoken order on {day}: {part}',
  'visitsBy.stopLine.written': 'Work stopped by an order on {day}: {part}',
  'visitsBy.stopLine.whole': 'the part is not noted',
  'visitsBy.stopLine.confirm': 'A confirmation on paper is expected by {day} (estimate).',
  'visitsBy.stopLine.missing':
    'Nothing recorded by {day}: ask your adviser. Do not resume the work on your own.',
  'visitsBy.stopLine.ratify':
    'An order by a supervisor usually also needs ratification within 14 days (decree of 14 July 2023, art. 67, § 2), and the 45 days to appeal can then run from the letter about it (art. 102/2). Ask your adviser whether it came. Do not resume the work on your own.',
  'visitsBy.stopLine.noDate': 'Flie knows no day for a confirmation here: ask the inspectorate.',
  'visitsBy.stopLine.paper': 'Paper received on {day}.',
  'visitsBy.stopLine.lifted': 'Lifted on {day}, as you noted.',
  'visitsBy.shifts': 'Shifts still planned there',
  'visitsBy.shiftsNone': 'No shifts are planned at this site from today.',
  'visitsBy.shiftsHint': 'Flie removes none of them. Change the plan yourself.',
  'visitsBy.shiftLine': '{day}, {from} to {to}: {name}',
  'visitsBy.photo': 'Photo {number}',
  'visitsBy.addPhoto': 'Add a photo of the paper',
  'visitsBy.photoPrivacy':
    'Avoid faces and names on a photo. Photos are private and stored encrypted.',
  'visitsBy.confirmRemove': 'Remove the visit to {name} with its photos? This cannot be undone.',
  'visitsBy.confirmPhoto': 'Remove this photo?',
  'visitsBy.law':
    'Fines of the labour authorities: thirty days for a defence and three months to pay or appeal (Social Penal Code, arts. 77 and 88; Act of 2 June 2010, art. 3), counted from the day the letter was presented. Flemish stop order: written confirmation within five working days, appeal within 45 days (decree of 14 July 2023, arts. 67 and 102/2). Not checked by a lawyer.',
  'visitsBy.repairs': 'To repair after an inspection',
  'visitsBy.repairsHint':
    'Add a photo of the repair, then say that it is done. The office sees both.',
  'visitsBy.finish': 'Done',
  'visitsBy.finishNamed': 'Done: {text}',
  'records.error.notLifted': 'First note when the order to stop the work was lifted.',
  'officeReminder.declaration':
    'The last day to declare what you owe after a creditor’s claim is {day}',
  'officeReminder.declarationPassed':
    'The last day to declare what you owe after a creditor’s claim was {day}',
  'officeReminder.maintenance': 'Maintenance: {count} jobs to do, the first by {day}',
  'officeReminder.maintenance.one': 'Maintenance: 1 job to do by {day}',
  'officeReminder.inspection': 'Inspection: something is due by {day}',
  'officeReminder.inspectionPassed': 'Inspection: something was due by {day}',
  'visitsBy.confirmOpen':
    'A last day is still open: {day}. Remove the visit to {name} with its photos anyway? This cannot be undone.',
  // On site without a signal (ADR 0175), and the technician's page (ADR 0176).
  'serviceJob.open': 'Open the appliance or complaint',
  'serviceJob.title': 'Job on site',
  'serviceJob.hint': 'What the office knows about this job, and what you did.',
  'serviceJob.off':
    'There is nothing to show here: your company does not use this page, or the work order is closed.',
  'serviceJob.visit': 'Record this visit',
  'serviceJob.complaint': 'What is wrong',
  'serviceJob.reported': 'Reported on {date}',
  'serviceJob.nextStep': 'Next step, from the office: {step}',
  'serviceJob.repairs': 'What technicians recorded',
  'serviceJob.noRepairs': 'Nothing recorded yet.',
  'serviceJob.repair': 'What did you do?',
  'serviceJob.day': 'Day',
  'serviceJob.outcome': 'How did you leave it?',
  'serviceJob.outcome.repaired': 'Repaired',
  'serviceJob.outcome.come-back': 'Somebody must come back',
  'serviceJob.outcome.not-done': 'Not repaired',
  'serviceJob.note': 'What you found and did',
  'serviceJob.noteHint': 'Facts about the work only, nothing about the people who live there.',
  'serviceJob.office': 'Something wrong? The office can correct or remove it.',
  'diary.offline':
    'No signal. You can write the weather and the note; this phone sends them later. Hours, work and photos show again with a signal.',
  'diary.offlineUnknown':
    'This phone has not read this day. If somebody already wrote something, you choose later which text to keep.',
  'diary.waiting': 'Kept on this phone. It is sent when there is a signal.',
  'diary.otherDays': 'Notes for other days that are not sent yet:',
  'diary.notSent': 'Your note was not saved. {reason} This is what you wrote:',
  'diary.useMine': 'Put my text in the form',
  'diary.throwAway': 'Throw my text away',
  'mySheets.kept': 'on this phone',
  'mySheets.offline': 'No signal. Sheets marked “on this phone” open; a link needs a signal.',
  'waste.waiting': 'Kept on this phone. It is sent when there is a signal.',
  'waste.notSent': '{name} was not recorded: {reason}',
  'waste.correct': 'Correct it',
  'sites.offline': 'No signal. These are the sites this phone read last.',
  'sites.offlineSite':
    'No signal. Below is what you can still record; the rest of this page needs a signal.',
  'siteTools.title': 'Tools on this site',
  'siteTools.hint':
    'What the office recorded at this site. Tell the office when something is missing, or is here and not in the list.',
  'siteTools.none': 'The office recorded no tool at this site.',
  'siteTools.hireEnds': 'Hire ends soon',
  'siteTools.hireEnded': 'Hire end has passed',
  'siteTools.inspection': 'Inspection soon',
  'siteTools.inspections': 'What the inspection reports say',
  'siteTools.inspectionsHint':
    'The latest report the office recorded for equipment inspected on this site. Do not use what is marked as not to be used. Equipment without a report here may still need an inspection.',
  'siteTools.inspectionPast': 'Inspection day has passed',
  'siteLog.onSite': 'What is kept about this site',
  'siteLog.offline': 'No signal. You see what this phone kept; what you add is sent once later.',
  'siteLog.refused': 'Not recorded: {reason}',
  'siteLog.confirmRemove': 'Remove this? This cannot be undone.',
  'siteLog.time': 'Hour, if known',
  'siteLog.error.photos': 'No more photos fit here.',
  'pollution.title': 'Pollution on site',
  'pollution.hint':
    'A fuel or oil spill, or bad soil found while digging: what happened and who was told. Stop the leak first. Flie tells nobody for you.',
  'pollution.add': 'Record pollution',
  'pollution.change': 'Change what was recorded',
  'pollution.cause': 'What happened',
  'pollution.cause.caused': 'Caused by our work',
  'pollution.cause.found': 'Found in the ground',
  'pollution.day': 'Day',
  'pollution.place': 'Place on the site',
  'pollution.placeHint': 'For example: behind the shed, next to the digger.',
  'pollution.product': 'Product, if known',
  'pollution.litres': 'About how many litres',
  'pollution.about': 'about {litres} litres',
  'pollution.measures': 'First measures',
  'pollution.decision': 'Decision of the authority received on',
  'pollution.decisionHint': 'In Flanders the clean-up then takes at most 180 days.',
  'pollution.told': 'Who was told',
  'pollution.toldNobody': 'Nobody recorded yet.',
  'pollution.tellAdd': 'Record who was told',
  'pollution.party': 'Who',
  'pollution.party.authority': 'Authority',
  'pollution.party.client': 'Client',
  'pollution.party.operator': 'Operator or owner of the land',
  'pollution.party.insurer': 'Insurer',
  'pollution.party.soil-expert': 'Soil expert',
  'pollution.party.other': 'Somebody else',
  'pollution.whom': 'Organisation',
  'pollution.whomHint': 'For example the municipality. No name of a person needed.',
  'pollution.toldOn': 'Told on',
  'pollution.how': 'How',
  'pollution.how.phone': 'By phone',
  'pollution.how.email': 'By e-mail',
  'pollution.how.in-person': 'In person',
  'pollution.how.form': 'With an official form',
  'pollution.how.other': 'Another way',
  'pollution.tell.flanders.caused':
    'Flanders: the operator, user or owner of the land tells the authority at once. That is the mayor, or OVAM for land of a municipality, a class 1 establishment or a soil investigation under way. Agree with the client who reports.',
  'pollution.tell.flanders.found':
    'Flanders: tell the client and agree who asks the municipality or OVAM what is needed.',
  'pollution.tell.brussels.caused':
    'Brussels: whoever caused it tells three parties as soon as possible: Brussels Environment, the operator, and the owner or other holder of a right in rem on the land, if known.',
  'pollution.tell.brussels.found':
    'Brussels: tell both the owner (or other holder of a right in rem) and the operator of the land as soon as possible. If you cannot find out who they are, tell Brussels Environment. They must report to Brussels Environment themselves once they know.',
  'pollution.tell.wallonia.caused':
    'Wallonia: whoever carries out the works tells the client, the operator or the guard of the land. Ask them who calls the authority. If pollution is above the legal values, the operator or guard of the land tells the supervising official and the municipal college at once (decree of 1 March 2018, art. 6). Ask your adviser whether you are the guard during the works.',
  'pollution.tell.wallonia.found':
    'Wallonia: whoever carries out the works tells the client, the operator or the guard of the land. If pollution is above the legal values, the operator or guard of the land tells the supervising official and the municipal college at once (decree of 1 March 2018, art. 6). Ask your adviser whether you are the guard during the works.',
  'pollution.reportBy':
    'Flanders: report at once, do not wait for this day. {date} is day 30, the last day for the short procedure.',
  'pollution.askAuthority':
    'Flanders: day 30 was {date} and no authority is recorded as told. Report now and ask the authority which procedure applies.',
  'pollution.cleanBy':
    'Flanders: day 180 after the decision, for the clean-up in the short procedure, is {date}.',
  'pollution.paper': 'Facts on one page',
  'pollution.paperTitle': 'Pollution on site: the facts',
  'pollution.none': 'No pollution recorded on this site.',
  'pollution.law':
    'Sources: Flemish Soil Decree of 27 October 2006 (damage cases), Brussels ordinance of 5 March 2009, art. 4, Walloon soil decree of 1 March 2018, art. 6, and government decree of 5 July 2018, art. 28. Flie does not decide whether something must be reported. No specialist checked this reading.',
  'signs.title': 'Signs around our work',
  'signs.hint':
    'Who answers for the signs, the rounds along them and the calls about them. Flie asks no location and never says that the signs comply.',
  'signs.error.noPermit':
    'This is for a site with a street permit. Record the permit on the site page first.',
  'signs.round': 'Round',
  'signs.madeToday': 'A round is recorded today.',
  'signs.noneToday': 'No round recorded today.',
  'signs.missing': 'Signs at {site}: no round recorded today yet. Last round: {day}.',
  'signs.missingFirst': 'Signs at {site}: no round recorded yet, also not for today.',
  'signs.missingMore': 'And {count} more sites without a round today.',
  'signs.noPermitToday': 'No street permit covers today, so no round is asked.',
  'signs.reason': 'Why',
  'signs.reason.daily': 'Daily round',
  'signs.reason.weather': 'After bad weather',
  'signs.reason.weekend': 'Before the weekend',
  'signs.remark': 'Remark',
  'signs.remarkHint': 'Say what was not in order and what you did. No names of people.',
  'signs.inOrder': 'In order',
  'signs.notInOrder': 'Not in order',
  'signs.law.daily':
    'Wallonia: the law asks a check of the signs every day, and after bad weather (decree of 16 December 2020, art. 4). It asks no written record.',
  'signs.law.decree':
    'Outside Wallonia: signs stay clean and in place during all of the works, and signs not needed after hours are covered or removed (ministerial decree of 7 May 1999). Flie found no rule for a daily check.',
  'signs.law.after-code':
    'Outside Wallonia: the road code behind the decree of 7 May 1999 ended on 1 June 2027. Ask the road manager which rules apply now.',
  'signs.law.ghent':
    'In Ghent, for infrastructure works: a name and number reachable day and night, and repair within 1 hour when safety is at risk, otherwise within 24 hours (regulation of 2021, art. 21). Read your permit for other towns.',
  'signs.contacts': 'Who answers for the signs',
  'signs.noContact': 'Nobody recorded yet.',
  'signs.worker': 'One of our workers',
  'signs.outside': 'Somebody outside the company',
  'signs.name': 'Name',
  'signs.phone': 'Telephone number',
  'signs.phoneHint': 'A work number, reachable while the signs stand there.',
  'signs.firm': 'Signalling firm',
  'signs.addContact': 'Add this person',
  'signs.rounds': 'Rounds',
  'signs.noRounds': 'No rounds recorded yet.',
  'signs.calls': 'Calls about the signs',
  'signs.noCalls': 'No calls recorded.',
  'signs.addCall': 'Record this call',
  'signs.call.received': 'Call received',
  'signs.call.onSite': 'Somebody on site',
  'signs.call.repaired': 'Repaired',
  'signs.caller': 'Who called',
  'signs.caller.police': 'Police',
  'signs.caller.city': 'Municipality or road manager',
  'signs.caller.client': 'Client',
  'signs.caller.other': 'Somebody else',
  'signs.callRemark': 'What it was about',
  'signs.callRemarkHint': 'No names of people.',
  'signs.sheet': 'Sheet to print',
  'signs.sheetHint': 'Only days with a street permit. A day without a round stays empty.',
  'signs.sheetTitle': 'Signs around the work: rounds',
  'signs.day': 'Day',
  'signs.keep': 'How long this is kept',
  'signs.keepText':
    'Names, numbers, rounds and calls are stored encrypted and deleted after {years} years, or earlier when somebody removes them. So are the photos; still, keep people out of them.',
  'signs.removeAll': 'Remove everything about the signs of this site',
  'pumping.title': 'Pumping groundwater',
  'pumping.hint':
    'The notification, the pumps, where the water goes and the meter readings. Flie works out no levy and files nothing.',
  'pumping.otherRegion':
    'These are the Flemish rules. Flie did not read the Brussels and Walloon rules on pumping: ask the region.',
  'pumping.regionUnknown':
    'The region of this site is not recorded. The advice below is about Flanders.',
  'pumping.yearLink': 'Volumes per year on all sites',
  'pumping.readings': 'Meter readings',
  'pumping.noReadings': 'No readings yet.',
  'pumping.lower':
    'This reading is lower than the one before. Is it right, or was the meter changed? Then give the new meter its own number.',
  'pumping.meter': 'Meter number',
  'pumping.meterHint': 'A new meter gets its own number.',
  'pumping.readOn': 'Read on',
  'pumping.volume': 'Reading in m³',
  'pumping.addReading': 'Add a reading',
  'pumping.none': 'No pumping recorded on this site.',
  'pumping.add': 'Record pumping',
  'pumping.change': 'Change the pumping',
  'pumping.formHint': 'Leave empty what you do not know yet.',
  'pumping.label': 'Name, such as the basement',
  'pumping.reference': 'Reference of the notification or permit',
  'pumping.holder': 'Holder',
  'pumping.driller': 'Drilling firm',
  'pumping.capacity': 'Capacity of all pumps together, m³ per hour',
  'pumping.capacityHint': 'The highest capacity on the plates of the pumps.',
  'pumping.perHour': '{volume} m³ per hour',
  'pumping.route': 'Where the water goes',
  'pumping.route.sewer-plant': 'Public sewer that ends in a treatment plant',
  'pumping.route.sewer': 'Public sewer, another or not known',
  'pumping.route.surface': 'Ditch or watercourse',
  'pumping.route.soil': 'Back into the ground',
  'pumping.route.reuse': 'Used again',
  'pumping.route.other': 'Somewhere else',
  'pumping.consentReference': 'Reference of the consent to discharge',
  'pumping.acknowledgedOn': 'Acknowledged or permitted on',
  'pumping.startedOn': 'Pumping started on',
  'pumping.stoppedOn': 'Pumping stopped on',
  'pumping.consentOn': 'Consent to discharge given on',
  'pumping.open.today': 'Pumping at {site}, {job}: no meter reading today yet.',
  'pumping.open.week': 'Pumping at {site}, {job}: no meter reading this week yet.',
  'pumping.openMore': 'And {count} more jobs that pump without a reading.',
  'pumping.asked.today':
    'No reading today. One is asked on each of the first five working days after the start.',
  'pumping.asked.week':
    'No reading this week. After the first five working days one is asked every week.',
  'pumping.firstDays': 'Read the meter on {days}, then every week.',
  'pumping.outsideRhythm':
    'Acknowledged before 1 July 2025 and started by 31 December 2026: this rhythm of readings does not apply. Read the conditions of your permit.',
  'pumping.consentMissing':
    'More than 10 m³ per hour into a sewer with a treatment plant: only with the express consent of whoever runs the plant. None is recorded.',
  'pumping.consentOf': 'Consent to discharge of {date}, reference {reference}.',
  'pumping.return':
    'More than 10 m³ per hour into the public sewer: a return to the Flemish Environment Agency may be due before 15 March of the next year. Check who files.',
  'pumping.capacityUnknown':
    'The pump’s flow is not recorded. Above 10 m³ per hour into the public sewer, the treatment plant’s operator must agree and a return may be due before 15 March of the next year. Fill in the flow.',
  'pumping.law':
    'Sources: VLAREM II, arts. 5.53.6.1.2 and 5.53.6.1.3, and the Flemish decree on integrated water policy, arts. 4.2.1.1.6 and 4.2.4.1. No specialist checked this reading.',
  'pumping.error.number': 'Type a number in m³, such as 12,5.',
  'pumping.yearTitle': 'Pumped groundwater per year',
  'pumping.yearHint': 'Volume per job and where the water went, worked out from the readings.',
  'pumping.year': 'Calendar year',
  'pumping.yearNone': 'No pumping recorded in this year.',
  'pumping.yearEndMissing':
    'The year-end reading is missing, so the volume around New Year can’t be split and is not counted.',
  'pumping.single':
    'A meter with one reading measures nothing yet. Add the reading at the start and at the end.',
  'pumping.returnBefore': 'A return may be due before {date}. Check who files.',
  'pumping.returnChecked': 'Somebody checked the return for this year.',
  'pumping.markChecked': 'Return checked: {site}, {job}',
  'facilities.title': 'Toilets, washing, canteen and first aid',
  'facilities.hint':
    'What the sector agreement asks for the people planned together, and who provides it. Planning stays possible whatever is missing.',
  'facilities.supervisorHint':
    'Who provides what on this site, as the office recorded it. Ask the office when something is wrong or missing.',
  'facilities.numbers': 'The numbers',
  'facilities.otherCommittee':
    'Your workers are not under joint committee 124. The royal decree of 25 January 2001 asks for toilets, washing places and a place to eat, without numbers. Look in your own sector’s agreement.',
  'facilities.committeeUnknown':
    'These numbers are for joint committee 124. Your committee is not recorded yet.',
  'facilities.notCounted': 'Not counted: nobody is planned on this site from today.',
  'facilities.from': 'From',
  'facilities.people': 'People together',
  'facilities.canteenArea': 'Canteen area',
  'facilities.othersMissing':
    'People of other companies are not counted yet. Type their number below.',
  'facilities.small':
    'Very exceptionally another arrangement is possible for very short works and small sites (5 workers), when the time is short and the normal one materially impossible. Ask the occupational physician first (art. 30). The numbers stay until then.',
  'facilities.urinals': 'Toilets may replace urinals.',
  'facilities.washbasins': 'One washbasin per 4 toilets or urinals (art. 27).',
  'facilities.chemical':
    'Chemical toilets: only in addition, on road works and large sites where normal toilets cannot be placed near the work, one per 10 people (art. 31).',
  'facilities.showersFor': 'Showers are counted because you answered that the work needs them.',
  'facilities.showersUnknown':
    'Showers are asked only for the kinds of work art. 24 lists. Answer that below.',
  'facilities.moving':
    'Exceptionally, on moving or widely spread sites, a small combined unit with a changing room and canteen may do, after advice from the occupational physician. Toilets and showers stay required, nearby or at a central place (art. 30bis).',
  'facilities.changing':
    'Changing rooms must be separate for men and women, with lockers (arts. 2, 14 and 15).',
  'facilities.law':
    'Sources: agreement of 10 March 2016 of joint committee 124 (arts. 2, 3, 14, 15, 17, 23, 24, 27, 30 and 31), amended on 9 November 2017, and the royal decree of 25 January 2001. No specialist checked this reading.',
  'facilities.who': 'Who provides what',
  'facilities.copy': 'Copy from {site}',
  'facilities.others': 'People of other companies there at the same time',
  'facilities.othersHint': 'Leave empty while nobody counted them.',
  'facilities.showerWork': 'Does this work need showers?',
  'facilities.showerWorkHint': 'Art. 24 of the agreement lists the kinds of work.',
  'facilities.item.toilets': 'Toilets',
  'facilities.item.urinals': 'Urinals',
  'facilities.item.taps': 'Taps',
  'facilities.item.showers': 'Showers',
  'facilities.item.canteen': 'Canteen',
  'facilities.item.changing': 'Changing rooms',
  'facilities.item.firstAid': 'First aid',
  'facilities.by': 'Provided by',
  'facilities.by.nobody': 'Not agreed yet',
  'facilities.by.own': 'Our company',
  'facilities.by.main-contractor': 'Main contractor',
  'facilities.by.subcontractor': 'Subcontractor',
  'facilities.by.client': 'Client',
  'facilities.by.other': 'Somebody else',
  'facilities.kept': 'Where the written agreement is kept',
  'facilities.firstAidNote':
    'When nobody planned holds a valid first-aid record, the ready-to-start check asks who gives first aid. Naming another company here answers that.',
  'facilities.paper': 'Agreement with a subcontractor',
  'facilities.paperHint': 'Print it and let both sign. Flie does not keep the name you type here.',
  'facilities.subcontractor': 'Name of the subcontractor',
  'facilities.doc.title': 'Agreement on the facilities on site',
  'facilities.doc.site': 'Site: {site}',
  'facilities.doc.main': 'Contractor: {name}',
  'facilities.doc.sub': 'Subcontractor: {name}',
  'facilities.doc.cleaning': '(cleaned by: {name})',
  'facilities.doc.terms':
    'Both may use the facilities, keep them clean and in good order, and tell each other when something is missing or broken. If the subcontractor does not provide what is agreed, the contractor does so at the subcontractor’s cost.',
  'facilities.doc.signMain': 'Date, name and signature for the contractor:',
  'facilities.doc.signSub': 'Date, name and signature for the subcontractor:',
  'ready.code.first-aid-open':
    '{site}: who gives first aid here? Nobody planned has a first-aid record that is still valid, or, without an end date, is from the past year (a refresher is asked every year as a rule: Code of well-being at work, art. I.5-9). If another company does, say so on the page about toilets, canteen and first aid.',
  'ready.code.operator-before-placing':
    '{devices} at {site}: you and the customer must tell the network operator together before this is placed (Brussels technical regulation for electricity, arts. 3.25, § 7, and 3.71, § 3). No day is recorded. Under the installed equipment, fill in “Sent on” once it is done.',
  'ready.code.operator-before-service':
    '{devices} at {site}: tell the network operator, together with the customer, before it goes into service. The Brussels regulation also names thirty days after (art. 2.5); the network operator can say which applies. No day is recorded. Under the installed equipment, fill in “Sent on” once it is done.',
  'ready.code.operator-region-unknown':
    '{devices} at {site}: the site’s region is not recorded, so Flie does not know whether the network operator must be told first.',
  'ready.openDevices': 'Open the installed equipment',
  'officeReminder.incident': 'Data incident: decide by {at} whether to tell the authority',
  'officeReminder.incidentPassed':
    'Data incident: the moment to tell the authority passed on {at}, and no decision is recorded',
  'officeReminder.request': 'Privacy request: answer by {day}',
  'officeReminder.requestPassed': 'Privacy request: the last day to answer was {day}',
  'officeReminder.privacyPapers': 'Settings changed since your draft privacy papers',
  'officeReminder.agreement':
    '{count} parties handle personal data for you without an agreement noted',
  'officeReminder.agreement.one':
    '1 party handles personal data for you without an agreement noted',
  'officeReminder.term': '{count} terms you gave a subcontractor or supplier have passed',
  'officeReminder.term.one': '1 term you gave a subcontractor or supplier has passed',
  'officeReminder.contract': '{count} contracts with private customers have a last day to meet',
  'officeReminder.contract.one': '1 contract with a private customer has a last day to meet',
  'officeReminder.toilets':
    '{site}: {people} people planned together on {day}. The sector agreement then asks for more: toilets {toilets}, urinals {urinals}',
  'officeReminder.snags': '{site}: {count} open snags whose last day has passed',
  'officeReminder.snags.one': '{site}: 1 open snag whose last day has passed',
  'officeReminder.snagsMore': '{count} more sites with an open snag whose last day has passed',
  'officeReminder.review': '{site}: {count} risk assessments to look at again',
  'officeReminder.review.one': '{site}: 1 risk assessment to look at again',
  'officeReminder.reviewMore': '{count} more sites with a risk assessment to look at again',
  'officeReminder.receipts': '{site}: {count} waste removals without a receipt recorded',
  'officeReminder.pollution':
    '{site}: pollution we caused on {day}, and telling the authority or the client isn’t noted yet. Report at once; this page says whom to tell.',
  'officeReminder.notSent':
    '{count} invoices were refused by the Peppol provider or aren’t confirmed yet',
  'officeReminder.notSent.one':
    '1 invoice was refused by the Peppol provider or isn’t confirmed yet',
  'officeReminder.certificate':
    '{count} other safety certificates of workers end soon or ended lately',
  'officeReminder.certificate.one':
    '1 other safety certificate of a worker ends soon or ended lately',
  'officeReminder.training': '{count} workers whose diisocyanate training ends soon or has ended',
  'officeReminder.training.one': '1 worker whose diisocyanate training ends soon or has ended',
  'officeReminder.products':
    '{count} hazardous products in use without a safety data sheet, or without an answer about diisocyanates',
  'officeReminder.products.one':
    '1 hazardous product in use without a safety data sheet, or without an answer about diisocyanates',
  'officeReminder.register':
    '{site}: {count} waste removals of an earlier month with empty columns in the Flemish register',
  'officeReminder.register.one':
    '{site}: 1 waste removal of an earlier month with empty columns in the Flemish register',
  'officeReminder.registerMore':
    'Waste removals with empty register columns, on other sites: {count}',
  'officeReminder.receipts.one': '{site}: 1 waste removal without a receipt recorded',
  'officeReminder.receiptsMore':
    'Waste removals without a receipt recorded on other sites: {count}',
  'officeReminder.repay': '{count} approved receipts without a recorded repayment',
  'officeReminder.repay.one': '1 approved receipt without a recorded repayment',
  'officeReminder.starter':
    '{count} dates about a worker’s wage category, if they are starting out in the trade. The first: {day}.',
  'officeReminder.starter.one':
    '1 date about a worker’s wage category, if they are starting out in the trade: {day}.',
  'officeReminder.pumping':
    '{count} pumping jobs of last year: check who files the return before 15 March',
  'officeReminder.pumping.one':
    '1 pumping job of last year: check who files the return before 15 March',
  'officeReminder.ownAgreements':
    '{count} collective agreements your company added end soon or have just ended',
  'officeReminder.ownAgreements.one':
    '1 collective agreement your company added ends soon or has just ended',
  'officeReminder.prevention': '{count} prevention plans or services end soon or have ended',
  'officeReminder.prevention.one':
    '1 prevention plan, or the external prevention service, ends soon or has ended',
  'officeReminder.publicAdvances':
    '{count} advances on public contracts were asked for 30 days ago or more and are not received',
  'officeReminder.publicAdvances.one':
    '1 advance on a public contract was asked for 30 days ago or more and is not received',
  'officeReminder.publicLetters':
    '{count} letters on public works contracts must go out soon, or are late',
  'officeReminder.publicLetters.one':
    '1 letter on a public works contract must go out soon, or is late',
  'safety.kind.road-signs': 'Placing road signs',
  'choices.pollutionLog.title': 'Pollution on site',
  'choices.pollutionLog.question': 'Do you record a spill or bad soil in Flie?',
  'choices.pollutionLog.on': 'Yes, the office and supervisors record it per site.',
  'choices.pollutionLog.what':
    'What happened, photos, and who was told and when. No names of people are needed.',
  'choices.pollutionLog.law':
    'Each region says whom to tell and how fast. No rule read so far asks for this list.',
  'choices.signRounds.title': 'Rounds along the road signs',
  'choices.signRounds.question': 'Do you record rounds and calls about the signs in Flie?',
  'choices.signRounds.on': 'Yes, on sites with a street permit.',
  'choices.signRounds.years': 'Years to keep them',
  'choices.signRounds.yearsHint':
    'From 1 to 10. Flie deletes older ones by night, also while this is off. No law read so far gives a period: ask your insurer.',
  'choices.signRounds.what':
    'The name and number of who answers for the signs, who made a round, and calls. Stored encrypted. No location.',
  'choices.signRounds.law':
    'Only Walloon rules were found to ask a check every day, and they ask no written record.',
  'choices.pumpingLog.title': 'Pumping groundwater',
  'choices.pumpingLog.question': 'Do you keep the meter readings of pumping in Flie?',
  'choices.pumpingLog.on': 'Yes, per site, with a list per year.',
  'choices.pumpingLog.what':
    'The notification, the pumps, where the water goes and the readings. No levy is worked out.',
  'choices.pumpingLog.law':
    'VLAREM II asks readings in Flanders on the first five working days and then weekly. Other regions were not read.',
  'extras.title': 'Extra work for the customer to approve',
  'extras.intro':
    'Mark this quotation as extra work to ask the customer’s approval of the price and keep it with its day and version.',
  'extras.mark': 'This is extra work',
  'extras.unmark': 'This is not extra work',
  'extras.customer': 'Customer who sees the price and may approve',
  'extras.customerHint':
    'Only customers with access to this project. A sent version appears in their own area, without your costs. Choose the person who signed the contract.',
  'extras.nobody': 'Nobody: approval on paper',
  'extras.noAccess': 'A customer without access to this project today',
  'extras.saved': 'Saved.',
  'extras.notShown': 'Sent, but no customer sees it in Flie. Record the approval on paper below.',
  'extras.waiting': 'Waiting for an answer from {name}.',
  'extras.missing': 'Version {version} is accepted, but no approval by the customer is recorded.',
  'extras.approved':
    '{name} approved version {version} for {amount} including tax, in the customer area on {day}.',
  'extras.refused': '{name} refused version {version} in the customer area on {day}.',
  'extras.approvedOnPaper':
    'Version {version} was approved on paper on {day}, for {amount} including tax. Paper: {reference}.',
  'extras.noReference': 'place not noted',
  'extras.formerCustomer': 'A former customer',
  'extras.paper': 'Approval of version {version} on paper',
  'extras.day': 'Day the customer signed',
  'extras.reference': 'Where the signed paper is kept',
  'extras.record': 'Record the approval',
  'extras.correct': 'Correct the approval',
  'extras.recorded': 'The approval is recorded and the version is accepted.',
  'extras.law':
    'For a building at a fixed price on an agreed plan, the law asks the owner’s written approval of the extra work and its price (old Civil Code, art. 1793, for contracts before 1 September 2027). Flie does not say whether an approval in the customer area counts as written: get a signed paper when it matters.',
  'extras.error.changed': 'This changed since it was shown. Read it again below.',
  'extras.error.answered': 'The customer already answered this version.',
  'customerExtras.title': 'Extra work',
  'customerExtras.name': '{title}, version {version}',
  'customerExtras.hint':
    '{company} asks for your approval before doing this work. Questions? Contact the office first.',
  'customerExtras.approve': 'Approve…',
  'customerExtras.refuse': 'Refuse…',
  'customerExtras.askApprove':
    'You approve this extra work, version {version}, for {amount} including tax. You cannot change your answer here afterwards.',
  'customerExtras.askRefuse':
    'You refuse this extra work, version {version}. You cannot change your answer here afterwards.',
  'customerExtras.confirmApprove': 'Yes, I approve',
  'customerExtras.confirmRefuse': 'Yes, I refuse',
  'customerExtras.sent': 'Your answer is recorded.',
  'customerExtras.approved': 'You approved this on {day}.',
  'customerExtras.refused': 'You refused this on {day}.',
  'handoverShare.title': 'Share with the customer',
  'handoverShare.intro':
    'Every customer with access to this project reads the ticked parts, as they are listed on this page now. A later change here does not reach them until you share a new version.',
  'handoverShare.parts': 'Parts to share',
  'handoverShare.names':
    'Check titles and texts first: somebody may have typed a person’s name in them.',
  'handoverShare.share': 'Share this version',
  'handoverShare.shared': 'Shared. Tell the customer that it is ready: Flie sends no message.',
  'handoverShare.versions': 'Shared versions',
  'handoverShare.version': 'Version {version}, shared on {day}. Lines: {count}',
  'handoverShare.notReceived': 'No customer confirmed having received it yet.',
  'handoverShare.received': '{name} received it on {day}',
  'handoverShare.withdrawn': 'Withdrawn on {day}. Its lines are deleted.',
  'handoverShare.withdraw': 'Withdraw and delete',
  'handoverShare.withdrawOne': 'Withdraw and delete version {version}',
  'handoverShare.error.size': 'This is too much for one file. Untick a part and try again.',
  'customerHandover.title': 'Handover file, version {version} of {day}',
  'customerHandover.intro':
    'What {company} recorded for the handover of this project. A part marked “Not recorded” is still open or kept elsewhere.',
  'customerHandover.changes': 'Changed since version {version}: {count}',
  'customerHandover.receive': 'I have received this file',
  'customerHandover.received': 'You confirmed on {day} that you received this version.',
  'customerHandover.receiveHint':
    'This only says that you received the file. You do not accept the works with it.',
  'invoices.extra': 'extra work',
  'invoices.extraApproved': 'Extra work: the customer approved version {version} on {day}.',
  'invoices.extraMissing':
    'Extra work: no approval by the customer is recorded for version {version}. You can still bill it.',
  'invoices.addWhole': 'Add all {count} unbilled lines of “{title}”',
  'sitePermits.file.add': 'Add the permit as a PDF (at most 5 MB)',
  'sitePermits.file.replace': 'Replace the PDF',
  'sitePermits.file.of': 'PDF of “{name}”',
  'sitePermits.file.open': 'Download the permit (PDF)',
  'sitePermits.file.openOne': 'Download “{name}” (PDF)',
  'sitePermits.file.saved': 'PDF stored, encrypted.',
  'sitePermits.file.remove': 'Remove the PDF',
  'sitePermits.file.removeOne': 'Remove the PDF of “{name}”',
  'sitePermits.file.confirmRemove':
    'Remove the PDF of “{name}”? The permit’s dates and conditions stay.',
  'sitePermits.file.removed': 'PDF removed.',
  'sitePermits.file.noStorage':
    'This installation has no file storage, so the permit cannot be stored here.',
  'sitePermits.file.stale':
    'Somebody changed this permit meanwhile. Reload the page and try again.',
  'sitePermits.file.copy':
    'The PDF is a copy to read. For a Brussels execution permit for works on the public road, a digital version or a paper copy is enough on request, together with its changes, its special conditions and the start notice. For other permits we found no rule that a digital version is enough: keep the permit itself at the works. For a planning permit in Brussels or Wallonia, the permit with its file, or a certified copy, must be there. Flie does not check whether this file is complete. An AI reading; no lawyer checked it.',
  'guiding.open': 'Checklist for the person who guides traffic',
  'guiding.title.until': 'Guiding traffic at our works',
  'guiding.title.from': 'Guiding traffic at our works (signal person)',
  'guiding.law': 'rule',
  'guiding.advice': 'advice',
  'guiding.named':
    'Only the person whom the company named for this task guides traffic. Not sure? Ask the office first.',
  'guiding.task':
    'You guide traffic only here, for the safety of the people who work at these works. You are not the police and not a school-crossing supervisor.',
  'guiding.instructed': 'Start only when someone has explained this task to you.',
  'guiding.age18': 'You must be at least 18.',
  'guiding.young': 'Under 18? Ask the office first.',
  'guiding.disc.until':
    'Stop traffic with the disc that shows sign C3 on both sides: at least 15 cm across, reflective or lit.',
  'guiding.disc.from':
    'Use the disc with sign C3, or a red light that you swing from side to side. Ask the office which disc the new rules want.',
  'guiding.vest.until':
    'Wear your high-visibility vest. Everyone who works on or beside the road wears one too.',
  'guiding.vest.flanders':
    'Wear a reflective safety vest with “signaalgever” on the front and the back.',
  'guiding.vest.brussels':
    'Wear a reflective safety vest with “signaalgever” or “signaleur” on the front and the back.',
  'guiding.vest.wallonia':
    'Wear a reflective safety vest with “signaleur” on the front and the back.',
  'guiding.vest.unknown':
    'Wear a reflective safety vest with “signaalgever” (Flanders, Brussels) or “signaleur” (Wallonia, Brussels) on the front and the back.',
  'guiding.powers.until':
    'You may stop traffic with the disc and give directions that keep the people at the works safe. You do not check papers and do not order parked cars to move: call the police for that.',
  'guiding.powers.from':
    'You may stop traffic or send it another way. You do not check papers and do not order parked cars to move: call the police for that.',
  'guiding.police': 'Orders of the police always come first.',
  'guiding.lights':
    'Do not guide traffic where traffic lights work, or on a motorway, an expressway or their slip roads.',
  'guiding.stand':
    'Do not stand on a lane that is open to traffic. Stand where drivers see you in time and where you can step away.',
  'guiding.bothSides':
    'Do machines or loads hinder road users? Then signal persons stand on both sides of every dangerous spot, unless the permit says otherwise.',
  'guiding.signsFirst': 'Work starts only when the signs are up.',
  'guiding.permitKept': 'If the signs need an authorisation, it is at the works.',
  'guiding.permitShown': 'Show that authorisation when the police or the road authority asks.',
  'guiding.check':
    'Look at the signs every day, and after storm or snow. Put right what fell, is dirty or is missing, or call the office.',
  'guiding.endOfDay':
    'When you leave: cover or remove signs that are not needed. If there are lamps, switch them on for the dark. If there is a board with a name and telephone number, leave it readable.',
  'guiding.footer':
    'An AI reading of the rules, not legal advice; no lawyer checked it. Your permit can ask more. Flie keeps no answers.',
  'choices.signalChecklist.title': 'Checklist for guiding traffic',
  'choices.signalChecklist.question':
    'Do you show crews a checklist for the person who guides traffic?',
  'choices.signalChecklist.on':
    'Yes, beside a permit for the street, and to print on the site’s page.',
  'choices.signalChecklist.what':
    'Nothing. The checklist is text to read; there is nothing to tick.',
  'choices.signalChecklist.law':
    'The Road Code lets the works supervisor stop traffic with a disc. New regional rules start on 1 June 2027, and the checklist follows the site’s region and the date. An AI reading; no lawyer checked it.',
  'attached.noKey':
    'Your administrator must first set the key that encrypts files. Until then nothing can be added here.',
  'documents.onSite': 'Who on the site can open it',
  'documents.onSiteOf': 'Who on the site can open {name}',
  'documents.access.office': 'Only the office',
  'documents.access.supervisors': 'The site’s supervisors',
  'documents.access.crew': 'The site’s supervisors and crew',
  'documents.accessSaved': 'Saved. Someone on the site sees it from their next visit to the page.',
  'documents.forSite': 'For which site',
  'documents.forSiteOf': 'Which site {name} is for',
  'documents.everySite': 'Every site of this project',
  'documents.siteGone': 'A site that is no longer in this project',
  'documents.siteSaved': 'Saved.',
  'documents.tellCrew': 'Tell the crew of {site}',
  'documents.tellCrewOf': 'Tell the crew of {site} about {name}',
  'documents.crewNew':
    'There is a document for this site: “{name}”. Open it in Flie under “Documents for this site”.',
  'documents.crewNewVersion':
    'There is a new version of “{older}” (added {day}): “{name}”. Do not work from the older one. Open the new one in Flie under “Documents for this site”.',
  'siteDocuments.title': 'Documents for this site',
  'siteDocuments.hint':
    'From the office. If you downloaded one earlier, open it here again: only the newest version is listed. You need a signal to open one.',
  'siteDocuments.added': 'added {date}',
  'siteDocuments.hintKept':
    'From the office. Only the newest version is listed. A document marked “on this phone” also opens without a signal.',
  'siteDocuments.offline':
    'No signal. Your phone read this list on {date} at {time}. The office can have replaced or closed a document since. Those marked “on this phone” open.',
  'siteDocuments.needsSignal': 'opens with a signal only',
  'siteDocuments.newVersion': 'new version',
  'documents.replaces': 'Replaces an older version',
  'documents.replacesHint':
    'The site and a new handover file then show only the new one. Who on the site could open the older one can open the new one, so check it for prices and names first.',
  'documents.replacesNone': 'No, it is a new document',
  'documents.replaced': 'Replaced by a newer version',
  'documents.confirmRemoveNewest':
    'Remove {name}? The version before it becomes the newest again, also for the site if it was open there.',
  'documents.none': 'No documents yet.',
  'documents.hint':
    'Data sheets of products, plans as built, maintenance manuals and the safety coordinator’s post-intervention file. Only administrators see them, unless you open one to the site or share it with a customer. Check an opened document for prices and names first.',
  'documents.kind': 'What it is',
  'documents.kind.product': 'Product document',
  'documents.kind.as-built': 'As-built document',
  'documents.kind.manual': 'Maintenance document',
  'documents.kind.other': 'Other document',
  'documents.part': 'For which part',
  'documents.noPart': 'No particular part',
  'documents.name': 'Name of the document',
  'documents.nameHint': 'For example the product, or what the plan shows.',
  'documents.file': 'File',
  'documents.fileHint':
    'A PDF or a photo, at most 5 MB. It is stored encrypted. Add a larger file in parts.',
  'documents.photo': 'Photo',
  'documents.add': 'Add document',
  'documents.added': 'Document added.',
  'documents.wrongType': 'Choose a PDF or a photo.',
  'documents.confirmRemove':
    'Remove “{name}”? The file is deleted for good, also for a customer you shared it with.',
  'documents.choose': 'Documents to share',
  'documents.shareHint':
    'The customer can open these files. Check them first for prices and names of people.',
  'documents.gone': 'No longer available. Ask the company for it.',
  'energy.documents': 'Data sheets of the products',
  'energy.documentsHint':
    'Keep the technical data sheet of what was used. They are in the handover dossier too.',
  'energy.dataSheet': 'Data sheet: {name}',
  'fire.copy.title': 'Photo of the signed paper',
  'fire.copy.hint':
    'For the office and the site’s supervisor. It is stored encrypted and deleted later with the company’s old records, or after five years.',
  'fire.copy.saveFirst': 'Save the fire permission first. Then you can add a photo.',
  'choices.signedPaperPhotos.title': 'Photos of a signed fire permission',
  'choices.signedPaperPhotos.question': 'Do you keep a photo of the signed paper in Flie?',
  'choices.signedPaperPhotos.on':
    'Yes, up to four per work order, for the office and the site’s supervisor.',
  'choices.signedPaperPhotos.what':
    'The photos, with the name and signature on the paper. They are stored encrypted, and deleted with your old records or after five years. If you switch this off, nobody can open them any more and they go only after that time. Remove them first if they must go sooner.',
  'choices.signedPaperPhotos.law':
    'The Code on well-being at work asks for a written fire permission, not for a photo of it. Keep the paper as well. An AI reading; no lawyer checked it.',
  'handover.state.not-received': 'Not received',
  'documents.kind.post-intervention': 'Post-intervention file of the safety coordinator',
  'safety.kind.asbestos-training': 'Asbestos removal, basic training (32 hours)',
  'safety.kind.asbestos-simple-training': 'Asbestos, simple operations only (8 hours)',
  'safety.kind.asbestos-refresher': 'Asbestos, yearly refresher (8 hours)',
  'safety.asbestosYear':
    'The refresher is yearly, so Flie fills in one year; change it if the certificate says otherwise. Whoever misses a refresher follows the basic training again (Code of well-being at work, arts. VI.3-67 and VI.3-68). The organiser must be on the list of the FPS Employment. An AI reading; no lawyer checked it.',
  'ready.code.asbestos-notice':
    'Your own asbestos removal at {site} has no notice to the labour inspectorate recorded. It goes at the latest 15 calendar days before the start (Code of well-being at work, art. VI.3-27, § 2). An AI reading; no lawyer checked it.',
  'ready.code.asbestos-notice-short':
    'The notice for your own asbestos removal at {site} went less than 15 calendar days before the start it states, and no written agreement of the inspectorate is recorded (Code of well-being at work, art. VI.3-27, § 2). An AI reading; no lawyer checked it.',
  'ready.code.asbestos-notice-moved':
    'The notice for your own asbestos removal at {site} states another start than the planned day. The inspectorate must hear of a change, with the reason, as soon as possible (Code of well-being at work, art. VI.3-27, § 2). An AI reading; no lawyer checked it.',
  'ready.code.asbestos-training':
    'Your company removes asbestos at {site} and no training for that work is recorded. Whoever does it needs the training first: check it, or give the task to someone trained (Code of well-being at work, art. VI.3-67). An AI reading; no lawyer checked it.',
  'ready.code.asbestos-refresher':
    'Your company removes asbestos at {site} and the recorded asbestos training has ended. Whoever misses the yearly refresher follows the basic training again before doing this work (Code of well-being at work, art. VI.3-68). An AI reading; no lawyer checked it.',
  'officeReminder.asbestosNotice':
    'Asbestos removal “{title}” on {start}: tell the labour inspectorate by {last}',
  'officeReminder.asbestosNoticeLate':
    'Asbestos removal “{title}” on {start}: no notice recorded, and its last day was {last}',
  'officeReminder.asbestosNoticeMoved':
    'Asbestos removal “{title}” is now on {start}: tell the labour inspectorate about the change',
  'officeReminder.asbestosNoticesMore': '{count} more asbestos removals with an open notice',
  'officeReminder.asbestosTraining':
    '{count} workers whose asbestos training ends soon or has ended',
  'officeReminder.asbestosTraining.one': '1 worker whose asbestos training ends soon or has ended',
  'choices.asbestosRemoval.title': 'Asbestos you remove yourself',
  'choices.asbestosRemoval.question': 'Does your company remove asbestos itself?',
  'choices.asbestosRemoval.on':
    'Yes: follow the notice and the trainings. This also needs “Asbestos: ask before each job”.',
  'choices.asbestosRemoval.what':
    'On the asbestos page of a work order: whether it is your own removal, the last day for the notice to the labour inspectorate and the notice you sent. The Ready to start check and the Overview show an open notice and people without a valid training. Switching this off deletes nothing.',
  'choices.asbestosRemoval.law':
    'Code of well-being at work, arts. VI.3-27, VI.3-28, VI.3-67 and VI.3-68. Flie sends no notice, checks no approval and stops no work. An AI reading; no lawyer checked it.',
  'asbestosRemoval.title': 'Your own asbestos removal',
  'asbestosRemoval.off':
    'Your company does not record its own asbestos removal. An administrator can switch it on under Company choices.',
  'asbestosRemoval.method': 'Do you remove asbestos yourself on this job?',
  'asbestosRemoval.methodHint':
    'Simple operations are the ones listed in the Code of well-being at work, annex VI.3-2, A.',
  'asbestosRemoval.method.none': 'No, or not known',
  'asbestosRemoval.method.simple': 'Yes, simple operations only',
  'asbestosRemoval.method.other': 'Yes, with another technique',
  'asbestosRemoval.lastDay':
    'Planned for {start}: the notice to the labour inspectorate goes at the latest on {last}.',
  'asbestosRemoval.sentOn': 'Notice sent on',
  'asbestosRemoval.startOn': 'Start stated in the notice',
  'asbestosRemoval.startHint': 'If the work moves, tell the inspectorate, then change this day.',
  'asbestosRemoval.reference': 'Reference of the notice (optional)',
  'asbestosRemoval.agreedOn': 'Written agreement for urgent work on (optional)',
  'asbestosRemoval.agreedHint':
    'Urgent work may start sooner only with the inspectorate’s written agreement.',
  'asbestosRemoval.sent': 'Notice sent on {date}.',
  'asbestosRemoval.notSent': 'No notice recorded.',
  'asbestosRemoval.issue.missing': 'No notice is recorded yet.',
  'asbestosRemoval.issue.late':
    'No notice is recorded and its last day has passed. Move the work, or ask the inspectorate for a written agreement if it is urgent.',
  'asbestosRemoval.issue.short':
    'The notice went less than 15 calendar days before the start it states, and no written agreement is recorded.',
  'asbestosRemoval.issue.moved':
    'The notice states {start}, not the planned day. Tell the inspectorate of the change, with the reason, as soon as possible.',
  'asbestosRemoval.before':
    'Consult the committee, or else the workers, before the notice goes. Give a copy to the employer at the place, and tell your prevention advisers.',
  'asbestosRemoval.training':
    'Whoever does the work has followed the basic training, and the refresher every year. Record both in the Dossier.',
  'asbestosRemoval.source':
    'Code of well-being at work, arts. VI.3-27, VI.3-28, VI.3-67 and VI.3-68. Flie sends nothing and does not say that the work may start. An AI reading; no lawyer checked it.',
  'choices.publicSiteEvents.title': 'Events on public works, recorded on site',
  'choices.publicSiteEvents.question':
    'May supervisors record on site what may cost time or money on public works?',
  'choices.publicSiteEvents.off': 'No. Only the office records it, under the project.',
  'choices.publicSiteEvents.on':
    'Yes, on the page of a site whose project is a public works contract. Also without a signal.',
  'choices.publicSiteEvents.what':
    'What happened, the day, the hour of an oral order, its effect in brief and the site. The office sees it under the project.',
  'choices.publicSiteEvents.law':
    'The royal decree of 14 January 2013 sets short periods: 48 hours to confirm an oral order, 30 days to report an unforeseen circumstance. An AI reading; no lawyer checked it.',
  'choices.recoveryYear.title': 'Year for catch-up rest',
  'choices.recoveryYear.question': 'When does your year for giving catch-up rest start?',
  'choices.recoveryYear.off': 'On 1 April',
  'choices.recoveryYear.on':
    'On 1 July: we install heating, ventilation, air conditioning or sanitary fittings.',
  'choices.recoveryYear.what': 'Only this choice. The page Yearly hours counts from that day.',
  'choices.recoveryYear.law':
    'PC 124 agreement of 12 June 2014, art. 6. It does not say which year applies to a company that also does other works: ask your payroll office. An AI reading; no lawyer checked it.',
  'overtime.loading': 'Reading the recovery year and the rest days…',
  'overtime.voluntary': 'Voluntary overtime in {year}',
  'overtime.estimate':
    'This is an estimate from the recorded time: the real number of voluntary hours can be lower or higher. The maximum is 360 hours a calendar year (Labour Act, art. 25bis).',
  'overtime.year2026':
    'For 2026 we count from 1 January. The employment service says that recovery hours (relance-uren) from January to March count towards the 360. For other voluntary hours from those months this is our reading of “per calendar year”.',
  'overtime.voluntaryHours':
    'Hours above the limits while a voluntary overtime agreement ran: {hours}',
  'overtime.voluntaryCompanyWeek':
    'Counted from your company’s shorter normal week: {hours}. That count applies when a collective agreement sets that week.',
  'overtime.above':
    'Above 360 on this count. Check which of these hours were voluntary: hours under royal decree no. 213, an exceptional increase of work, an unforeseen need or a variable schedule do not count.',
  'overtime.older':
    'This agreement started before 1 June 2026. If it was given before 1 April 2026, or for six months, it stopped on its end date and was not renewed by itself: a new written agreement for one year is needed (Act of 18 May 2026, art. 8). A one-year agreement signed from 1 April 2026 stays valid.',
  'overtime.noneAgreed':
    'No recorded time this year for a worker with a voluntary overtime agreement.',
  'overtime.without':
    'Workers with hours above the limits and no voluntary overtime agreement recorded this year: {n}. Without a written agreement beforehand, no hour is voluntary overtime.',
  'overtime.noArrangements':
    'The recorded agreements could not be read, so voluntary overtime is not counted.',
  'overtime.recovery': 'Recovery year {from} to {to}',
  'overtime.recoveryAbout':
    'For manual workers of PC 124 (agreement of 12 June 2014, art. 6). An administrator chooses under Company choices whether the year starts on 1 April or 1 July.',
  'overtime.due':
    'This period ends on {to}. Workers with 8 hours or more above the limits: {n}. Check whether they still have to get rest.',
  'overtime.over': 'Hours above the limits: {hours}',
  'overtime.overAgreed':
    'Hours above the limits: {hours}, of which {agreed} while a voluntary overtime agreement ran',
  'overtime.rest': 'Catch-up rest days: {given} given, {planned} planned',
  'overtime.construction': 'Construction catch-up rest, apart: {n} days',
  'overtime.internal':
    'The hours worked may at no time in the period be more than 143 hours above the average (Labour Act, art. 26bis § 1bis; 280 for certain road works). Flie does not calculate this: check it with your payroll office.',
  'overtime.recoveryNone': 'No hours above the limits and no catch-up rest in this period.',
  'overtime.noSubtract':
    'Flie does not subtract the two. Voluntary overtime needs no rest. For some other hours the worker can choose not to take rest. A rest day here may have been given for Sunday or public-holiday work. By law the average over the year may not be above 40 hours a week, or the shorter week of a collective agreement; voluntary overtime is left out, and holidays and absences count as worked.',
  'overtime.restBy':
    'As a rule, rest for this period must be given by {to}. In some cases the law allows more time (Labour Act, art. 26bis § 3). Rest chosen under royal decree no. 213 has its own term: twelve months after the period in which the hours were worked.',
  'overtime.late':
    'For an exceptional increase of work (art. 25) or urgent work for a third party (art. 26 § 2), at most 65 hours may still be recovered until {until}, but not with a flexible schedule (art. 20bis).',
  'overtime.source':
    'Advice only. Counted from the recorded time, approved or not; each hour counts on its own date, so these figures can differ a little from the counts above. Flie does not know on which legal ground an hour above the limits was worked. An AI reading of the official texts; no lawyer checked it.',
  'teamWork.listed':
    'Ticked from your lists of students and apprentices. Untick it if it is wrong.',
  'teamWork.listsUnread':
    'Your lists of students and apprentices could not be read, so nobody is ticked for you. Tick them yourself.',
  'teamWork.notTicked':
    'On your list of students or apprentices that day, but not ticked here: {names}. Check whether that is right.',
  'trainings.qualify': 'Record qualifications',
  'trainings.qualifyOne': 'Record qualifications from {title}',
  'trainings.qualifyHint':
    'Tick only who obtained the certificate: following a training is not the same as passing it. The date obtained is the training’s last day.',
  'trainings.qualifyWho': 'Who obtained it?',
  'trainings.qualifyPerson': '{name}, {hours} hours on {date}',
  'trainings.qualifyRecorded': '{name}, {hours} hours on {date} (already recorded)',
  'trainings.qualifySave': 'Save the qualifications',
  'trainings.qualifySaved': 'Qualifications saved: {n}.',
  'trainings.needs': 'Qualifications that need a training',
  'trainings.needsHint':
    'Safety qualifications of active workers that ended in the past year or end within {days} days, without a newer one.',
  'trainings.needsShow': 'Show the list',
  'trainings.needsPlan': 'Plan a training',
  'trainings.needsPlanOne': 'Plan a training: {title}',
  'trainings.needsNone': 'No qualification needs a training now.',
  'trainings.needsEnded': '{name}: ended on {date}',
  'trainings.needsEnds': '{name}: ends on {date}',
  'welcome.mentorPicked':
    'Chosen for you: the mentor at work from your list of apprentices. Choose somebody else if needed.',
  'welcome.mentorAway':
    'The mentor at work from your list of apprentices is not in this list. Choose another colleague.',
  'contracts.visitMonths': 'A visit every … months',
  'contracts.visitMonthsHint':
    'What the contract promises the customer. Leave it empty when it names no visits.',
  'contracts.visits': 'Visits',
  'contracts.visits.none': 'No visit planned from this contract yet.',
  'contracts.visits.planned': 'The visit is in the draft plan.',
  'contracts.visits.next': 'One visit every {months} months. The next one is planned on {date}.',
  'contracts.visits.due':
    'One visit every {months} months. The next one falls on {date} and is not planned yet.',
  'contracts.visits.unknown':
    'One visit every {months} months. No visit was planned from here, so Flie does not know when the last one was.',
  'contracts.visits.plan': 'Plan a visit',
  'contracts.visits.add': 'Put the visit in the plan',
  'contracts.visits.crewHint': 'The worker must be assigned to this site on that day.',
  'contracts.visits.hint':
    'Workers see a visit once you publish the plan. You move or remove it there. Flie knows what was planned, not whether the visit took place.',
  'contracts.visits.ended': 'This contract has ended, so no visit can be planned from it.',
  'contracts.next.visit': 'Visit to plan by {date}',
  'worksheet.title': 'Worksheet for catch-up rest',
  'worksheet.about':
    'Flie fills in what it recorded; you type what it cannot know. Nothing on this worksheet is kept.',
  'worksheet.rest': 'Hours not yet matched by rest',
  'worksheet.above': 'Hours above the limits',
  'worksheet.aboveHint':
    'Counted in this period. Rest still open from the period before is not included. You can type 12:30 or 12,5.',
  'worksheet.noRest': 'Of which hours that need no rest here',
  'worksheet.noRestHint':
    'Voluntary overtime (art. 25bis), work after an accident or urgent repairs to your own machines (art. 26 § 1, 1° and 2°), hours paid out at the worker’s request (art. 26bis § 2bis) and hours under royal decree no. 213, which has its own rules. Hours above the limits while a voluntary overtime agreement ran: {agreed}.',
  'worksheet.days': 'Full rest days already given for these hours',
  'worksheet.daysHint':
    'Catch-up rest days in Flie: {given} given, {planned} planned. Leave out rest for work on a Sunday or public holiday, and rest days under royal decree no. 213.',
  'worksheet.left':
    'Not yet matched by rest: {hours}. That is {days} full days of 8 hours and {remainder} left over.',
  'worksheet.restNote':
    'This is a sum, not what the law requires. The real amount can be higher or lower, because the law looks at the average working week over the whole period, in which holidays and absences count as working time. One full rest day goes with each 8 hours (Labour Act, art. 26bis § 3); the act does not say what happens to a smaller remainder.',
  'worksheet.limit': 'The limit of 143 hours',
  'worksheet.start': 'Count from',
  'worksheet.startHint':
    'The first day of the period, or the worker’s first day of employment if that is later. First day with recorded time: {date}. If work before that day is missing from Flie, this figure is too low.',
  'worksheet.startNone': 'Flie has no recorded time for this worker in this period.',
  'worksheet.recorded': 'Recorded from {from} to {to}: {hours}',
  'worksheet.leftOut': 'Recorded hours the limit leaves out',
  'worksheet.leftOutHint':
    'Hours paid out at the worker’s request (art. 26bis § 2bis) and, according to the employment service, voluntary overtime.',
  'worksheet.average': 'Average hours a week',
  'worksheet.averageHint':
    '40, or the shorter week of a collective agreement. Never the contract hours of a part-time worker.',
  'worksheet.limitHours': 'Limit in hours',
  'worksheet.limitHint':
    '143; 280 only for workers on certain road works (agreement of 30 September 2019 in PC 124).',
  'worksheet.absent': 'Hours of holidays and absences',
  'worksheet.absentHint':
    'Whether these count for this limit is not settled. Type them to see a second, stricter figure. Never add catch-up rest days.',
  'worksheet.higher': 'On {date}: {hours} above the average, beside a limit of {limit}.',
  'worksheet.lower':
    'On {date}: not above the average ({hours} below it), beside a limit of {limit}.',
  'worksheet.strict': 'With holidays and absences counted: {result}',
  'worksheet.reached':
    'On these figures the limit is reached. Hours that count towards it may not go above it. According to the employment service, new overtime of that kind is possible only after catch-up rest has been given. Check with your payroll office.',
  'worksheet.limitNote':
    'This figure holds for {date} only. The law sets the limit for every moment of the period (Labour Act, art. 26bis § 1bis), and it may have been higher on another day. A part of a week counts by its days, which is Flie’s choice.',
  'worksheet.tooEarly': 'No full week has passed since that day, or it falls outside the period.',
  'worksheet.unreadable': 'Fill in every field with a number of hours, such as 12:30 or 12,5.',
  'worksheet.source':
    'Advice only: nothing is refused, filed or paid from this. An AI reading of the official texts as saved up to 1 June 2026; no lawyer checked it.',
  'letterMail.title': 'Send by e-mail',
  'letterMail.notConfigured':
    'This installation has no e-mail service, so Flie cannot send this letter.',
  'letterMail.from': 'Goes out from {address}.',
  'letterMail.to': 'E-mail address',
  'letterMail.copy': 'Copy to (optional)',
  'letterMail.copyHint': 'Both addresses see each other.',
  'letterMail.confirmCopy':
    'Send this letter to {address}, with a copy to {copy}? An e-mail cannot be taken back.',
  'letterMail.toCopy': '{address}, copy to {copy}',
  'letterMail.error.copyTo': 'Fill in one valid address for the copy, other than the first one.',
  'letterMail.subject': 'Subject',
  'letterMail.text': 'Text',
  'letterMail.openPlaces': 'Fill in or remove the dotted places first.',
  'letterMail.send': 'Send…',
  'letterMail.confirm': 'Send this letter to {address}? An e-mail cannot be taken back.',
  'letterMail.yes': 'Yes, send it',
  'letterMail.back': 'Not yet',
  'letterMail.close': 'Close',
  'letterMail.earlier': 'E-mailed before',
  'letterMail.retry': 'Try again',
  'letterMail.remove': 'Remove',
  'letterMail.removeNamed': 'Remove the e-mail: {mail}',
  'letterMail.confirmRemove':
    'Remove this e-mail from Flie? It stays in the mailbox of whoever received it: {mail}',
  'letterMail.removed': 'Removed from Flie.',
  'letterMail.state.unconfirmed':
    'No answer from the e-mail service. The letter may or may not have been sent.',
  'letterMail.state.sent': 'Sent.',
  'letterMail.failed.unauthorized':
    'Not sent: the e-mail service does not accept this installation’s key.',
  'letterMail.failed.rejected': 'Not sent: the e-mail service refused it. Check the address.',
  'letterMail.failed.rate-limited': 'Not sent: the e-mail service asks to wait. Try later.',
  'letterMail.failed.unavailable': 'Not sent: the e-mail service did not answer.',
  'letterMail.error.unread': 'Flie could not read which e-mails were sent.',
  'letterMail.error.general': 'This did not work. Try again.',
  'letterMail.error.recipient': 'Fill in one valid e-mail address.',
  'letterMail.error.switched-off': 'The company switched this off under Company choices.',
  'letterMail.error.mail-not-configured': 'This installation has no e-mail service.',
  'letterMail.error.site-archived': 'This site is archived.',
  'letterMail.error.not-waiting': 'This version of the quotation no longer waits for an answer.',
  'letterMail.error.not-renewing':
    'This contract no longer renews by itself, or the last day to object has passed.',
  'letterMail.none': 'No e-mail was sent.',
  'letterMail.error.order-closed': 'This order is closed or cancelled, so no e-mail goes out.',
  'letterMail.error.no-snags':
    'The site is archived or this company has nothing left to fix here, so no e-mail goes out.',
  'letterMail.error.no-claim':
    'Interest and costs cannot be asked for this invoice yet. Check the kind of customer and the first reminder.',
  'letterMail.error.disputed': 'The customer disputes this invoice, so no letter goes out.',
  'letterMail.error.nothing-open': 'Nothing is open on this invoice.',
  'letterMail.error.too-many-records': 'This invoice has no room for another entry.',
  'letterMail.error.too-many-mails': 'The limit of 50 letters in 24 hours is reached.',
  'letterMail.error.other-day':
    'This letter was written on another day. Reload the page and write it again, with today’s date.',
  'letterMail.error.other-provider':
    'The installation now uses another e-mail service. Write the letter again.',
  'customerDefects.title': 'Report a defect',
  'customerDefects.received': 'received',
  'customerDefects.inProgress': '{company} is working on it',
  'customerDefects.done': 'done',
  'customerDefects.notTakenOn': 'not taken on; ask {company} why',
  'customerDefects.where': 'Where',
  'customerDefects.choose': 'Choose a place',
  'customerDefects.note': 'What is wrong?',
  'customerDefects.hint':
    'Describe what you see and in which room. {company} reads it and contacts you. For danger, such as a gas smell, call for help at once.',
  'customerDefects.send': 'Send to the office',
  'customerDefects.sent': 'The office has your report.',
  'customerDefects.tooMany':
    'Ten of your reports are still open, or the list is full. Contact the office.',
  'afterSales.byCustomer': 'reported by customer {name}',
  'choices.customerDefects.title': 'Defects reported by customers',
  'choices.customerDefects.question': 'Can customers report a defect from their own area?',
  'choices.customerDefects.off': 'No: they call or write',
  'choices.customerDefects.on': 'Yes: each report opens a complaint file',
  'choices.customerDefects.what':
    'A customer with access to a project describes what is wrong. It opens a file under Complaints and repairs, so that choice must be Yes too. The customer sees their own words and how far it is, never your notes or the reason why you refused. Flie says nothing to them about a guarantee and sends no message. Their words go with the file, or when you erase the customer; the file itself then stays, so correct it or remove it if it still names them.',
  'choices.customerDefects.law':
    'No law asks for this. A report here may count as a notice of a defect, so look at the list often. An AI reading; no lawyer checked it.',
  'choices.customerDefects.link': 'Open complaints and repairs',
  'choices.letterMails.title': 'Letters by e-mail',
  'choices.letterMails.question': 'Can administrators e-mail letters from Flie?',
  'choices.letterMails.off': 'No: the office prints or copies them',
  'choices.letterMails.on': 'Yes: an administrator checks each letter and presses send',
  'choices.letterMails.what':
    'The invitation to look at the street, the notice of access for your client to sign, the papers about a complaint, the reminder of an invoice, the letter with interest and costs, the question about a quotation, the reminder that a maintenance contract renews, an order to a supplier and a subcontractor’s snags on a site. Per letter Flie keeps the address, the text, the day and whether it was sent. Only administrators see it. It goes with the record it is about, and letters about invoices, invitations and notices also after the years chosen for payments and for photos of the street. Nothing goes out by itself, and only when this installation can send e-mail. If you choose No later, the letters are hidden, not deleted.',
  'choices.letterMails.law':
    'No law asks for this. A consumer’s first reminder may go by e-mail: the fourteen days then start the day after it was sent (art. XIX.2, Economic Law Code). An AI reading; no lawyer checked it.',
  'choices.letterMails.link': 'Open quotations without an answer',
  'followUps.mailSubject': 'Our quotation: {title}',
  'apprentices.siteNote':
    'This is a help from the published plan, for your sites only. Agree with the office on what to change.',
  'choices.apprenticeSiteNotes.title': 'Notes about apprentices for supervisors',
  'choices.apprenticeSiteNotes.question':
    'May supervisors see the notes about apprentices and young workers at their own sites?',
  'choices.apprenticeSiteNotes.on': 'Yes, for today and tomorrow',
  'choices.apprenticeSiteNotes.what':
    'Nothing new. A supervisor sees only the note in the check Ready to start, such as a school day, no mentor on site, or hours that are too long for a minor. A note can show that somebody is a minor. The birthday, the school days, the mentor and the agreement stay with the office. This works only while you record apprentices.',
  'choices.apprenticeSiteNotes.law':
    'The Labour Act protects workers under 18 with shorter days and more rest (arts. 31 to 34ter). Tell the people concerned who sees these notes. Flie only warns and blocks nothing. An AI reading; no lawyer checked it.',
  'choices.apprenticeSiteNotes.link': 'Open the apprentices and young workers',
  'office.due.reported.accidents': 'Accidents entered from a site, to decide: {count}',
  'office.due.reported.damage': 'Damage or theft entered from a site, to complete: {count}',
  'siteReport.title': 'Report an accident or damage',
  'siteReport.hint':
    'It goes to the office, who completes it. You will not see it here again. Sending needs a connection.',
  'siteReport.accident': 'Accident',
  'siteReport.damage': 'Damage or theft',
  'siteReport.call':
    'Help first. Then phone the office at once: some accidents must be reported to the labour inspectorate immediately. This form does not replace that call.',
  'siteReport.crewHint':
    'Who was planned at this site that day. For anybody else, phone the office.',
  'siteReport.send': 'Send to the office',
  'siteReport.choose': 'Choose',
  'siteReport.noTool': 'None of these',
  'siteReport.sentAccident': 'Sent. The office now has the accident in its log.',
  'siteReport.sentDamage': 'Sent. You can still add photos below.',
  'siteReport.photo': 'Add a photo of the damage',
  'siteReport.photoHint':
    'Of the damage, without people. You can add photos for 24 hours, while this page stays open.',
  'siteReport.photoSent': 'Photo sent.',
  'siteReport.by': 'Entered from the site by {name}',
  'siteReport.error.off': 'The company does not use this. Phone the office.',
  'siteReport.error.archived': 'This site is archived.',
  'siteReport.error.full': 'The office’s list is full. Phone the office.',
  'siteReport.error.photos': 'This file already has 20 photos.',
  'siteReport.error.storage': 'There is no room for more photos. Phone the office.',
  'siteReport.error.notSupervised': 'You did not supervise this site that day.',
  'siteReport.error.notOnSite':
    'This worker was not planned at this site that day. Phone the office.',
  'siteReport.error.future': 'That day or time has not come yet.',
  'siteSupplement.title': 'Hours with a supplement',
  'siteSupplement.hint':
    'Record how long somebody of your crew did work for which the construction agreement sets a supplement, today or up to six days back. The office checks it and corrects mistakes: phone when you see one. You need a signal to send.',
  'siteSupplement.crewHint':
    'Who was planned at this site that day, without yourself. For anybody else, phone the office.',
  'siteSupplement.taken':
    'A time for that work on that day is already recorded for this worker. Phone the office to correct it.',
  'choices.siteSupplementEntry.title': 'Hours with a supplement entered on site',
  'choices.siteSupplementEntry.question':
    'May supervisors record the hours with a sector supplement of the crew at their own sites?',
  'choices.siteSupplementEntry.on': 'Yes, up to six days back',
  'choices.siteSupplementEntry.what':
    'The same record you make yourself: the worker, the day, the kind of work and the time, for somebody planned at that site that day. Supervisors cannot record their own hours, read what is recorded or change it afterwards. You see who recorded each line and remove what is wrong before it goes to the payroll office. This works only for the kinds of work you record under the choice for the payroll office. If you choose No later, the lines stay.',
  'choices.siteSupplementEntry.law':
    'No law asks for this. The supplement counts only for the time the work really took (agreement no. 123049/CO/124, art. 4), and the supervisor is there to see it. Tell your workers who records it. An AI reading; no lawyer checked it.',
  'choices.siteSupplementEntry.link': 'Open the hours with a supplement',
  'siteTravel.title': 'Daily travel of the crew',
  'siteTravel.hint':
    'Record how somebody of your crew travelled and the kilometres you know, such as those of the van, today or up to six days back. The office checks it and corrects mistakes: phone when you see one. You need a signal to send.',
  'siteTravel.crewHint':
    'Who was planned at this site that day, without yourself. For anybody else, phone the office.',
  'siteTravel.taken':
    'Kilometres for that day and way of travelling are already recorded for this worker. Phone the office to correct them.',
  'choices.siteTravelEntry.title': 'Daily travel entered on site',
  'choices.siteTravelEntry.question':
    'May supervisors record the daily travel of the crew at their own sites?',
  'choices.siteTravelEntry.on': 'Yes, up to six days back',
  'choices.siteTravelEntry.what':
    'The same record you make yourself: the worker, the day, how they travelled and the kilometres, never an address or a route, for somebody planned at that site that day. Supervisors cannot record their own travel, read what is recorded or change it afterwards. You see who recorded each line and remove what is wrong before it goes to the payroll office. If you choose No later, the lines stay.',
  'choices.siteTravelEntry.law':
    'No law asks for this. The allowance follows how a worker travelled and how far (agreement no. 156421/CO/124, art. 5 and 6), and the supervisor often knows who was in the van. Tell your workers who records it. An AI reading; no lawyer checked it.',
  'choices.siteTravelEntry.link': 'Open the daily travel',
  'choices.siteAccidentEntry.title': 'Accidents entered on site',
  'choices.siteAccidentEntry.question':
    'May supervisors enter an accident at their own sites in the log?',
  'choices.siteAccidentEntry.on': 'Yes, up to six days back',
  'choices.siteAccidentEntry.what':
    'The same facts as in your log, about somebody planned there that day: never the injury or the care. The supervisor cannot read the log or change the line afterwards. You see who entered it, and you decide whether it must be declared. This works only while you keep the log. If you choose No later, the lines stay in the log.',
  'choices.siteAccidentEntry.law':
    'No law asks for this. An accident at work must be declared within eight days, so it helps to know soon. A named worker’s accident is health data (GDPR, art. 9): decide who needs to enter it, and tell your workers. An AI reading; no lawyer checked it.',
  'choices.siteAccidentEntry.link': 'Open the accident log',
  'choices.siteDamageEntry.title': 'Damage and theft entered on site',
  'choices.siteDamageEntry.question': 'May supervisors enter damage or theft at their own sites?',
  'choices.siteDamageEntry.on': 'Yes, up to six days back, with photos',
  'choices.siteDamageEntry.what':
    'What happened, when, where, which tool, and photos without people. The supervisor adds photos for a day and reads no files. You add the policy and the day by which the insurer must know. If you choose No later, the files stay.',
  'choices.siteDamageEntry.law':
    'No law asks for this. Your policy names the term to tell the insurer, so it helps to know soon. An AI reading; no lawyer checked it.',
  'choices.siteDamageEntry.link': 'Open the damage files',
  // The accepted work on the site page (ADR 0067 amendment).
  'choices.siteQuotedWork.title': 'Accepted work shown on site',
  'choices.siteQuotedWork.question':
    'May supervisors see at their own sites what the customer accepted?',
  'choices.siteQuotedWork.on': 'Yes, without prices',
  'choices.siteQuotedWork.what':
    'Nothing new. The site page shows the lines of the newest accepted quotation of the project: what, how much and which are prevention measures. It leaves out prices, costs and margins. A price you typed in a description or a title does show.',
  'choices.siteQuotedWork.law':
    'No law asks for this. It saves the supervisor a call to the office about what was sold.',
  'choices.siteQuotedWork.link': 'Open the quotations',
  'choices.keepSiteDocuments.title': 'Site documents without a signal',
  'choices.keepSiteDocuments.question':
    'May phones keep the documents you opened to a site, so they open without a signal?',
  'choices.keepSiteDocuments.on': 'Yes, those of today’s sites',
  'choices.keepSiteDocuments.what':
    'Nothing on the server. The Today page of a supervisor or worker downloads the documents they may open on that day’s sites, at most 25 MB together. The copies on the phone are not encrypted and stay after signing out. Flie removes one when the page next opens with a signal and the document was replaced, closed or is of another day’s site. Until then someone can still see an older drawing; the page then says when it read the list.',
  'choices.keepSiteDocuments.law':
    'No law asks for this. It helps in a basement or on a site without coverage. Leave it off when your documents show names or prices that must not stay on a phone.',
  'choices.keepSiteDocuments.link': 'Open the sites',
  'quotedWork.title': 'What the customer accepted',
  'quotedWork.hint':
    'For the whole project, without prices. Ask the office before you do anything more or different.',
  'quotedWork.accepted': 'version {version}, accepted {date}',
  'quotedWork.prevention': 'prevention measure',
  // The company's Peppol provider (BC38, ADR 0205).
  'peppol.title': 'Peppol provider',
  'peppol.linkHint': 'who sends and receives your structured invoices',
  'peppol.intro':
    'Choose the provider your company already uses for structured invoices. Flie hands your invoices to it and, where it can, reads what your suppliers sent. What it charges is between your company and the provider.',
  'peppol.untested':
    'Flie’s makers had no account with these providers: each connection was built from the provider’s documentation and tried with invented answers only. Start in the test environment.',
  'peppol.now': 'Connected now',
  'peppol.none': 'No provider yet: Flie makes the files and sends nothing.',
  'peppol.testNow': 'Test environment: nothing reaches your customers.',
  'peppol.realNow': 'Real environment: invoices reach your customers.',
  'peppol.unusable': 'The stored keys can no longer be read. Type them again below.',
  'peppol.check': 'Check the connection',
  'peppol.check.reached': 'Your provider answered. Documents waiting there: {count}.',
  'peppol.check.cannot-check':
    'This provider has nothing Flie can ask without sending. Send one invoice in its test environment, or a real one, to see whether it works.',
  'peppol.check.unauthorized': 'Your provider did not accept the keys.',
  'peppol.check.rate-limited': 'Your provider asks to wait a moment.',
  'peppol.check.unavailable': 'Your provider gave no answer Flie can read.',
  'peppol.remove': 'Disconnect',
  'peppol.removeConfirm':
    'Disconnect {label}? Flie forgets its keys. What was sent and received stays recorded.',
  'peppol.removed': 'Disconnected.',
  'peppol.saved': 'Saved.',
  'peppol.choose': 'Your provider',
  'peppol.chooseFirst': 'Choose…',
  'peppol.known': 'Providers Flie knows',
  'peppol.others': 'Any other provider',
  'peppol.kind.other': 'Another provider with an interface (API)',
  'peppol.kind.mail': 'By e-mail to the provider',
  'peppol.kind.hand': 'By hand on the provider’s website',
  'peppol.about.other':
    'Describe the interface from your provider’s technical documentation. Whoever manages your software can help.',
  'peppol.about.mail':
    'For a provider that gives you an e-mail address for outgoing invoices in UBL. Flie sends it the file; you check at the provider whether it went out.',
  'peppol.about.hand':
    'Download each file from the invoice, load it on your provider’s website and note in Flie that you did. This works with every provider that accepts a UBL file.',
  'peppol.noMail':
    'This installation cannot send e-mail yet. Whoever manages it has to set that up first.',
  'peppol.noKey':
    'This installation has no encryption key (OFFICIAL_ID_KEY), so Flie stores no provider keys. By e-mail and by hand work without one.',
  'peppol.demo': 'This demonstration connects no real provider.',
  'peppol.can': 'What Flie can do with {label}',
  'peppol.can.send': 'Send invoices and credit notes',
  'peppol.can.ask': 'Ask whether they arrived',
  'peppol.can.receive': 'Read invoices from suppliers',
  'peppol.cannot.ask': 'Not: ask whether they arrived. You look at the provider.',
  'peppol.cannot.receive': 'Not: read invoices from suppliers. You open the file yourself.',
  'peppol.done':
    'Once you record or set aside a received invoice, Flie marks it as read at your provider, where the provider has such a mark. Other software that takes new invoices from the same inbox may then skip it.',
  'peppol.note.own-use':
    'Billit’s documentation allows an API key for connecting your own company only. The number is your company’s party ID at Billit.',
  'peppol.note.partner-key':
    'Besides your own key, this provider asks for a key for the software itself. Ask the provider for one.',
  'peppol.note.peppol-only': 'Sending a finished file needs Scrada’s “Peppol Only” subscription.',
  'peppol.note.unread':
    'Flie could not read this provider’s own documentation; the connection follows a published open-source program that uses it. Try it in the test environment first.',
  'peppol.note.send-only':
    'This provider reports received invoices only to a web address or by e-mail, which Flie does not take in.',
  'peppol.docs': 'Documentation of {label}',
  'peppol.environment': 'Environment',
  'peppol.environment.test': 'Test: nothing reaches your customers',
  'peppol.environment.real': 'Real: invoices reach your customers',
  'peppol.sameAddress':
    'This provider has one address for both: use the keys of a test company or test team for the test environment.',
  'peppol.label': 'Name of the provider',
  'peppol.address': 'E-mail address for outgoing invoices',
  'peppol.field.account': 'Number of your company at the provider',
  'peppol.field.user': 'User name',
  'peppol.field.email': 'E-mail address you sign in with',
  'peppol.field.clientId': 'Company ID (client_id)',
  'peppol.field.apiKey': 'API key',
  'peppol.field.apiSecret': 'API secret',
  'peppol.field.password': 'Password',
  'peppol.field.vendorKey': 'Key of the software (vendor_api_key)',
  'peppol.field.appSecret': 'Secret of the software (application secret)',
  'peppol.field.key': 'Key, token or password',
  'peppol.field.secondKey': 'Second key',
  'peppol.stored': 'Stored. Leave empty to keep it.',
  'peppol.secretHint': 'Flie stores keys encrypted and shows them to nobody, you included.',
  'peppol.error.required': 'Fill in: {field}.',
  'peppol.error.format': 'This is not usable: {field}.',
  'peppol.error.stale': 'Somebody else changed this in the meantime. Reload the page.',
  'peppol.api.address': 'Address and sign-in',
  'peppol.api.send': 'Sending',
  'peppol.api.follow': 'Asking what happened (optional)',
  'peppol.api.receive': 'Receiving (optional)',
  'peppol.api.placeholders':
    'A path starts with / and may hold {account}, {sender}, {receiver}, {number} and {id}; about a document also {reference}. Fields are written like data.id.',
  'peppol.api.baseUrl': 'Address of the interface (https)',
  'peppol.api.auth': 'Sign-in',
  'peppol.api.auth.bearer': 'Token (Authorization: Bearer)',
  'peppol.api.auth.headers': 'Key in a header',
  'peppol.api.auth.basic': 'User name and password (Basic)',
  'peppol.api.auth.oauth': 'OAuth 2 client credentials',
  'peppol.api.headerName': 'Name of the header with the key',
  'peppol.api.secondHeaderName': 'Header of a second key (optional)',
  'peppol.api.tokenUrl': 'Address that gives the token (https)',
  'peppol.api.scope': 'Scope (optional)',
  'peppol.api.headers': 'Other headers, one per line, as Name: value (no keys)',
  'peppol.api.sendPath': 'Path for an invoice (POST)',
  'peppol.api.creditNotePath': 'Path for a credit note, if different',
  'peppol.api.body': 'How the file travels',
  'peppol.api.body.xml': 'As the XML itself',
  'peppol.api.body.json': 'In a JSON field, as text',
  'peppol.api.body.json-base64': 'In a JSON field, in base64',
  'peppol.api.body.multipart': 'As an uploaded file (multipart)',
  'peppol.api.bodyField': 'Field that holds the file',
  'peppol.api.bodyExtra': 'Other fields, one per line, as name = value',
  'peppol.api.referenceField': 'Field of the answer with the document’s number',
  'peppol.api.idempotencyHeader':
    'Header against double sending (only if the provider promises that)',
  'peppol.api.statusPath': 'Path that tells the state (GET)',
  'peppol.api.statusField': 'Field with the state',
  'peppol.api.deliveredWords': 'Values that mean delivered, with commas',
  'peppol.api.refusedWords': 'Values that mean refused, with commas',
  'peppol.api.inboxPath': 'Path of the list of new documents (GET)',
  'peppol.api.inboxList': 'Field with the list, empty when the answer is the list',
  'peppol.api.inboxReference': 'Field with the document’s number',
  'peppol.api.inboxSender': 'Field with the sender (optional)',
  'peppol.api.inboxDate': 'Field with the date (optional)',
  'peppol.api.documentPath': 'Path of one document (GET)',
  'peppol.api.documentIn': 'Where the XML is',
  'peppol.api.documentIn.body': 'The answer itself',
  'peppol.api.documentIn.field': 'In a field, as text',
  'peppol.api.documentIn.base64': 'In a field, in base64',
  'peppol.api.documentIn.link': 'In a field with a link',
  'peppol.api.documentField': 'Field with the XML or the link',
  'peppol.api.donePath': 'Path to mark one as read (optional)',
  'peppol.api.doneMethod': 'Method for that',
  'inbox.testNow': 'This is the test environment of {label}: these are no real invoices.',
  'inbox.unknownDate': 'date unknown',
  'inbox.error.too-large':
    'This invoice is too large for Flie. Download it at your provider and open the file below.',
  'eInvoice.send.through': 'Through {label}.',
  'eInvoice.send.testNow':
    'This is the test environment of {label}: nothing reaches your customer.',
  'eInvoice.send.test': 'Test',
  'eInvoice.send.startTest': 'Send as a test',
  'eInvoice.send.confirmTest': 'Send {number} to the test environment?',
  'eInvoice.send.startHand': 'I loaded it at {label}',
  'eInvoice.send.hand':
    'Download the e-invoice file, load it on the website of {label} and note it here.',
  'eInvoice.send.confirmHand':
    'Note that you loaded {number} at {label}? Flie then offers it no more.',
  'eInvoice.send.yesHand': 'Yes, note it',
  'eInvoice.send.look':
    'Look at your provider whether it went out. Flie does not send it again by itself, because your customer could get it twice.',
  'eInvoice.send.wentOut': 'It went out',
  'eInvoice.send.notOut': 'It did not go out',
  'eInvoice.send.notArrived': 'It did not arrive',
  'eInvoice.send.notArrivedConfirm':
    'Note that this invoice did not arrive? You can then send it again. Look at your provider first: otherwise your customer could get it twice.',
  'eInvoice.send.state.returned': 'Did not go out, as noted by the office.',
  'eInvoice.send.error.look-first': 'Look at your provider first, and note here what happened.',
  'eInvoice.send.error.not-open': 'Somebody already noted what happened. Reload the page.',
  'eInvoice.connect': 'Connect your Peppol provider',
} as const;
