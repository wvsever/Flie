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
  // Letters by which a creditor claims a worker's wage (BC82, ADR 0250).
  {
    path: 'wage-claims',
    loadComponent: () => import('./wage-claims').then((m) => m.WageClaims),
  },
  // Who worked as a team on site, confirmed by the office (BC51, ADR 0125).
  {
    path: 'team-work',
    loadComponent: () => import('./team-work').then((m) => m.TeamWork),
  },
  // Hours per day and the balance, one page per worker, as a company choice (BC125, ADR 0244).
  {
    path: 'hours-statement',
    loadComponent: () => import('./hours-statement').then((m) => m.HoursStatementPage),
  },
  // May something come off a wage, and on what paper (BC99, ADR 0242).
  {
    path: 'wage-deduction',
    loadComponent: () => import('./wage-deduction').then((m) => m.WageDeduction),
  },
  // A breakdown or a strike elsewhere: pay for the day and notices (BC113, ADR 0243).
  {
    path: 'no-work',
    loadComponent: () => import('./no-work').then((m) => m.NoWork),
  },
] satisfies Routes;
