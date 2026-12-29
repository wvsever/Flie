import type { Routes } from '@angular/router';

/**
 * The payroll export and agency invoices (BC15, ADR 0038), loaded together. A default export, so
 * the route in the first download needs no `.then`: it stays as small as the single page it was.
 */
export default [
  { path: '', pathMatch: 'full', loadComponent: () => import('./payroll').then((m) => m.Payroll) },
  {
    path: 'agency-invoices',
    loadComponent: () => import('./agency-invoices').then((m) => m.AgencyInvoices),
  },
  // Each worker's wage category, from a date (BC35, ADR 0077).
  {
    path: 'wage-categories',
    loadComponent: () => import('./wage-categories').then((m) => m.WageCategories),
  },
  // Each worker's daily travel (BC35, ADR 0077 amendment).
  {
    path: 'travel-days',
    loadComponent: () => import('./travel-days').then((m) => m.TravelDays),
  },
  // Hours with a sector supplement and own tools, as company choices (BC35, ADR 0118).
  {
    path: 'supplement-hours',
    loadComponent: () => import('./supplement-hours').then((m) => m.SupplementHoursPage),
  },
  {
    path: 'own-tools',
    loadComponent: () => import('./own-tools').then((m) => m.OwnToolsPage),
  },
  // The month's hours lost to weather stops (BC6, ADR 0091).
  {
    path: 'weather-stops',
    loadComponent: () => import('./weather-month').then((m) => m.WeatherMonth),
  },
  // The days that give a meal voucher, per quarter (BC35, ADR 0118 amendment).
  {
    path: 'meal-days',
    loadComponent: () => import('./meal-days').then((m) => m.MealDays),
  },
  // Days on which a worker could not go home (BC35, ADR 0214).
  {
    path: 'away-from-home',
    loadComponent: () => import('./away-stays').then((m) => m.AwayStays),
  },
  // Who worked as a team on site, confirmed by the office (BC51, ADR 0125).
  {
    path: 'team-work',
    loadComponent: () => import('./team-work').then((m) => m.TeamWork),
  },
] satisfies Routes;
