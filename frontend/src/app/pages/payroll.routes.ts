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
] satisfies Routes;
