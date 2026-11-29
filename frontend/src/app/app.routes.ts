import type { Routes } from '@angular/router';
import { adminOnly, signedIn, signedOut } from './session/guards';

export const routes: Routes = [
  {
    path: 'sign-in',
    canActivate: [signedOut],
    loadComponent: () => import('./pages/sign-in').then((m) => m.SignIn),
  },
  { path: 'invite', loadComponent: () => import('./pages/invite').then((m) => m.Invite) },
  {
    path: '',
    canActivate: [signedIn],
    loadComponent: () => import('./shell/shell').then((m) => m.Shell),
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./pages/today').then((m) => m.Today),
      },
      {
        path: 'people',
        canActivate: [adminOnly],
        loadComponent: () => import('./pages/people').then((m) => m.People),
      },
      {
        path: 'settings',
        canActivate: [adminOnly],
        loadComponent: () => import('./pages/settings').then((m) => m.Settings),
      },
      { path: '**', loadComponent: () => import('./pages/not-found').then((m) => m.NotFound) },
    ],
  },
];
