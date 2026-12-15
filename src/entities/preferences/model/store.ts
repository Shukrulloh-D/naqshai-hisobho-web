'use client'

import type { AccountDomain, TextSize, ThemeMode } from '@/shared/config'
import { STRINGS, type Language } from '@/shared/i18n'
import { createStore, useStore } from '@/shared/lib/react'
import { DEFAULT_PREFERENCES, MAX_RECENT, parsePreferences, STORAGE_KEY, type Preferences } from './schema'

const store = createStore<Preferences>(DEFAULT_PREFERENCES)

if (typeof window !== 'undefined') {
  store.set(parsePreferences(safeStorage(() => localStorage.getItem(STORAGE_KEY))))
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) store.set(parsePreferences(event.newValue))
  })
}

// localStorage недоступен в приватном режиме некоторых браузеров.
function safeStorage<T>(fn: () => T): T | null {
  try {
    return fn()
  } catch {
    return null
  }
}

function update(change: (prev: Preferences) => Preferences) {
  store.set(change)
  safeStorage(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(store.get())))
}

export function usePreferences() {
  return useStore(store)
}

export function useStrings() {
  const { language } = usePreferences()
  return { strings: STRINGS[language], language }
}

export const preferences = {
  completeOnboarding: (language: Language) => update((p) => ({ ...p, language, onboarded: true })),
  setLanguage: (language: Language) => update((p) => ({ ...p, language })),
  setTheme: (theme: ThemeMode) => update((p) => ({ ...p, theme })),
  setTextSize: (textSize: TextSize) => update((p) => ({ ...p, textSize })),
  setDomain: (domain: AccountDomain) => update((p) => (p.domain === domain ? p : { ...p, domain })),
  toggleFavorite: (key: string) =>
    update((p) => ({
      ...p,
      favorites: p.favorites.includes(key) ? p.favorites.filter((k) => k !== key) : [...p.favorites, key],
    })),
  addRecent: (key: string) =>
    update((p) =>
      p.recent[0] === key ? p : { ...p, recent: [key, ...p.recent.filter((k) => k !== key)].slice(0, MAX_RECENT) },
    ),
  clearRecent: () => update((p) => ({ ...p, recent: [] })),
}
