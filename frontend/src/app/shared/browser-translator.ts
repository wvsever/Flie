/**
 * The browser's built-in, on-device translator (ADR 0034 amendment), used only to suggest a crew
 * message version that the sender then reads, corrects and confirms. The text is translated on the
 * device: Flie sends it nowhere and holds no key. Browsers without the Translator API, or without a
 * model for a language pair, offer no suggestion, and the sender types the version as before.
 *
 * The API is the Translator API of the W3C Web Machine Learning group, shipped in recent Chromium
 * browsers; its types are declared here because TypeScript's DOM library does not have them yet.
 */

/** What the browser says about a language pair. */
export type TranslatorAvailability = 'unavailable' | 'downloadable' | 'downloading' | 'available';

interface TranslatorInstance {
  translate(input: string): Promise<string>;
  destroy(): void;
}

interface TranslatorOptions {
  readonly sourceLanguage: string;
  readonly targetLanguage: string;
}

/** The part of the browser's `Translator` global that Flie uses. */
export interface TranslatorApi {
  availability(options: TranslatorOptions): Promise<TranslatorAvailability>;
  create(options: TranslatorOptions): Promise<TranslatorInstance>;
}

/** The browser's translator, or null where it has none. */
export function browserTranslator(scope: object = globalThis): TranslatorApi | null {
  const api = (scope as { Translator?: unknown }).Translator;
  if (typeof api !== 'function' && (typeof api !== 'object' || api === null)) return null;
  const candidate = api as Partial<TranslatorApi>;
  return typeof candidate.availability === 'function' && typeof candidate.create === 'function'
    ? (candidate as TranslatorApi)
    : null;
}

/** True when the browser can translate this pair, now or after downloading its model. */
export async function canSuggest(
  api: TranslatorApi | null,
  sourceLanguage: string,
  targetLanguage: string,
): Promise<boolean> {
  if (api === null || sourceLanguage === targetLanguage) return false;
  try {
    return (await api.availability({ sourceLanguage, targetLanguage })) !== 'unavailable';
  } catch {
    return false;
  }
}

/**
 * A suggested version of `text`, or null when the browser could not make one. Must be called from
 * the sender's tap: a browser may need that to download a language model.
 */
export async function suggestTranslation(
  api: TranslatorApi | null,
  text: string,
  sourceLanguage: string,
  targetLanguage: string,
): Promise<string | null> {
  if (api === null || text.trim() === '') return null;
  let translator: TranslatorInstance | null = null;
  try {
    translator = await api.create({ sourceLanguage, targetLanguage });
    const suggestion = (await translator.translate(text)).trim();
    return suggestion === '' ? null : suggestion;
  } catch {
    return null;
  } finally {
    translator?.destroy();
  }
}
