import { inject } from '@angular/core';
import type { CanActivateFn } from '@angular/router';
import { I18n } from './i18n.service';

/**
 * Loads the signed-in pages' messages before the shell opens. Offline, the
 * service worker serves the cached catalogue; if even that fails, navigation
 * still continues and the core messages keep the app usable.
 */
export const pageMessages: CanActivateFn = async () => {
  await inject(I18n).loadPages();
  return true;
};
