import type { Routes } from '@angular/router';
import { pageMessages } from '../i18n/page-messages.guard';
import { customerSignedIn } from '../session/customer-session';

/**
 * The customer area (ADR 0029), loaded only when a customer opens it: its own small shell, never
 * the staff menus. A read-only project link needs no session, so only the signed-in pages sit
 * behind the customer guard.
 */
export const CUSTOMER_ROUTES: Routes = [
  {
    path: 'link',
    canActivate: [pageMessages],
    loadComponent: () => import('./project-link').then((m) => m.ProjectLinkPage),
  },
  {
    path: '',
    canActivate: [customerSignedIn, pageMessages],
    loadComponent: () => import('./customer-shell').then((m) => m.CustomerShell),
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./customer-home').then((m) => m.CustomerHome),
      },
      { path: '**', redirectTo: '' },
    ],
  },
];
