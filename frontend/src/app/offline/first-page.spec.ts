import { TestBed } from '@angular/core/testing';
import { NavigationError, Router } from '@angular/router';
import { reopenBlankPage } from './first-page';

const dropped = new NavigationError(
  1,
  '/',
  new TypeError('Failed to fetch dynamically imported module: chunk.js'),
);

function reloads(navigated: boolean, errors: readonly NavigationError[]): number {
  TestBed.configureTestingModule({
    providers: [{ provide: Router, useValue: { navigated } }],
  });
  let count = 0;
  for (const error of errors)
    TestBed.runInInjectionContext(() => {
      reopenBlankPage(error, () => (count += 1));
    });
  return count;
}

describe('reopenBlankPage', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it('loads the page once more when the first page cannot open, and not in a loop', () => {
    expect(reloads(false, [dropped, dropped])).toBe(1);
  });

  it('tries again when an earlier reload is long past', () => {
    sessionStorage.setItem('reloaded', String(Date.now() - 60_000));
    expect(reloads(false, [dropped])).toBe(1);
  });

  it('leaves a page that already shows alone', () => {
    expect(reloads(true, [dropped])).toBe(0);
  });
});
