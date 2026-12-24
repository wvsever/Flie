import type { Routes } from '@angular/router';

/** Invoices and credit notes to customers (B3, ADR 0068), loaded together on first use. */
export default [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./invoices').then((m) => m.Invoices),
  },
  {
    path: ':id/premium',
    loadComponent: () => import('./premium-sheet').then((m) => m.PremiumSheetPage),
  },
  {
    path: 'price-revision',
    loadComponent: () => import('./price-revision').then((m) => m.PriceRevisionPage),
  },
  { path: ':id', loadComponent: () => import('./invoice').then((m) => m.InvoicePage) },
] satisfies Routes;
