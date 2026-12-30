import type { Routes } from '@angular/router';

/**
 * Pages only supervisors and administrators open, loaded together on first use so their routes
 * stay out of the first download. The parent route in app.routes.ts checks the role for each of
 * them, as it does for the administrator pages (admin.routes.ts).
 */
export const SUPERVISOR_ROUTES: Routes = [
  { path: 'timesheets', loadComponent: () => import('./timesheets').then((m) => m.Timesheets) },
  { path: 'sites', loadComponent: () => import('./sites').then((m) => m.Sites) },
  { path: 'sites/:id', loadComponent: () => import('./site-detail').then((m) => m.SiteDetail) },
  // What is still to be fixed on all sites (BC19, ADR 0040), linked from Sites.
  { path: 'open-snags', loadComponent: () => import('./open-snags') },
  // The site diary (BC7, ADR 0051), opened from the site page.
  {
    path: 'sites/:id/diary',
    loadComponent: () => import('./site-diary').then((m) => m.SiteDiary),
  },
  // The same over several days, on one paper.
  { path: 'sites/:id/diary-period', loadComponent: () => import('./site-diary-period') },
  // Weather stops of a site's day (BC6, ADR 0091), opened from the site page.
  {
    path: 'sites/:id/weather-stop',
    loadComponent: () => import('./site-weather-stop').then((m) => m.SiteWeatherStop),
  },
  // Fire permission in a customer's business (BC61, ADR 0121), opened from the site's work orders.
  {
    path: 'work-orders/:id/fire-permission',
    loadComponent: () => import('./fire-permission'),
  },
  // The street and the neighbours before and after the work, a company choice (BC54, ADR 0127).
  { path: 'sites/:id/condition', loadComponent: () => import('./site-condition') },
  // Who provides toilets, washing place, canteen and first aid (BC80, ADR 0149).
  { path: 'sites/:id/facilities', loadComponent: () => import('./site-facilities') },
  // The tools the office recorded at the site (BC72, ADR 0138).
  { path: 'sites/:id/tools', loadComponent: () => import('./site-tools') },
  // What still shows nothing for the energy performance declaration (BC62, ADR 0117).
  { path: 'sites/:id/energy', loadComponent: () => import('./site-energy') },
  // Pollution, signs and pumping on a site, company choices (BC84, BC87, BC88; ADRs 0150 to 0152).
  { path: 'sites/:id/pollution', loadComponent: () => import('./site-pollution') },
  { path: 'sites/:id/signs', loadComponent: () => import('./site-signs') },
  // Letters to the neighbours and signs for parking places, company choices (BC103, BC123).
  { path: 'sites/:id/street', loadComponent: () => import('./site-street') },
  // The temporary electricity connection, a company choice (BC112, ADR 0247).
  { path: 'sites/:id/power', loadComponent: () => import('./site-power') },
  { path: 'sites/:id/pumping', loadComponent: () => import('./site-pumping') },
  // Risky work on an order and the scaffold inspections of a site (BC102, ADR 0237).
  { path: 'work-orders/:id/risks', loadComponent: () => import('./work-order-risks') },
  { path: 'sites/:id/scaffold-inspections', loadComponent: () => import('./site-scaffolds') },
  // What may cost time or money on public works, a company choice (BC43, ADR 0097).
  { path: 'sites/:id/public-events', loadComponent: () => import('./site-public-events') },
  // An accident, damage or theft entered from the site, company choices (BC37, BC73, ADR 0200).
  { path: 'sites/:id/report', loadComponent: () => import('./site-report') },
  { path: 'sites/:id/supplement-hours', loadComponent: () => import('./site-supplement-hours') },
  { path: 'sites/:id/travel-days', loadComponent: () => import('./site-travel-days') },
  // When tachographs and drivers' cards are downloaded (BC119, ADR 0248).
  { path: 'tachographs', loadComponent: () => import('./tachographs') },
  // Purchase requests, orders and deliveries (BC13, ADR 0086), linked from the overview.
  { path: 'purchases', loadComponent: () => import('./purchases') },
  // Subcontractors and suppliers who do not deliver (BC86, ADR 0146), linked from the site page.
  { path: 'shortcomings', loadComponent: () => import('./shortcomings') },
  // A job that stops before it is done (BC93, ADR 0147), linked from the project and the site.
  { path: 'projects/:id/stop', loadComponent: () => import('./project-stop') },
  // Economic unemployment per worker (BC42 Part B, ADR 0064), linked from Hours and the Plan page.
  {
    path: 'economic-unemployment',
    loadComponent: () =>
      import('./economic-unemployment-days').then((m) => m.EconomicUnemploymentDays),
  },
  {
    path: 'obligations',
    loadComponent: () => import('./obligations').then((m) => m.Obligations),
  },
];
