'use client'

import { createStore, useStore } from '@/shared/lib/react'

// Живет вне компонентов: поиск и фильтры сохраняются при переходах между страницами.
const store = createStore({
  query: '',
  onlyFavorites: false,
  section: null as string | null,
  // Поле поиска должно получить фокус, как только появится на странице (горячая клавиша).
  focusRequested: false,
})

export function useAccountFilter() {
  return useStore(store)
}

export const accountFilter = {
  setQuery: (query: string) => store.set((f) => ({ ...f, query })),
  setOnlyFavorites: (onlyFavorites: boolean) => store.set((f) => ({ ...f, onlyFavorites })),
  setSection: (section: string | null) => store.set((f) => ({ ...f, section })),
  requestFocus: () => store.set((f) => ({ ...f, focusRequested: true })),
  focusHandled: () => store.set((f) => ({ ...f, focusRequested: false })),
}
