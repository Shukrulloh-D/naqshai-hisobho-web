import { ACCOUNT_DOMAINS, oneOf, TEXT_SIZES, THEME_MODES, type AccountDomain, type TextSize, type ThemeMode } from '@/shared/config'
import { LANGUAGES, type Language } from '@/shared/i18n'

export interface Preferences {
  onboarded: boolean
  language: Language
  theme: ThemeMode
  textSize: TextSize
  domain: AccountDomain
  favorites: string[]
  recent: string[]
}

export const STORAGE_KEY = 'naqshai-hisobho:preferences'
export const MAX_RECENT = 10

export const DEFAULT_PREFERENCES: Preferences = {
  onboarded: false,
  language: 'tj',
  theme: 'system',
  textSize: 'normal',
  domain: 'credit',
  favorites: [],
  recent: [],
}

const isStrings = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((v) => typeof v === 'string')

// Битые и устаревшие поля заменяются значениями по умолчанию.
export function parsePreferences(json: string | null): Preferences {
  let data: Partial<Record<keyof Preferences, unknown>>
  try {
    data = JSON.parse(json ?? '{}') ?? {}
  } catch {
    data = {}
  }
  const d = DEFAULT_PREFERENCES
  return {
    onboarded: typeof data.onboarded === 'boolean' ? data.onboarded : d.onboarded,
    language: oneOf(LANGUAGES, data.language) ? data.language : d.language,
    theme: oneOf(THEME_MODES, data.theme) ? data.theme : d.theme,
    textSize: oneOf(TEXT_SIZES, data.textSize) ? data.textSize : d.textSize,
    domain: oneOf(ACCOUNT_DOMAINS, data.domain) ? data.domain : d.domain,
    favorites: isStrings(data.favorites) ? data.favorites : d.favorites,
    recent: isStrings(data.recent) ? data.recent.slice(0, MAX_RECENT) : d.recent,
  }
}
