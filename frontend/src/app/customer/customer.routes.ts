import type { Routes } from '@angular/router';
import { pageMessages } from '../i18n/page-messages.guard';
import { customerSignedIn } from '../session/customer-session';

/**
 * The customer area (ADR 0028), loaded only when a customer opens it: its own small shell, never
 * the staff menus.
 */
export const CUSTOMER_ROUTES: Routes = [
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
