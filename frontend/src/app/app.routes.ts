import type { Routes } from '@angular/router';
import { pageMessages } from './i18n/page-messages.guard';
import { adminOnly, demoReviewer, signedIn, signedOut, supervisorOrAdmin } from './session/guards';

export const routes: Routes = [
  {
    path: 'sign-in',
    canActivate: [signedOut],
    loadComponent: () => import('./pages/sign-in').then((m) => m.SignIn),
  },
  {
    path: 'persona',
    canActivate: [demoReviewer, pageMessages],
    loadComponent: () => import('./pages/persona').then((m) => m.PersonaPicker),
  },
  { path: 'invite', loadComponent: () => import('./pages/invite').then((m) => m.Invite) },
  {
    path: 'customer-invite',
    canActivate: [pageMessages],
    loadComponent: () => import('./pages/customer-invite').then((m) => m.CustomerInvite),
  },
  // Customers have their own small area and shell, never the staff menus (ADR 0029).
  {
    path: 'customer',
    loadChildren: () => import('./customer/customer.routes').then((m) => m.CUSTOMER_ROUTES),
  },
  {
    path: '',
    canActivate: [signedIn, pageMessages],
    loadComponent: () => import('./shell/shell').then((m) => m.Shell),
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./pages/today').then((m) => m.Today),
      },
      {
        path: 'plan',
        canActivate: [adminOnly],
        loadChildren: () => import('./pages/plan.routes').then((m) => m.PLAN_ROUTES),
      },
      {
        path: 'timesheets',
        canActivate: [supervisorOrAdmin],
        loadComponent: () => import('./pages/timesheets').then((m) => m.Timesheets),
      },
      {
        path: 'payroll',
        canActivate: [adminOnly],
        loadComponent: () => import('./pages/payroll').then((m) => m.Payroll),
      },
      {
        path: 'sites',
        canActivate: [supervisorOrAdmin],
        loadComponent: () => import('./pages/sites').then((m) => m.Sites),
      },
      {
        path: 'sites/:id',
        canActivate: [supervisorOrAdmin],
        loadComponent: () => import('./pages/site-detail').then((m) => m.SiteDetail),
      },
      {
        path: 'obligations',
        canActivate: [supervisorOrAdmin],
        loadComponent: () => import('./pages/obligations').then((m) => m.Obligations),
      },
      {
        path: 'official-attendance',
        canActivate: [adminOnly],
        loadComponent: () =>
          import('./pages/official-attendance').then((m) => m.OfficialAttendance),
      },
      {
        path: 'vehicles',
        canActivate: [adminOnly],
        loadComponent: () => import('./pages/vehicles').then((m) => m.Vehicles),
      },
      {
        path: 'trips',
        loadComponent: () => import('./pages/trips').then((m) => m.Trips),
      },
      {
        path: 'official-identifiers',
        canActivate: [adminOnly],
        loadComponent: () =>
          import('./pages/official-identifiers').then((m) => m.OfficialIdentifiers),
      },
      {
        path: 'workers',
        canActivate: [adminOnly],
        loadComponent: () => import('./pages/workers').then((m) => m.Workers),
      },
      {
        path: 'people',
        canActivate: [adminOnly],
        loadComponent: () => import('./pages/people').then((m) => m.People),
      },
      {
        path: 'dossier',
        canActivate: [adminOnly],
        loadComponent: () => import('./pages/dossier').then((m) => m.Dossier),
      },
      {
        path: 'customers',
        canActivate: [adminOnly],
        loadComponent: () => import('./pages/customers').then((m) => m.Customers),
      },
      {
        path: 'settings',
        canActivate: [adminOnly],
        loadComponent: () => import('./pages/settings').then((m) => m.Settings),
      },
      // Expense receipts by photo (BC14, ADR 0036): from Today's card and the overview.
      {
        path: 'expense-receipts',
        loadComponent: () => import('./pages/expense-receipts'),
      },
      { path: '**', loadComponent: () => import('./pages/not-found').then((m) => m.NotFound) },
    ],
  },
];
