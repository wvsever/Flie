import type { Routes } from '@angular/router';

/** The plan and its days off (BC12), loaded together so the first download stays small. */
export const PLAN_ROUTES: Routes = [
  { path: '', pathMatch: 'full', loadComponent: () => import('./plan').then((m) => m.PlanPage) },
  { path: 'calendar', loadComponent: () => import('./calendar').then((m) => m.CalendarPage) },
  // The catch-up rest owed for Sunday and public-holiday work (BC22, ADR 0044 amendment).
  {
    path: 'catch-up-rest',
    loadComponent: () => import('./catch-up-rest').then((m) => m.CatchUpRestPage),
  },
  // Weekend and public-holiday work and its letter to the social inspector (BC22, ADR 0044
  // amendment of 23 December 2026).
  {
    path: 'weekend-work',
    loadComponent: () => import('./weekend-work').then((m) => m.WeekendWorkPage),
  },
  // Notice days, limits and the monthly message for economic unemployment in PC 124 (BC42 Part A,
  // ADR 0064): worked out in the browser, nothing stored.
  {
    path: 'economic-unemployment',
    loadComponent: () => import('./economic-unemployment').then((m) => m.EconomicUnemploymentPage),
  },
  // The last day to send a sick worker's certificate (BC50, ADR 0123): nothing stored.
  {
    path: 'sick-pay-refund',
    loadComponent: () => import('./sick-pay-refund').then((m) => m.SickPayRefund),
  },
  // The office's registers about workers, each a company choice (ADRs 0141 to 0144).
  {
    path: 'sick-pay-list',
    loadComponent: () => import('./sick-pay-list').then((m) => m.SickPayList),
  },
  {
    path: 'leave-balances',
    loadComponent: () => import('./leave-balances').then((m) => m.LeaveBalances),
  },
  // Who has too few paid days for the building holiday (BC109, ADR 0239): nothing stored.
  {
    path: 'closure-days',
    loadComponent: () => import('./closure-days').then((m) => m.ClosureDaysPage),
  },
  {
    path: 'trainings',
    loadComponent: () => import('./trainings').then((m) => m.TrainingsPage),
  },
  {
    path: 'apprentices',
    loadComponent: () => import('./apprentices').then((m) => m.ApprenticesPage),
  },
  {
    path: 'flexi-jobs',
    loadComponent: () => import('./flexi-jobs').then((m) => m.FlexiJobsPage),
  },
  {
    path: 'student-contracts',
    loadComponent: () => import('./student-contracts').then((m) => m.StudentContractsPage),
  },
  // Kinds of contract and years of service, each a company choice (ADRs 0240 and 0241).
  {
    path: 'temporary-contracts',
    loadComponent: () => import('./temporary-contracts').then((m) => m.TemporaryContractsPage),
  },
  {
    path: 'long-service',
    loadComponent: () => import('./long-service').then((m) => m.LongServicePage),
  },
  {
    path: 'worker-requests',
    loadComponent: () => import('./worker-requests').then((m) => m.WorkerRequestsPage),
  },
];
