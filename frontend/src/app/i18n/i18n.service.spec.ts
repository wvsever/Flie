import { TestBed } from '@angular/core/testing';
import { I18n } from './i18n.service';
import { ENGLISH, LANGUAGES, loadCatalogue } from './messages';

describe('I18n', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('defines every message in every language, with the same placeholders', async () => {
    const keys = Object.keys(ENGLISH).sort();
    for (const language of LANGUAGES) {
      const catalogue = await loadCatalogue(language);
      expect(Object.keys(catalogue).sort()).toEqual(keys);
      for (const key of keys) {
        const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
        const english = ENGLISH[key as keyof typeof ENGLISH];
        const translated = catalogue[key as keyof typeof ENGLISH];
        expect(placeholders(translated), `${language}:${key}`).toEqual(placeholders(english));
        expect(translated.trim(), `${language}:${key}`).not.toBe('');
      }
    }
  });

  it('interpolates parameters and leaves unknown placeholders visible', () => {
    const i18n = TestBed.inject(I18n);
    expect(i18n.t('today.greeting', { name: 'Robin' })).toBe('Hello, Robin');
    expect(i18n.t('today.greeting')).toBe('Hello, {name}');
  });

  it('follows the company default until the member chooses, then remembers the choice', async () => {
    const i18n = TestBed.inject(I18n);
    i18n.setCompanyDefault('nl');
    TestBed.tick();
    await i18n.ready();
    expect(i18n.t('nav.today')).toBe('Vandaag');
    i18n.choose('fr');
    TestBed.tick();
    await i18n.ready();
    expect(i18n.t('nav.today')).toBe("Aujourd'hui");
    i18n.setCompanyDefault('en');
    expect(i18n.language()).toBe('fr');
    expect(localStorage.getItem('flie.language')).toBe('fr');
  });

  it('ignores an unsupported company language', () => {
    const i18n = TestBed.inject(I18n);
    i18n.setCompanyDefault('de');
    expect(i18n.language()).toBe('en');
  });

  it('shows English until a chosen catalogue has loaded', () => {
    const i18n = TestBed.inject(I18n);
    i18n.choose('nl');
    expect(i18n.t('nav.today')).toBe('Today');
  });

  it('formats dates in the company time zone with Belgian conventions', () => {
    const i18n = TestBed.inject(I18n);
    i18n.choose('nl');
    // 23:30 UTC on 31 March is already 1 April in Brussels (UTC+2).
    expect(i18n.formatDate('2027-03-31T23:30:00Z', 'Europe/Brussels')).toBe(
      'donderdag 1 april 2027',
    );
  });
});
