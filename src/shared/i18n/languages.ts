export const LANGUAGES = ['tj', 'ru', 'en'] as const

export type Language = (typeof LANGUAGES)[number]

export const LANGUAGE_NATIVE_NAME: Record<Language, string> = {
  tj: 'Тоҷикӣ',
  ru: 'Русский',
  en: 'English',
}

/** Значение атрибута `lang` у <html>: у таджикского ISO-код `tg`. */
export const LANGUAGE_HTML_CODE: Record<Language, string> = {
  tj: 'tg',
  ru: 'ru',
  en: 'en',
}

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && (LANGUAGES as readonly string[]).includes(value)
}

/** Текст на всех языках интерфейса. */
export type Localized = Record<Language, string>
