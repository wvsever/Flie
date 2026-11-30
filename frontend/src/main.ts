import { isDevMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';
import { registerServiceWorker } from './app/offline/service-worker';

bootstrapApplication(App, appConfig)
  .then(() => {
    // Offline support: registered by the browser once the page has loaded (ADR 0007).
    if (!isDevMode()) registerServiceWorker();
  })
  .catch((error: unknown) => {
    console.error(error);
  });
