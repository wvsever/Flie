import type { Routes } from '@angular/router';
import { pageMessages } from '../i18n/page-messages.guard';
import { customerSignedIn } from '../session/customer-session';

/**
 * The customer area (ADR 0029), loaded only when a customer opens it: its own small shell, never
 * the staff menus. A read-only project link and a subcontractor's read-only snag link need no
 * session, so only the signed-in pages sit behind the customer guard.
 */
export const CUSTOMER_ROUTES: Routes = [
  {
    path: 'link',
    canActivate: [pageMessages],
    loadComponent: () => import('./project-link').then((m) => m.ProjectLinkPage),
  },
  // A subcontractor's read-only snag link (BC19, ADR 0040 amendment): no session either. It sits
  // with the project link so the first download does not grow.
  {
    path: 'snags',
    canActivate: [pageMessages],
    loadComponent: () => import('./snag-link').then((m) => m.SnagLinkPage),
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
