'use client'

import type { TextSize, ThemeMode } from '@/shared/config/appearance'
import type { AccountDomain } from '@/shared/config/domains'
import type { Language } from '@/shared/i18n'
import { createStore, useStore } from '@/shared/lib/react'
import { DEFAULT_PREFERENCES, MAX_RECENT, parsePreferences, STORAGE_KEY, type Preferences } from './schema'

const store = createStore<Preferences>(DEFAULT_PREFERENCES)

if (typeof window !== 'undefined') {
  store.set(parsePreferences(readStorage()))
  // Настройки, измененные в другой вкладке, сразу применяются и здесь.
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) store.set(parsePreferences(event.newValue))
  })
}

function readStorage(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null // приватный режим или запрет cookies
  }
}

function update(change: (prev: Preferences) => Preferences) {
  store.set(change)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store.get()))
  } catch {
    // Без localStorage настройки живут до перезагрузки страницы.
  }
}

export function usePreferences(): Preferences {
  return useStore(store)
}

export const preferencesActions = {
  completeOnboarding: (language: Language) => update((p) => ({ ...p, language, onboarded: true })),
  setLanguage: (language: Language) => update((p) => ({ ...p, language })),
  setTheme: (theme: ThemeMode) => update((p) => ({ ...p, theme })),
  setTextSize: (textSize: TextSize) => update((p) => ({ ...p, textSize })),
  setDomain: (domain: AccountDomain) => update((p) => ({ ...p, domain })),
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
