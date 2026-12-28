import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { reopenBlankPage } from '../offline/first-page';
import { I18n } from './i18n.service';

/**
 * Loads the signed-in pages' messages before the shell opens. Offline, the
 * service worker serves the cached catalogue. A browser sometimes drops the file
 * and then keeps refusing it in the same page, so the app loads once more; if
 * that fails too, navigation continues and the core messages keep it usable.
 */
export const pageMessages: CanActivateFn = async () => {
  const router = inject(Router);
  if (!(await inject(I18n).loadPages())) reopenBlankPage(router);
  return true;
};
