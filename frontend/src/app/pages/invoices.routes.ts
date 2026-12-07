import type { Routes } from '@angular/router';

/** Invoices and credit notes to customers (B3, ADR 0059), loaded together on first use. */
export default [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./invoices').then((m) => m.Invoices),
  },
  { path: ':id', loadComponent: () => import('./invoice').then((m) => m.InvoicePage) },
] satisfies Routes;
