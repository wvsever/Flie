import { reopenBlankPage } from './first-page';

function reloads(navigated: boolean, times = 1): number {
  let count = 0;
  for (let i = 0; i < times; i += 1) reopenBlankPage({ navigated }, () => (count += 1));
  return count;
}

describe('reopenBlankPage', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it('loads the page once more when the first page cannot open, and not in a loop', () => {
    expect(reloads(false, 2)).toBe(1);
  });

  it('tries again when an earlier reload is long past', () => {
    sessionStorage.setItem('reloaded', String(Date.now() - 60_000));
    expect(reloads(false)).toBe(1);
  });

  it('leaves a page that already shows alone', () => {
    expect(reloads(true)).toBe(0);
  });
});
