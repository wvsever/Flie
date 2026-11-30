import type { pagesEn } from './messages.pages.en';

/**
 * User-interface text in English, Dutch and French. Every language must
 * define every key: a missing translation is a compile error. This file holds
 * the core messages; the signed-in pages' messages are in messages.pages.*.ts. Dutch and
 * French were drafted by the project and need review by native speakers
 * before a release (see docs/features.md, U1).
 */
const en = {
  'app.name': 'Flie',
  'app.skip': 'Skip to content',
  'app.devBuild': 'Development build with synthetic data only.',
  'nav.today': 'Today',
  'nav.people': 'People',
  'nav.settings': 'Settings',
  'nav.main': 'Main',
  'nav.account': 'Account menu',
  'language.label': 'Language',
  'role.employee': 'Worker',
  'role.supervisor': 'Supervisor',
  'role.admin': 'Administrator',
  'status.active': 'Active',
  'status.deactivated': 'Deactivated',
  'invitation.pending': 'Waiting',
  'invitation.accepted': 'Accepted',
  'invitation.revoked': 'Revoked',
  'invitation.expired': 'Expired',
  'common.cancel': 'Cancel',
  'common.save': 'Save',
  'common.saving': 'Saving…',
  'common.retry': 'Try again',
  'common.loading': 'Loading…',
  'common.copy': 'Copy link',
  'common.copied': 'Copied',
  'error.offline': 'You are offline. Check your connection and try again.',
  'error.conflict':
    'Someone else changed this in the meantime. The latest version is shown; please try again.',
  'error.forbidden': 'You do not have permission to do this.',
  'error.generic': 'Something went wrong. Please try again.',
  'error.last-admin': 'The company needs at least one active administrator.',
  'error.self-deactivation': 'You cannot deactivate your own account.',
  'error.self-demotion':
    'You cannot remove your own administrator role. Ask another administrator.',
  'signIn.title': 'Sign in',
  'signIn.intro': 'Sign in to record your work and see your day.',
  'signIn.button': 'Sign in',
  'signIn.notConfigured':
    'Sign-in is not set up for this installation yet. Ask your administrator.',
  'signIn.devTitle': 'Local demo accounts',
  'signIn.devHint': 'Only on this computer. Choose a synthetic account to explore Flie.',
  'signIn.continueAs': 'Continue as {name}',
  'signIn.error.forbidden':
    'This account has no access to {company}. Ask your administrator for an invitation.',
  'signIn.error.sign-in-expired': 'The sign-in took too long. Please start again.',
  'signIn.error.unauthenticated': 'Sign-in could not be verified. Please start again.',
  'signIn.error.invitation-unusable': 'This invitation can no longer be used. Ask for a new one.',
  'signIn.error.not-configured': 'Sign-in is not set up for this installation yet.',
  'signIn.signedOut': 'You have signed out.',
  'invite.title': 'You are invited',
  'invite.body': '{company} invited {name} to join as {role}.',
  'invite.accept': 'Accept and sign in',
  'invite.invalid': 'This invitation link is not valid. Check that you opened the complete link.',
  'invite.unusable': 'This invitation is {status}. Ask your administrator for a new one.',
  'health.title': 'Connection',
  'health.checking': 'Checking the Flie service',
  'health.available': 'Flie service available',
  'health.unavailable': 'Flie service unavailable. Check your connection and try again.',
  'health.recheck': 'Check again',
  'account.signOut': 'Sign out',
  'account.signedInAs': 'Signed in as {name}',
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
  'account.unsentWarning':
    '{count} action(s) have not been sent yet. They stay on this device and are sent after you sign in again with this account. Sign out anyway?',
  'nav.timesheets': 'Hours',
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
  'notFound.title': 'Page not found',
  'notFound.back': 'Go to Today',
  'nav.sites': 'Sites',
  'nav.workers': 'Workers',
  'siteRole.crew': 'Crew',
  'siteRole.supervisor': 'Supervisor',
  'state.active': 'Active',
  'state.archived': 'Archived',
  'common.add': 'Add',
  'common.archive': 'Archive',
  'common.restore': 'Restore',
  'common.end': 'End',
  'common.none': 'None',
  'common.from': 'From {date}',
  'common.fromTo': '{from} to {to}',
  'common.date': 'Date',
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
  'error.invalid': 'Please check the highlighted value.',
  'error.self-acceptance': 'You cannot accept or send back your own work.',
  'error.not-editable': 'Work has started, so this can no longer be changed.',
  'error.not-assigned-to-site': 'This worker is not assigned to the site on the planned date.',
  'error.not-in-progress': 'Photos can be added only while the work is in progress.',
  'error.too-many-photos': 'This work order already has the maximum number of photos.',
  'nav.plan': 'Plan',
  'error.overlapping-shift': 'This overlaps another shift or absence for this worker.',
  'error.worker-absent': 'The worker is absent at that time.',
} as const;

export type CoreKey = keyof typeof en;
export type PageKey = keyof typeof pagesEn;
export type MessageKey = CoreKey | PageKey;
export type CoreMessages = Readonly<Record<CoreKey, string>>;
export type PageMessages = Readonly<Record<PageKey, string>>;
export type Messages = CoreMessages & PageMessages;

export const LANGUAGES = ['en', 'nl', 'fr'] as const;
export type Language = (typeof LANGUAGES)[number];
export const LANGUAGE_NAMES: Readonly<Record<Language, string>> = {
  en: 'English',
  nl: 'Nederlands',
  fr: 'Français',
};
/** The English messages of the shell, sign-in, errors and shared labels. */
export const ENGLISH: CoreMessages = en;

/**
 * Core messages: English ships with the app; other languages load when chosen,
 * keeping the first download small.
 */
export function loadCatalogue(language: Language): Promise<CoreMessages> {
  switch (language) {
    case 'en':
      return Promise.resolve(en);
    case 'nl':
      return import('./messages.nl').then((module) => module.nl);
    case 'fr':
      return import('./messages.fr').then((module) => module.fr);
  }
}

/** Messages of the signed-in pages, loaded before the first page opens. */
export function loadPages(language: Language): Promise<PageMessages> {
  switch (language) {
    case 'en':
      return import('./messages.pages.en').then((module) => module.pagesEn);
    case 'nl':
      return import('./messages.pages.nl').then((module) => module.pagesNl);
    case 'fr':
      return import('./messages.pages.fr').then((module) => module.pagesFr);
  }
}

let preloadedEnglishPages: PageMessages | undefined;

/**
 * Makes the English page messages available synchronously. Unit tests call
 * this once, because they render pages without the route that loads them.
 */
export function preloadEnglishPages(messages: PageMessages): void {
  preloadedEnglishPages = messages;
}

export function preloadedPages(): Partial<Record<Language, PageMessages>> {
  return preloadedEnglishPages === undefined ? {} : { en: preloadedEnglishPages };
}
