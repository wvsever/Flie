import type { Routes } from '@angular/router';

/**
 * Pages every signed-in member may open from Today, loaded together on first use so their routes
 * stay out of the first download. The server decides what each member sees there.
 */
export const MEMBER_ROUTES: Routes = [
  { path: 'trips', loadComponent: () => import('./trips').then((m) => m.Trips) },
  // Ground works and utility plans of one work order (BC27, ADR 0066): from the worker's
  // ground-works order on Today and from the site page's work orders.
  {
    path: 'work-orders/:id/ground-works',
    loadComponent: () => import('./ground-works'),
  },
  // The asbestos check of one work order (BC48, ADR 0096), from the same two places.
  { path: 'work-orders/:id/asbestos', loadComponent: () => import('./asbestos-check') },
  // The appliance or complaint a work order was made for (BC57, BC64, ADR 0176): from Today.
  { path: 'work-orders/:id/job', loadComponent: () => import('./service-job') },
  // Expense receipts by photo (BC14, ADR 0037): from Today's card and the overview.
  { path: 'expense-receipts', loadComponent: () => import('./expense-receipts') },
  // Recording a delivery (BC13, ADR 0086): from Today's card and the purchases page.
  { path: 'deliveries', loadComponent: () => import('./deliveries') },
  // The worker's own statement of hours (BC125, ADR 0244): from Today, as a company choice.
  {
    path: 'my-hours',
    data: { own: true },
    loadComponent: () => import('./hours-statement').then((m) => m.HoursStatementPage),
  },
];
