import { TEXT_SIZES, THEME_MODES, type TextSize, type ThemeMode } from '@/shared/config/appearance'
import { isAccountDomain, type AccountDomain } from '@/shared/config/domains'
import { isLanguage, type Language } from '@/shared/i18n'

/** Настройки пользователя (как SettingsRepository в Android-версии), хранятся в localStorage. */
export interface Preferences {
  onboarded: boolean
  language: Language
  theme: ThemeMode
  textSize: TextSize
  domain: AccountDomain
  favorites: string[]
  /** Недавно открытые счета, самый свежий — первый. */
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

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((v) => typeof v === 'string')
}

/** Разбирает сохраненные настройки; битые или старые поля заменяются значениями по умолчанию. */
export function parsePreferences(raw: string | null): Preferences {
  if (!raw) return DEFAULT_PREFERENCES
  let data: Record<string, unknown>
  try {
    data = JSON.parse(raw) as Record<string, unknown>
  } catch {
    return DEFAULT_PREFERENCES
  }
  const d = DEFAULT_PREFERENCES
  return {
    onboarded: typeof data.onboarded === 'boolean' ? data.onboarded : d.onboarded,
    language: isLanguage(data.language) ? data.language : d.language,
    theme: (THEME_MODES as readonly unknown[]).includes(data.theme) ? (data.theme as ThemeMode) : d.theme,
    textSize: (TEXT_SIZES as readonly unknown[]).includes(data.textSize) ? (data.textSize as TextSize) : d.textSize,
    domain: isAccountDomain(data.domain) ? data.domain : d.domain,
    favorites: isStringArray(data.favorites) ? data.favorites : d.favorites,
    recent: isStringArray(data.recent) ? data.recent.slice(0, MAX_RECENT) : d.recent,
  }
}
