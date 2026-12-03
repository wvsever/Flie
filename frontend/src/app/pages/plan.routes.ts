import type { Routes } from '@angular/router';

/** The plan and its days off (BC12), loaded together so the first download stays small. */
export const PLAN_ROUTES: Routes = [
  { path: '', pathMatch: 'full', loadComponent: () => import('./plan').then((m) => m.PlanPage) },
  { path: 'calendar', loadComponent: () => import('./calendar').then((m) => m.CalendarPage) },
];
