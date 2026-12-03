import { browserTranslator, canSuggest, suggestTranslation } from './browser-translator';

// ADR 0034 amendment: a fake of the browser's on-device Translator API.
function fake(availability: string, translate: (input: string) => Promise<string>) {
  let destroyed = 0;
  const api = {
    availability: () => Promise.resolve(availability),
    create: () => Promise.resolve({ translate, destroy: () => (destroyed += 1) }),
  };
  return { scope: { Translator: api }, destroyed: () => destroyed };
}

describe("the browser's translator", () => {
  it('is absent where the browser has none', async () => {
    expect(browserTranslator({})).toBeNull();
    expect(browserTranslator({ Translator: { availability: 1 } })).toBeNull();
    expect(await canSuggest(null, 'nl', 'fr')).toBe(false);
    expect(await suggestTranslation(null, 'Helm op.', 'nl', 'fr')).toBeNull();
  });

  it('offers a pair the browser can translate, now or after a download, never the same language', async () => {
    const ready = browserTranslator(fake('downloadable', (t) => Promise.resolve(t)).scope);
    expect(await canSuggest(ready, 'nl', 'fr')).toBe(true);
    expect(await canSuggest(ready, 'nl', 'nl')).toBe(false);
    const none = browserTranslator(fake('unavailable', (t) => Promise.resolve(t)).scope);
    expect(await canSuggest(none, 'nl', 'fr')).toBe(false);
  });

  it('returns the suggestion, or null when the browser fails or answers nothing, and always frees it', async () => {
    const ok = fake('available', (t) => Promise.resolve(` [fr] ${t} `));
    expect(await suggestTranslation(browserTranslator(ok.scope), 'Helm op.', 'nl', 'fr')).toBe(
      '[fr] Helm op.',
    );
    expect(ok.destroyed()).toBe(1);
    const failing = fake('available', () => Promise.reject(new Error('model missing')));
    expect(
      await suggestTranslation(browserTranslator(failing.scope), 'Helm op.', 'nl', 'fr'),
    ).toBeNull();
    expect(failing.destroyed()).toBe(1);
    const empty = fake('available', () => Promise.resolve('  '));
    expect(await suggestTranslation(browserTranslator(empty.scope), 'Helm op.', 'nl', 'fr')).toBe(
      null,
    );
    expect(await suggestTranslation(browserTranslator(empty.scope), '  ', 'nl', 'fr')).toBeNull();
  });
});
