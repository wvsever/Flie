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
  'app.updateReady': 'A new version of Flie is ready.',
  'app.reload': 'Reload',
  'nav.today': 'Today',
  'nav.people': 'People',
  'nav.settings': 'Settings',
  'nav.more': 'More',
  'nav.official': 'Official attendance',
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
  'error.rate-limited': 'Too many requests in a short time. Wait a minute and try again.',
  'error.offline': 'You are offline. Check your connection and try again.',
  'error.conflict':
    'Someone else changed this in the meantime. The latest version is shown; please try again.',
  'error.forbidden': 'You do not have permission to do this.',
  'error.demo-disabled': 'This is turned off in the public demo.',
  'demo.label': 'Public demo',
  'demo.banner':
    'Public demo with invented data. Anyone can see and change it, and it is reset every night. Do not enter real information.',
  'error.generic': 'Something went wrong. Please try again.',
  'signIn.title': 'Sign in',
  'signIn.intro': 'Sign in to record your work and see your day.',
  'signIn.button': 'Sign in',
  'signIn.with': 'Sign in with {name}',
  'signIn.notConfigured':
    'Sign-in is not set up for this installation yet. Ask your administrator.',
  'signIn.devTitle': 'Local demo accounts',
  'signIn.devHint': 'Only on this computer. Choose a synthetic account to explore Flie.',
  'signIn.continueAs': 'Continue as {name}',
  'signIn.showEveryone': 'Show all {n} people',
  'signIn.demoTitle': 'Try Flie',
  'signIn.roleHint.employee': 'Clock in, log work and add photos.',
  'signIn.roleHint.supervisor': 'Plan crews and approve hours.',
  'signIn.roleHint.admin': 'Manage people, sites and settings.',
  'signIn.demoHint': 'Demo people. A real company signs in through its own identity provider.',
  'signIn.error.forbidden':
    'This account has no access to {company}. Ask your administrator for an invitation.',
  'signIn.error.sign-in-expired': 'The sign-in took too long. Please start again.',
  'signIn.error.unauthenticated': 'Sign-in could not be verified. Please start again.',
  'signIn.error.invitation-unusable': 'This invitation can no longer be used. Ask for a new one.',
  'signIn.error.not-configured': 'Sign-in is not set up for this installation yet.',
  'signIn.signedOut': 'You have signed out.',
  'signIn.signedOutNotEnded':
    'You are signed out on this device, but Flie could not confirm it with the server. On a shared device, sign in and out again later.',
  'invite.title': 'You are invited',
  'invite.body': '{company} invited {name} to join as {role}.',
  'invite.accept': 'Accept and sign in',
  'invite.acceptWith': 'Accept and sign in with {name}',
  'invite.invalid': 'This invitation link is not valid. Check that you opened the complete link.',
  'invite.unusable': 'This invitation is {status}. Ask your administrator for a new one.',
  'health.title': 'Connection',
  'health.checking': 'Checking the Flie service',
  'health.available': 'Flie service available',
  'health.unavailable': 'Flie service unavailable. Check your connection and try again.',
  'health.recheck': 'Check again',
  'account.signOut': 'Sign out',
  'account.signOutOffline': 'Signing out needs a connection. Try again when you are online.',
  'error.persona-changed':
    'Another tab now acts as someone else. This page has been updated; check who you are acting as and try again.',
  'demo.sharedBanner':
    'Shared demo with invented data. Every reviewer sees the same company and can change it; it is reset every night. Do not enter real information.',
  'demo.actingAs': 'Acting as {name}, {role}',
  'demo.switch': 'Switch person',
  'signIn.reviewerTitle': 'Try the Flie demo',
  'signIn.reviewerHint':
    'Sign in with your Google or Microsoft account, then choose an invented person to act as. Your account only opens the demo: other reviewers never see who you are.',
  'signIn.devReviewer': 'Continue as a local reviewer',
  'signIn.devReviewerHint':
    'Only on this computer: try the demo reviewer flow without an identity provider.',
  'signIn.error.session-ended':
    'Your demo session has ended, for example after the nightly reset. Please sign in again.',
  'persona.current': 'Current',
  'account.signedInAs': 'Signed in as {name}',
  'account.unsentWarning':
    '{count} action(s) have not been sent yet. They stay on this device and are sent after you sign in again with this account. Sign out anyway?',
  'nav.timesheets': 'Hours',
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
  'error.invalid': 'Please check the highlighted value.',
  'nav.plan': 'Plan',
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
