export const LANGUAGES = ['tj', 'ru', 'en'] as const
export type Language = (typeof LANGUAGES)[number]
export type Localized = Record<Language, string>

export const LANGUAGE_NAME: Localized = {
  tj: 'Тоҷикӣ',
  ru: 'Русский',
  en: 'English',
}

// ISO-код таджикского — tg, а в данных и настройках исторически tj.
export const HTML_LANG: Localized = {
  tj: 'tg',
  ru: 'ru',
  en: 'en',
}
