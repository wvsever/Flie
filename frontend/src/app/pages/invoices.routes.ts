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
  // Every issued document of a year, in the order of its numbers (BC10, ADR 0068).
  { path: 'register', loadComponent: () => import('./invoice-register') },
  // Finished work and deliveries without an invoice (BC96, ADR 0227).
  { path: 'uninvoiced', loadComponent: () => import('./uninvoiced-work') },
  {
    path: 'price-revision',
    loadComponent: () => import('./price-revision').then((m) => m.PriceRevisionPage),
  },
  // What customers paid, and claims in a bankruptcy: company choices (BC66, BC77; ADRs 0133, 0136).
  {
    path: 'payments',
    loadComponent: () => import('./customer-payments').then((m) => m.CustomerPaymentsPage),
  },
  // Which invoice each payment in a bank's file is for (BC66, ADR 0178).
  {
    path: 'bank-file',
    loadComponent: () => import('./bank-file').then((m) => m.BankFilePage),
  },
  {
    path: 'bankruptcies',
    loadComponent: () => import('./bankruptcies').then((m) => m.Bankruptcies),
  },
  { path: ':id', loadComponent: () => import('./invoice').then((m) => m.InvoicePage) },
] satisfies Routes;
